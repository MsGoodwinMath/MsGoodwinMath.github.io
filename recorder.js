/* Lesson recorder (teacher only).
   Records the notebook area of this tab plus your mic, so you can make a lesson video while you write.
   - Only the notebook pages are recorded: not the toolbars, not this recorder's panel (Chrome 132+;
     older Chrome crops to the notebook area but the panel can show up if it covers the pages).
   - Pause/resume: Alt+P (or the Pause button). Paused time is cut out of the video.
   - Optional script box that is never recorded.
   - Optional captions from what you actually say (Chrome speech recognition) -> .srt file for YouTube.
   - When you stop: preview, save the video (and captions), then paste the YouTube link to add it to these pages. */
(function () {
  'use strict';
  var NB = window.NB = window.NB || {};
  var BOOT = window.NB_BOOT || {};
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { if (attrs[k] === true) e.setAttribute(k, ''); else if (attrs[k] != null && attrs[k] !== false) e.setAttribute(k, attrs[k]); });
    if (html != null) e.innerHTML = html;
    return e;
  }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }
  function clock(ms) { var s = Math.max(0, Math.floor(ms / 1000)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function safeKey(k) { return String(k).replace(/[.#$\[\]\/]/g, '_'); }
  function fileSafe(s) { return String(s).replace(/[–—]/g, '-').replace(/[^\p{L}\p{N} ._-]+/gu, ' ').replace(/\s+/g, ' ').trim() || 'Lesson'; }

  function spreadId() { try { return new URLSearchParams(location.search).get('spread') || ''; } catch (e) { return ''; } }
  function spreadInfo(id) {
    var s = ((BOOT.config || {}).spreads || []).filter(function (x) { return x.id === id; })[0] || { id: id, label: id };
    var lab = String(s.label == null ? id : s.label);
    var pages = /^\d/.test(lab) ? (/[–-]/.test(lab) ? 'pp. ' : 'p. ') + lab : lab;
    var title = s.title || (NB.spreads && NB.spreads[id] && NB.spreads[id].title) || '';
    return { id: id, meta: s, pages: pages, title: title };
  }

  /* ---------------- styles ---------------- */
  var css = document.createElement('style');
  css.textContent = [
    '.rec-btn{display:inline-flex;align-items:center;gap:7px;height:36px;padding:0 12px;border-radius:999px;border:1.5px solid var(--chrome-2,#2a3852);background:transparent;color:var(--chrome-fg,#eef2f8);font-weight:600;font-size:13px;white-space:nowrap}',
    '.rec-btn:hover{background:var(--chrome-2,#2a3852)}',
    '.rec-btn .rd{width:11px;height:11px;border-radius:50%;background:#e5484d;box-shadow:0 0 0 2px rgba(229,72,77,.25)}',
    '.rec-live{display:inline-flex;align-items:center;gap:6px;background:#3a1518;border:1.5px solid #e5484d;border-radius:999px;padding:3px 4px 3px 12px;color:#fff;font-size:13px;font-weight:600;white-space:nowrap}',
    '.rec-live .rd{width:10px;height:10px;border-radius:50%;background:#e5484d;animation:recblink 1.2s infinite}',
    '.rec-live.paused{background:#3a2f12;border-color:#f4c531}.rec-live.paused .rd{background:#f4c531;animation:none}',
    '.rec-live .tm{font-variant-numeric:tabular-nums;min-width:40px}',
    '.rec-live button{height:28px;border-radius:999px;border:0;padding:0 11px;font-size:12px;font-weight:700;background:#fff;color:#1c2230}',
    '.rec-live button.stop{background:#e5484d;color:#fff}',
    '@keyframes recblink{50%{opacity:.25}}',
    '.rec-panel{position:fixed;z-index:60;right:16px;top:70px;width:340px;max-width:calc(100vw - 24px);max-height:calc(100vh - 86px);display:flex;flex-direction:column;background:#fff;color:#1c2230;border:1px solid #cbd2df;border-radius:14px;box-shadow:0 12px 40px rgba(20,30,50,.22);font-size:14px;color-scheme:light}',
    '.rec-panel .hd{display:flex;align-items:center;gap:8px;padding:10px 12px 10px 14px;border-bottom:1px solid #e3e7ee;cursor:move;user-select:none}',
    '.rec-panel .hd b{flex:1;font-family:var(--font-display,system-ui);font-size:16px}',
    '.rec-panel .hd button{border:0;background:transparent;width:30px;height:30px;border-radius:8px;font-size:18px;line-height:1;color:#596377}',
    '.rec-panel .hd button:hover{background:#eef1f6}',
    '.rec-panel .bd{padding:12px 14px 14px;overflow:auto;display:flex;flex-direction:column;gap:10px}',
    '.rec-panel label.f{display:block;font-size:12px;font-weight:600;color:#596377;margin-bottom:4px}',
    '.rec-panel select,.rec-panel input[type=text],.rec-panel textarea{width:100%;font:inherit;font-size:14px;border:1.5px solid #cbd2df;border-radius:8px;padding:7px 9px;background:#fff;color:#1c2230}',
    '.rec-panel textarea{min-height:90px;resize:vertical;line-height:1.5}',
    '.rec-panel .script-live{font-size:17px;line-height:1.55;min-height:180px}',
    '.rec-panel .meter{height:8px;border-radius:99px;background:#e3e7ee;overflow:hidden;margin-top:6px}',
    '.rec-panel .meter i{display:block;height:100%;width:0;background:#2b9a59;transition:width .08s}',
    '.rec-panel .chk{display:flex;gap:8px;align-items:flex-start;font-size:14px}',
    '.rec-panel .chk input{margin-top:3px;width:16px;height:16px}',
    '.rec-panel .note{font-size:12px;color:#596377;margin:0}',
    '.rec-panel .warn{font-size:12px;color:#8a4b0a;background:#fff4e0;border-radius:8px;padding:7px 9px;margin:0}',
    '.rec-panel .go{height:42px;border-radius:10px;border:0;background:#e5484d;color:#fff;font-weight:700;font-size:15px;display:flex;align-items:center;justify-content:center;gap:8px}',
    '.rec-panel .go:disabled{opacity:.6;cursor:default}',
    '.rec-panel .heard{font-size:13px;color:#3b4456;background:#f3f5f9;border-radius:8px;padding:7px 9px;min-height:34px}',
    '.rec-panel .heard i{color:#8a93a6}',
    '.rec-panel .count{font-family:var(--font-display,system-ui);font-size:56px;text-align:center;color:#e5484d;line-height:1.1}',
    '.rec-done{position:fixed;inset:0;z-index:70;background:rgba(15,22,35,.55);display:grid;place-items:center;padding:16px;color-scheme:light}',
    '.rec-done .box{background:#fff;color:#1c2230;border-radius:16px;width:min(720px,100%);max-height:calc(100vh - 32px);overflow:auto;padding:18px 20px 20px;box-shadow:0 20px 60px rgba(0,0,0,.3)}',
    '.rec-done h2{font-family:var(--font-display,system-ui);font-size:22px;margin:0 0 10px}',
    '.rec-done h3{font-size:15px;margin:16px 0 6px}',
    '.rec-done video{width:100%;max-height:46vh;background:#000;border-radius:10px}',
    '.rec-done .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}',
    '.rec-done input[type=text]{flex:1;min-width:200px;font:inherit;font-size:14px;border:1.5px solid #cbd2df;border-radius:8px;padding:8px 10px}',
    '.rec-done .btn{height:38px;border-radius:9px;border:1.5px solid #cbd2df;background:#fff;font-weight:600;padding:0 14px;font-size:14px;color:#1c2230;text-decoration:none;display:inline-flex;align-items:center}',
    '.rec-done .btn.primary{background:#1e2a3e;border-color:#1e2a3e;color:#fff}',
    '.rec-done .btn.danger{color:#b3261e;border-color:#f0c4c1}',
    '.rec-done .muted{font-size:13px;color:#596377;margin:4px 0 0}',
    '.rec-done .msg{font-size:13px;margin-top:8px;padding:8px 10px;border-radius:8px}',
    '.rec-done .msg.ok{background:#e6f4ea;color:#1e5e35}.rec-done .msg.err{background:#fdecea;color:#8c1d18}',
    '.rec-done ol{margin:4px 0 0;padding-left:20px;font-size:14px}',
    '.nb-rec-target{isolation:isolate;transform-style:flat;filter:opacity(1)}'
  ].join('\n');
  document.head.appendChild(css);

  /* ---------------- state ---------------- */
  var R = {
    phase: 'idle',             // idle | setup | countdown | recording | paused | done
    top: null, vp: null, status: null, slot: null, panel: null,
    mic: null, micId: store('nb.rec.mic') || '', meterCtx: null, meterRaf: 0,
    display: null, track: null, mode: 'full', mr: null, chunks: [], mime: '',
    acc: 0, runStart: 0, tick: 0,
    captionsOn: store('nb.rec.cc') !== '0', sr: null, srWant: false, cues: [], segStart: null, heard: '', ccErr: '',
    spread: null, blob: null, url: ''
  };
  function recMs() { return R.acc + (R.phase === 'recording' ? performance.now() - R.runStart : 0); }

  /* ---------------- topbar control ---------------- */
  NB.recorder = {
    mount: function (top, vp, status) {
      R.top = top; R.vp = vp; R.status = status;
      R.slot = el('span', { class: 'rec-slot' });
      top.insertBefore(R.slot, status || null);
      renderSlot();
      if (R.phase === 'recording' || R.phase === 'paused') aimAt(vp);   // a new page view was built: follow it
    }
  };

  function renderSlot() {
    if (!R.slot) return;
    if (R.phase === 'recording' || R.phase === 'paused') {
      var paused = R.phase === 'paused';
      R.slot.innerHTML = '<span class="rec-live' + (paused ? ' paused' : '') + '" role="group" aria-label="Recording">' +
        '<span class="rd" aria-hidden="true"></span><span class="tm">' + clock(recMs()) + '</span>' +
        '<span class="sr-only" style="position:absolute;left:-9999px">' + (paused ? 'Paused' : 'Recording') + '</span>' +
        '<button type="button" class="pz" title="Alt+P">' + (paused ? 'Resume' : 'Pause') + '</button>' +
        '<button type="button" class="stop">Stop</button></span>';
      R.slot.querySelector('.pz').onclick = togglePause;
      R.slot.querySelector('.stop').onclick = stop;
    } else {
      R.slot.innerHTML = '<button type="button" class="rec-btn" title="Record a lesson video of these pages"><span class="rd" aria-hidden="true"></span>Record</button>';
      R.slot.querySelector('button').onclick = function () { if (R.phase === 'idle') openSetup(); else if (R.panel) R.panel.hidden = false; };
    }
  }
  function updateClock() { var t = R.slot && R.slot.querySelector('.tm'); if (t) t.textContent = clock(recMs()); }

  /* ---------------- panel (setup, then script while recording) ---------------- */
  function makePanel(title) {
    if (R.panel) R.panel.remove();
    var p = el('section', { class: 'rec-panel', role: 'dialog', 'aria-label': title });
    p.innerHTML = '<div class="hd"><b>' + esc(title) + '</b><button type="button" class="x" aria-label="Close">×</button></div><div class="bd"></div>';
    document.body.appendChild(p);
    var pos = null; try { pos = JSON.parse(store('nb.rec.pos') || 'null'); } catch (e) {}
    if (pos) { p.style.left = Math.min(pos.x, innerWidth - 120) + 'px'; p.style.top = Math.max(0, Math.min(pos.y, innerHeight - 60)) + 'px'; p.style.right = 'auto'; }
    dragBy(p.querySelector('.hd'), p);
    R.panel = p;
    return p.querySelector('.bd');
  }
  function dragBy(handle, box) {
    handle.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button')) return;
      var r = box.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
      handle.setPointerCapture(e.pointerId);
      function mv(ev) { box.style.left = Math.max(0, Math.min(ev.clientX - dx, innerWidth - 80)) + 'px'; box.style.top = Math.max(0, Math.min(ev.clientY - dy, innerHeight - 40)) + 'px'; box.style.right = 'auto'; }
      function up() { handle.removeEventListener('pointermove', mv); handle.removeEventListener('pointerup', up); var b = box.getBoundingClientRect(); store('nb.rec.pos', JSON.stringify({ x: Math.round(b.left), y: Math.round(b.top) })); }
      handle.addEventListener('pointermove', mv); handle.addEventListener('pointerup', up);
    });
  }

  function openSetup() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia || !window.MediaRecorder) {
      alertPanel('This browser can\'t record the screen. Use Chrome on a laptop or desktop.');
      return;
    }
    R.phase = 'setup';
    R.spread = spreadInfo(spreadId());
    var body = makePanel('Record a lesson');
    R.panel.querySelector('.x').onclick = cancelSetup;
    var scriptKey = 'nb.rec.script.' + R.spread.id;
    body.innerHTML =
      '<p class="note">Records <b>' + esc(R.spread.pages) + (R.spread.title ? ' · ' + esc(R.spread.title) : '') + '</b>: just the notebook pages and your voice. You can turn pages while recording.</p>' +
      '<div><label class="f" for="recMic">Microphone</label><select id="recMic"><option value="">Default microphone</option></select><div class="meter" aria-hidden="true"><i></i></div><p class="note" id="recMicNote" style="margin-top:4px">Say something. The bar should move.</p></div>' +
      (SR ? '<label class="chk"><input type="checkbox" id="recCC"' + (R.captionsOn ? ' checked' : '') + '><span>Make captions from what I say<br><span class="note">Saves a captions file (.srt) for YouTube. It listens through your computer\'s default mic.</span></span></label>'
          : '<p class="note">Captions aren\'t available in this browser. YouTube can make them after you upload.</p>') +
      '<div><label class="f" for="recScript">Script or notes (optional, never recorded)</label><textarea id="recScript" placeholder="Paste what you want to say. It stays on your screen while you record.">' + esc(store(scriptKey) || '') + '</textarea></div>' +
      '<button type="button" class="go" id="recGo"><span style="width:12px;height:12px;border-radius:50%;background:#fff;display:inline-block"></span>Start recording</button>' +
      '<p class="note">Next, Chrome asks what to share. Pick <b>This tab</b> and select <b>Share</b>. Pause or resume any time with <b>Alt+P</b>.</p>';
    var sel = body.querySelector('#recMic');
    sel.onchange = function () { R.micId = sel.value; store('nb.rec.mic', R.micId); openMic(); };
    var cc = body.querySelector('#recCC');
    if (cc) cc.onchange = function () { R.captionsOn = cc.checked; store('nb.rec.cc', cc.checked ? '1' : '0'); };
    var sc = body.querySelector('#recScript');
    sc.oninput = function () { store(scriptKey, sc.value || null); };
    body.querySelector('#recGo').onclick = begin;
    openMic().then(fillMics);
  }
  function fillMics() {
    var sel = R.panel && R.panel.querySelector('#recMic'); if (!sel) return;
    navigator.mediaDevices.enumerateDevices().then(function (list) {
      var mics = list.filter(function (d) { return d.kind === 'audioinput' && d.deviceId !== 'default' && d.deviceId !== 'communications'; });
      sel.innerHTML = '<option value="">Default microphone</option>' + mics.map(function (d, i) {
        return '<option value="' + esc(d.deviceId) + '"' + (d.deviceId === R.micId ? ' selected' : '') + '>' + esc(d.label || 'Microphone ' + (i + 1)) + '</option>';
      }).join('');
    });
  }
  function openMic() {
    stopMic();
    var c = { echoCancellation: true, noiseSuppression: true, autoGainControl: true };
    if (R.micId) c.deviceId = { exact: R.micId };
    return navigator.mediaDevices.getUserMedia({ audio: c }).then(function (s) {
      R.mic = s; startMeter();
      var n = R.panel && R.panel.querySelector('#recMicNote'); if (n) { n.textContent = 'Say something. The bar should move.'; n.className = 'note'; }
    }, function (err) {
      if (R.micId) { R.micId = ''; store('nb.rec.mic', null); return openMic(); }   // saved mic is gone: use the default
      var n = R.panel && R.panel.querySelector('#recMicNote');
      if (n) { n.textContent = /NotAllowed|Permission/i.test(err && err.name) ? 'The mic is blocked. Select the lock icon by the address bar, allow Microphone, then try again.' : 'No microphone found. The video will have no sound.'; n.className = 'warn'; }
    });
  }
  function startMeter() {
    if (!R.mic) return;
    try {
      R.meterCtx = R.meterCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (R.meterCtx.state === 'suspended') R.meterCtx.resume();
      var src = R.meterCtx.createMediaStreamSource(R.mic), an = R.meterCtx.createAnalyser();
      an.fftSize = 512; src.connect(an);
      var buf = new Uint8Array(an.fftSize);
      cancelAnimationFrame(R.meterRaf);
      (function loop() {
        an.getByteTimeDomainData(buf);
        var peak = 0; for (var i = 0; i < buf.length; i++) peak = Math.max(peak, Math.abs(buf[i] - 128));
        var bar = R.panel && R.panel.querySelector('.meter i');
        if (bar) bar.style.width = Math.min(100, peak / 70 * 100) + '%';
        R.meterRaf = requestAnimationFrame(loop);
      })();
    } catch (e) {}
  }
  function stopMic() {
    cancelAnimationFrame(R.meterRaf);
    if (R.mic) R.mic.getTracks().forEach(function (t) { t.stop(); });
    R.mic = null;
  }
  function cancelSetup() {
    stopMic();
    if (R.panel) R.panel.remove(); R.panel = null;
    R.phase = 'idle'; renderSlot();
  }
  function alertPanel(text) {
    var body = makePanel('Record a lesson');
    body.innerHTML = '<p>' + esc(text) + '</p>';
    R.panel.querySelector('.x').onclick = function () { R.panel.remove(); R.panel = null; };
  }

  /* ---------------- recording ---------------- */
  function pickMime() {
    var list = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4;codecs=avc1,opus', 'video/mp4',
      'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    for (var i = 0; i < list.length; i++) if (MediaRecorder.isTypeSupported(list[i])) return list[i];
    return '';
  }

  /* Point the capture at the notebook area (the element passed in). */
  function aimAt(vp) {
    var t = R.track; if (!t || !vp) return Promise.resolve('full');
    if ((t.getSettings() || {}).displaySurface && t.getSettings().displaySurface !== 'browser') return Promise.resolve('full');
    vp.classList.add('nb-rec-target');
    var tryElement = (window.RestrictionTarget && t.restrictTo)
      ? RestrictionTarget.fromElement(vp).then(function (x) { return t.restrictTo(x); }).then(function () { return 'element'; })
      : Promise.reject();
    return tryElement.catch(function () {
      if (!(window.CropTarget && t.cropTo)) return 'full';
      return CropTarget.fromElement(vp).then(function (x) { return t.cropTo(x); }).then(function () { return 'crop'; }, function () { return 'full'; });
    }).then(function (mode) { R.mode = mode; return mode; });
  }

  function begin() {
    var go = R.panel.querySelector('#recGo'); go.disabled = true; go.textContent = 'Waiting for Chrome…';
    var opts = { video: { frameRate: { ideal: 30 }, width: { ideal: 1920 }, height: { ideal: 1080 }, cursor: 'always' }, audio: false,
      preferCurrentTab: true, selfBrowserSurface: 'include', surfaceSwitching: 'exclude', systemAudio: 'exclude', monitorTypeSurfaces: 'exclude' };
    navigator.mediaDevices.getDisplayMedia(opts).then(function (disp) {
      R.display = disp; R.track = disp.getVideoTracks()[0];
      R.track.addEventListener('ended', function () { if (R.phase === 'recording' || R.phase === 'paused' || R.phase === 'countdown') stop(); });
      return aimAt(R.vp);
    }).then(function (mode) {
      countdown(mode);
    }).catch(function (err) {
      go.disabled = false; go.innerHTML = '<span style="width:12px;height:12px;border-radius:50%;background:#fff;display:inline-block"></span>Start recording';
      if (R.display) { R.display.getTracks().forEach(function (t) { t.stop(); }); R.display = null; R.track = null; }
      if (!/NotAllowed|Abort/i.test(err && err.name)) alert('Recording couldn\'t start: ' + ((err && err.message) || err));
    });
  }

  function countdown(mode) {
    R.phase = 'countdown';
    var script = (R.panel.querySelector('#recScript') || {}).value || '';
    var body = makePanel('Recording');
    R.panel.querySelector('.x').hidden = true;
    var n = 3;
    body.innerHTML = '<div class="count" aria-live="assertive">3</div><p class="note" style="text-align:center">Get ready…</p>';
    var iv = setInterval(function () {
      n--;
      if (R.phase !== 'countdown') { clearInterval(iv); return; }
      if (n > 0) { body.querySelector('.count').textContent = n; return; }
      clearInterval(iv);
      startRecording(mode, script);
    }, 1000);
  }

  function startRecording(mode, script) {
    var tracks = [R.track].concat(R.mic ? R.mic.getAudioTracks() : []);
    var stream = new MediaStream(tracks);
    R.mime = pickMime(); R.chunks = [];
    try { R.mr = new MediaRecorder(stream, R.mime ? { mimeType: R.mime, videoBitsPerSecond: 4000000, audioBitsPerSecond: 128000 } : {}); }
    catch (e) { R.mr = new MediaRecorder(stream); R.mime = R.mr.mimeType; }
    R.mr.ondataavailable = function (e) { if (e.data && e.data.size) R.chunks.push(e.data); };
    R.mr.onstop = finish;
    R.mr.start(1000);
    R.acc = 0; R.runStart = performance.now(); R.phase = 'recording';
    R.cues = []; R.segStart = null; R.heard = ''; R.ccErr = '';
    R.tick = setInterval(updateClock, 250);
    renderSlot();
    if (R.captionsOn && SR) startSR();

    // the panel now shows the script (if any) and what captions heard
    var body = makePanel('Recording');
    R.panel.querySelector('.x').setAttribute('aria-label', 'Hide this panel');
    R.panel.querySelector('.x').onclick = function () { R.panel.hidden = true; };
    body.innerHTML =
      (mode === 'element' ? '' : mode === 'crop'
        ? '<p class="warn">Only the notebook area is recorded, but anything on top of it (like this panel) shows in the video. Drag this panel off the pages, or hide it with ×.</p>'
        : '<p class="warn">Recording what you picked in Chrome\'s share box (not just the notebook). To record only the notebook, stop and pick <b>This tab</b>.</p>') +
      (script.trim() ? '<div class="script-live" tabindex="0" aria-label="Your script">' + esc(script).replace(/\n/g, '<br>') + '</div>' : '') +
      (R.captionsOn && SR ? '<div><label class="f">Captions are hearing</label><div class="heard" aria-live="off"><i>Listening…</i></div></div>' : '') +
      '<p class="note">Alt+P pauses or resumes. Select Record in the top bar to show this panel again.</p>';
    if (!script.trim() && mode === 'element' && !(R.captionsOn && SR)) R.panel.hidden = true;
  }

  function togglePause() {
    if (!R.mr) return;
    if (R.phase === 'recording') {
      R.mr.pause(); R.acc += performance.now() - R.runStart; R.phase = 'paused';
      closeSegment(); stopSR();
    } else if (R.phase === 'paused') {
      R.mr.resume(); R.runStart = performance.now(); R.phase = 'recording';
      if (R.captionsOn && SR) startSR();
    }
    renderSlot();
  }
  function stop() {
    if (!R.mr || R.mr.state === 'inactive') { if (R.phase === 'countdown') { cleanupCapture(); R.phase = 'idle'; renderSlot(); if (R.panel) R.panel.remove(); R.panel = null; } return; }
    if (R.phase === 'recording') R.acc += performance.now() - R.runStart;
    R.phase = 'stopping';
    closeSegment(); stopSR();
    clearInterval(R.tick);
    R.mr.stop();
  }
  function cleanupCapture() {
    if (R.display) R.display.getTracks().forEach(function (t) { t.stop(); });
    R.display = null; R.track = null;
    stopMic();
    document.querySelectorAll('.nb-rec-target').forEach(function (x) { x.classList.remove('nb-rec-target'); });
  }

  document.addEventListener('keydown', function (e) {
    if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyP' && (R.phase === 'recording' || R.phase === 'paused')) {
      e.preventDefault(); e.stopPropagation(); togglePause();
    }
  }, true);
  window.addEventListener('beforeunload', function (e) {
    if (R.phase === 'recording' || R.phase === 'paused' || (R.phase === 'done' && !R.saved)) { e.preventDefault(); e.returnValue = ''; }
  });

  /* ---------------- captions (speech recognition) ---------------- */
  function startSR() {
    if (!SR || R.srWant) return;
    R.srWant = true;
    var sr = R.sr = new SR();
    sr.continuous = true; sr.interimResults = true; sr.lang = 'en-US';
    sr.onresult = function (e) {
      var interim = '';
      for (var i = e.resultIndex; i < e.results.length; i++) {
        var r = e.results[i], text = (r[0] && r[0].transcript || '').trim();
        if (!text) continue;
        if (R.segStart == null) R.segStart = Math.max(0, recMs() - 600);
        if (r.isFinal) { addCue(R.segStart, recMs(), text); R.segStart = null; }
        else interim += ' ' + text;
      }
      showHeard(interim.trim());
    };
    sr.onerror = function (e) {
      if (e.error === 'no-speech' || e.error === 'aborted') return;
      R.ccErr = e.error === 'audio-capture' ? 'Captions couldn\'t hear the default mic. The video is still recording.' : e.error === 'not-allowed' ? 'Captions were blocked by Chrome.' : e.error === 'network' ? 'Captions need the internet and stopped. The video is still recording.' : 'Captions stopped (' + e.error + '). The video is still recording.';
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') R.srWant = false;
      showHeard('');
    };
    sr.onend = function () { if (R.srWant && R.sr === sr && R.phase === 'recording') { try { sr.start(); } catch (x) {} } };
    try { sr.start(); } catch (x) {}
  }
  function stopSR() {
    R.srWant = false;
    if (R.sr) { try { R.sr.stop(); } catch (x) {} }
  }
  function closeSegment() { R.segStart = null; }
  function showHeard(interim) {
    var box = R.panel && R.panel.querySelector('.heard'); if (!box) return;
    if (R.ccErr) { box.innerHTML = '<span style="color:#8c1d18">' + esc(R.ccErr) + '</span>'; return; }
    var last = R.cues.length ? R.cues[R.cues.length - 1].text : '';
    box.innerHTML = interim ? esc(interim) : last ? esc(last) : '<i>Listening…</i>';
  }
  /* Split a spoken phrase into short caption lines (about 8–10 words each), spreading its time across them. */
  function addCue(start, end, text) {
    var prev = R.cues[R.cues.length - 1];
    if (prev && start < prev.end) start = prev.end;
    if (end < start + 600) end = start + 600;
    var words = text.split(/\s+/), parts = [], n = Math.max(1, Math.ceil(words.length / 9)), per = Math.ceil(words.length / n);
    for (var i = 0; i < words.length; i += per) parts.push(words.slice(i, i + per).join(' '));
    var total = words.length, t = start;
    parts.forEach(function (p, j) {
      var share = (end - start) * (p.split(' ').length / total);
      var cue = { start: Math.round(t), end: Math.round(j === parts.length - 1 ? end : t + share), text: p };
      if (j === 0) cue.text = cue.text.charAt(0).toUpperCase() + cue.text.slice(1);
      R.cues.push(cue); t += share;
    });
  }
  function srtTime(ms) {
    var h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60, x = ms % 1000;
    return ('0' + h).slice(-2) + ':' + ('0' + m).slice(-2) + ':' + ('0' + s).slice(-2) + ',' + ('00' + x).slice(-3);
  }
  function toSrt(cues) { return cues.map(function (c, i) { return (i + 1) + '\n' + srtTime(c.start) + ' --> ' + srtTime(c.end) + '\n' + c.text + '\n'; }).join('\n'); }

  /* ---------------- finished: preview, save, add the YouTube link ---------------- */
  function finish() {
    var mime = (R.mr && R.mr.mimeType) || R.mime || 'video/webm';
    cleanupCapture();
    if (R.panel) R.panel.remove(); R.panel = null;
    R.mr = null; R.phase = 'done'; R.saved = false;
    renderSlot();
    R.blob = new Blob(R.chunks, { type: mime.split(';')[0] }); R.chunks = [];
    if (R.url) URL.revokeObjectURL(R.url);
    R.url = URL.createObjectURL(R.blob);
    var ext = /mp4/.test(mime) ? 'mp4' : 'webm';
    var sp = R.spread || spreadInfo(spreadId());
    var base = fileSafe(sp.pages.replace(/\./g, '') + (sp.title ? ' ' + sp.title : ''));
    var hasCc = R.cues.length > 0;
    var vids = (sp.meta.videos || []);

    var wrap = el('div', { class: 'rec-done', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Your recording' });
    wrap.innerHTML = '<div class="box">' +
      '<h2>Your recording · ' + clock(R.acc) + '</h2>' +
      '<video controls playsinline src="' + R.url + '"></video>' +
      '<h3>1. Save it</h3>' +
      '<div class="row"><input type="text" id="rdName" aria-label="File name" value="' + esc(base) + '"><span class="muted">.' + ext + '</span></div>' +
      '<div class="row" style="margin-top:8px"><button class="btn primary" id="rdSave">Save video</button>' +
      (hasCc ? '<button class="btn" id="rdCc">Save captions (.srt)</button>' : '') + '</div>' +
      (hasCc ? '<p class="muted">The captions are what Chrome heard, timed to the video. Read them over on YouTube and fix any words it got wrong.</p>'
        : R.captionsOn && SR ? '<p class="muted">No captions this time' + (R.ccErr ? ' (' + esc(R.ccErr) + ')' : '') + '. YouTube can make them after you upload.</p>' : '') +
      '<h3>2. Upload it to YouTube</h3>' +
      '<ol><li>Open <a href="https://studio.youtube.com" target="_blank" rel="noopener">YouTube Studio</a> and select <b>Create</b>, then <b>Upload videos</b>.</li>' +
      (hasCc ? '<li>On the <b>Video elements</b> step, select <b>Add subtitles</b>, then <b>Upload file</b> (with timing) and pick the .srt file.</li>' : '') +
      '<li>Copy the video\'s link.</li></ol>' +
      '<h3>3. Add it to ' + esc(sp.pages) + '</h3>' +
      (vids.length ? '<p class="muted">Already on these pages: ' + vids.map(function (v) { return esc(v.label || 'video'); }).join(', ') + '. The new one is added after.</p>' : '') +
      '<div class="row"><input type="text" id="rdUrl" placeholder="Paste the YouTube link" aria-label="YouTube link"></div>' +
      '<div class="row" style="margin-top:8px"><input type="text" id="rdLabel" aria-label="Button label" value="' + esc(sp.pages) + '"><button class="btn primary" id="rdAdd">Add to pages</button></div>' +
      '<p class="muted">Students see the video button on these pages in the Class Hub. You can change or remove it in the Notebook hub.</p>' +
      '<div id="rdMsg"></div>' +
      '<div class="row" style="margin-top:18px;justify-content:space-between"><button class="btn danger" id="rdDel">Delete recording</button><button class="btn" id="rdClose">Done</button></div>' +
      '</div>';
    document.body.appendChild(wrap);
    var $ = function (s) { return wrap.querySelector(s); };
    function download(blob, name) {
      var a = document.createElement('a'); a.href = blob instanceof Blob ? URL.createObjectURL(blob) : blob; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      if (blob instanceof Blob) setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    }
    $('#rdSave').onclick = function () { download(R.url, fileSafe($('#rdName').value) + '.' + ext); R.saved = true; };
    if (hasCc) $('#rdCc').onclick = function () { download(new Blob([toSrt(R.cues)], { type: 'text/plain' }), fileSafe($('#rdName').value) + '.srt'); };
    $('#rdAdd').onclick = function () {
      var raw = $('#rdUrl').value.trim(), m = raw.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
      var msg = $('#rdMsg');
      if (!m) { msg.innerHTML = '<div class="msg err">Paste a YouTube link, like https://youtu.be/…</div>'; $('#rdUrl').focus(); return; }
      var list = vids.concat([{ url: 'https://www.youtube.com/watch?v=' + m[1], label: $('#rdLabel').value.trim() }]);
      var btn = $('#rdAdd'); btn.disabled = true; btn.textContent = 'Adding…';
      firebase.database().ref('content/spreads/' + safeKey(sp.id) + '/videos').set(list).then(function () {
        sp.meta.videos = vids = list;
        btn.textContent = 'Added';
        msg.innerHTML = '<div class="msg ok">Added. Students see the video button on ' + esc(sp.pages) + ' now.</div>';
      }, function (err) {
        btn.disabled = false; btn.textContent = 'Add to pages';
        msg.innerHTML = '<div class="msg err">That didn\'t save: ' + esc(err && err.message || err) + '</div>';
      });
    };
    function close() {
      wrap.remove(); URL.revokeObjectURL(R.url); R.url = ''; R.blob = null; R.cues = [];
      R.phase = 'idle'; renderSlot();
    }
    $('#rdClose').onclick = function () {
      if (!R.saved && !confirm('You haven\'t saved the video. Close it anyway? The recording will be gone.')) return;
      close();
    };
    $('#rdDel').onclick = function () { if (confirm('Delete this recording?')) close(); };
    $('#rdSave').focus();
  }
})();
