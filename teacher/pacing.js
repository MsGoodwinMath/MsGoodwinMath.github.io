/* Pacing tab for the Teacher hub (/teacher/). Data lives at content/pacing in the
   Realtime Database; the first time it opens, it loads teacher/pacing-seed.json
   (the spring 2027 spreadsheet plan). */
(function () {
  'use strict';
  var CSS = ".awk{margin-bottom:14px}.awh{font-size:12px;font-weight:600;color:var(--muted);margin:0 0 4px}.arow{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.aday{background:#fff;border:1px solid var(--line);border-left:5px solid var(--uc,var(--line));border-radius:10px;padding:6px 7px;min-height:96px;display:flex;flex-direction:column;gap:5px;font-size:12.5px}.aday.off{background:#f1f1f1;color:#8a8f99;font-style:italic;border-left-color:#ddd}.aday.q{background:var(--quiz)}.aday.td{box-shadow:0 0 0 3px #f2c94c}.aday.over{outline:3px dashed var(--accent);outline-offset:-3px}.adh{display:flex;justify-content:space-between;font-weight:600;color:var(--muted);font-size:12px}.aob{color:var(--uc,var(--ink))}.apz{display:flex;flex-direction:column;gap:4px;flex:1}.ap{display:flex;align-items:flex-start;gap:4px;background:var(--ul,var(--soft));border-radius:7px;padding:4px 6px;cursor:grab;line-height:1.3}.ap.n{font-weight:600}.ap.qz{background:var(--quiz);color:var(--quizink);font-weight:700}.ap[aria-pressed=true]{outline:2px solid var(--accent)}.ap.drag{opacity:.5}.ap:focus-visible{outline:3px solid #f2c94c}.apx{margin-left:auto;border:0;background:none;color:var(--muted);cursor:pointer;font-size:14px;line-height:1;padding:0 2px}.apx:hover{color:var(--warn)}.apadd{display:flex;gap:4px}.apadd input{flex:1;min-width:0;font:inherit;font-size:12px;padding:3px 6px;border:1.5px solid var(--accent);border-radius:7px}.aact{display:flex;flex-wrap:wrap;gap:3px}.aact .mini{font-size:11px;padding:2px 6px;margin:0}.aact .amv{background:var(--accent);color:#fff;border-color:var(--accent)}@media (hover:hover){.aact .mini:not(.amv){opacity:0}.aday:hover .aact .mini,.aday:focus-within .aact .mini{opacity:1}}@media(max-width:820px){.arow{grid-template-columns:1fr 1fr}}\\n.bar { display: flex; flex-wrap: wrap; gap: 8px 14px; align-items: center; justify-content: space-between; margin-bottom: 12px; }\n.save { font-size: 13px; font-weight: 600; color: var(--muted); min-width: 64px; }\n.save.bad { color: var(--warn); }\n.mini:focus-visible { outline: 3px solid #f2c94c; outline-offset: 2px; }\n:root { --quiz:#fff4dc; --quizink:#7a4e00; }\n/* links + calendar */\n.lk { display: flex; flex-wrap: wrap; gap: 4px; padding: 0 8px 4px; }\n.lk:empty { display: none; }\na.lc { font-size: 12px; font-weight: 600; text-decoration: none; border-radius: 999px; padding: 1px 8px; background: var(--chip); color: var(--accent); white-space: nowrap; max-width: 220px; overflow: hidden; text-overflow: ellipsis; }\na.lc:hover { text-decoration: underline; }\na.lc.nb { background: #e6f4ec; color: #1f6b45; } a.lc.voc { background: #fff4dc; color: #7a4e00; } a.lc.vid { background: #efe6fb; color: #4b2f7a; }\n.oc .lk { padding: 4px 0 0; }\n.oc .mini { margin: 4px 0 0; }\ndialog.lkd { border: 1px solid var(--line); border-radius: 14px; padding: 18px 20px; width: min(620px, 94vw); }\ndialog.lkd::backdrop { background: rgba(20, 30, 50, .35); }\n.lkrow { display: grid; grid-template-columns: 170px 1fr auto; gap: 8px; margin-bottom: 8px; }\n.lkrow input { font: inherit; font-size: 14px; padding: 7px 10px; border: 1.5px solid var(--line); border-radius: 9px; }\n.calbar { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; margin-bottom: 12px; }\n.calbar .chip { font: inherit; font-size: 13px; font-weight: 600; border: 1.5px solid var(--line); background: #fff; border-radius: 999px; padding: 5px 12px; cursor: pointer; }\n.calbar .chip[aria-pressed=\"true\"] { background: var(--accent); color: #fff; border-color: var(--accent); }\n.month { margin-bottom: 22px; break-inside: avoid; }\n.month h3 { font-family: \"League Spartan\", \"Lexend\", sans-serif; text-transform: none; letter-spacing: 0; font-size: 22px; color: var(--ink); margin: 0 0 8px; }\n.cal { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }\n.cal .hd { font-size: 12px; font-weight: 600; color: var(--muted); padding: 0 4px; }\n.cday { background: #fff; border: 1px solid var(--line); border-radius: 10px; min-height: 108px; padding: 6px 7px; font-size: 12.5px; line-height: 1.35; display: flex; flex-direction: column; gap: 4px; }\n.cday.blank { background: transparent; border: 0; }\n.cday.off { background: #f1f1f1; color: #8a8f99; font-style: italic; }\n.cday.today { box-shadow: 0 0 0 3px #f2c94c; }\n.cday .dn { font-weight: 600; color: var(--muted); font-style: normal; }\n.ce { border-radius: 7px; padding: 3px 5px; background: var(--soft); cursor: pointer; }\n.ce:hover { outline: 2px solid var(--accent); }\n.ce.q { background: var(--quiz); color: var(--quizink); font-weight: 600; }\n.ce .ct { font-size: 10.5px; font-weight: 600; color: var(--muted); margin-right: 3px; }\n.ce .co { font-weight: 600; margin-right: 3px; }\n.ce .lk { padding: 2px 0 0; }\n.ce a.lc { font-size: 11px; padding: 0 6px; }\n.cday .cg { margin-top: auto; font-size: 11px; color: var(--accent); font-weight: 600; }\n@media print { .calbar, dialog { display: none !important; } .cday { min-height: 80px; font-size: 10px; } .month { break-inside: avoid; } }\n.tl{overflow-x:auto;border:1px solid var(--line);border-radius:14px;background:#fff;padding-bottom:6px}.tlg{display:grid;width:max-content;grid-auto-rows:auto;font-size:12px;line-height:1.3}.tlg>div{border-right:1px solid var(--soft);padding:4px 6px}.tlg .lbl{position:sticky;left:0;z-index:2;background:#fff;font-weight:600;border-right:1px solid var(--line);display:flex;align-items:center}.tlg .mh{font-family:'League Spartan','Lexend',sans-serif;font-size:16px;font-weight:700;background:var(--soft);border-bottom:1px solid var(--line)}.tlg .wh{font-size:11px;font-weight:600;color:var(--muted);background:var(--soft)}.tlg .dh{font-size:11px;font-weight:600;color:var(--muted);text-align:center;border-bottom:1px solid var(--line)}.tlg .dh.td{background:#fff3c4;color:var(--ink)}.tlg .ob{margin:6px 0 2px;border-radius:8px;font-weight:600;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-right:0;padding:5px 8px;cursor:pointer}.tlg .pc{font-size:11.5px;min-height:62px;cursor:pointer;border-bottom:1px solid var(--line);overflow:hidden}.tlg .pc:hover{background:var(--chip)}.tlg .pc.q{background:var(--quiz);color:var(--quizink);font-weight:600}.tlg .pc.off,.tlg .ob.offc{background:#f1f1f1;color:#8a8f99;font-style:italic;cursor:default}.tlg .pc .lk{padding:3px 0 0}.tlg .pc a.lc{font-size:10.5px;padding:0 5px}.tlg .gc{font-size:10.5px;color:var(--accent);font-weight:600}.tlg .wkstart{border-left:2px solid var(--line)}@media print{.tl{overflow:visible;border:0}}\n.objs .oc{border-left:5px solid var(--uc,#d9dee8)}.days td.ocell{background:var(--ul,transparent)}.days tr td.dt{box-shadow:inset 5px 0 0 var(--uc,transparent)}.days tr.today td.dt{box-shadow:inset 5px 0 0 var(--uc,transparent),inset 9px 0 0 #f2c94c}.cal .ce{border-left:4px solid var(--uc,transparent);background:var(--ul,var(--soft))}.cal .ce.q{background:var(--quiz)}.uchip{display:inline-block;border-radius:6px;padding:1px 7px;font-weight:700}.ulegend{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12px;color:var(--muted);margin:0 0 12px}.ulegend span{display:inline-flex;align-items:center;gap:5px}.ulegend i{width:14px;height:14px;border-radius:4px;display:inline-block}.wkp{float:right;font:inherit;font-size:11px;font-weight:600;border:1px solid var(--line);background:#fff;color:var(--accent);border-radius:7px;padding:1px 8px;cursor:pointer;letter-spacing:0}\n/* objective summary */\n  .objs { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 14px; }\n  .oc { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 6px 12px; font-size: 13px; line-height: 1.35; }\n  .oc b { font-size: 15px; }\n  .oc .w { font-size: 12px; font-weight: 600; }\n  .oc .w.ok { color: var(--ok); } .oc .w.no { color: var(--warn); }\n\n  /* day table */\n  .tw { background: var(--card); border: 1px solid var(--line); border-radius: 14px; overflow-x: auto; }\n  table.days { width: 100%; border-collapse: collapse; font-size: 14px; min-width: 760px; table-layout: fixed; }\n  .days th { text-align: left; font-size: 12px; color: var(--muted); font-weight: 600; padding: 8px; border-bottom: 1px solid var(--line); background: var(--soft); position: sticky; top: 0; }\n  .days td { padding: 3px 6px; border-bottom: 1px solid var(--soft); vertical-align: middle; }\n  .days tr.wk td { background: var(--soft); font-size: 12px; font-weight: 600; color: var(--muted); padding: 6px 10px; letter-spacing: .04em; }\n  .days td.dt { white-space: nowrap; font-weight: 600; width: 112px; padding-left: 12px; }\n  .days td.dt small { display: block; font-weight: 500; color: var(--muted); font-size: 11px; }\n  .days input { font: inherit; font-size: 14px; width: 100%; border: 1.5px solid transparent; border-radius: 8px; padding: 6px 8px; background: transparent; color: var(--ink); }\n  .days input:hover { border-color: var(--line); }\n  .days input:focus { border-color: var(--accent); background: #fff; outline: none; }\n  .days input.ob { width: 64px; font-weight: 600; text-align: center; }\n  .days td.gd input { color: var(--accent); font-size: 13px; }\n  .days td.nt input { font-size: 13px; color: var(--muted); }\n  .days tr.quiz td { background: var(--quiz); }\n  .days tr.quiz td.pl input { color: var(--quizink); font-weight: 600; }\n  .days tr.off td { background: #f6f6f6; color: #8a8f99; }\n  .days tr.off td.pl input { color: #8a8f99; font-style: italic; }\n  .days tr.today td.dt { box-shadow: inset 4px 0 0 #f2c94c; }\n  .days td.acts { white-space: nowrap; text-align: right; width: 1%; padding-right: 10px; }\n  .mini { font: inherit; font-size: 12px; font-weight: 600; border: 1px solid var(--line); background: #fff; color: var(--muted); border-radius: 7px; padding: 3px 7px; cursor: pointer; margin-left: 2px; }\n  .mini:hover { color: var(--ink); border-color: var(--ink); }\n@media (hover: hover) { .days td.acts .mini { opacity: 0; } .days tr:hover td.acts .mini, .days tr:focus-within td.acts .mini { opacity: 1; } }\n  .legend { font-size: 13px; color: var(--muted); margin-top: 10px; }\n\n  /* quiz + no-school tables */\n  table.list { width: 100%; border-collapse: collapse; font-size: 14px; }\n  .list th { text-align: left; font-size: 12px; color: var(--muted); font-weight: 600; padding: 6px 8px; border-bottom: 1px solid var(--line); }\n  .list td { padding: 8px; border-bottom: 1px solid var(--soft); }\n  .tag { display: inline-block; font-size: 12px; font-weight: 600; padding: 2px 9px; border-radius: 999px; }\n  .tag.ok { background: var(--okbg); color: var(--ok); } .tag.no { background: var(--warnbg); color: var(--warn); } .tag.mid { background: var(--quiz); color: var(--quizink); }\n  .list input { font: inherit; font-size: 14px; width: 100%; border: 1.5px solid transparent; border-radius: 8px; padding: 5px 8px; }\n  .list input:hover { border-color: var(--line); } .list input:focus { border-color: var(--accent); outline: none; }\n\n  @media print {\n    body { background: #fff; } main { max-width: none; padding: 0; }\n    body .who, .tabs, .bar .actions, .acts, .noprint, #teacher-bar-root, .top p { display: none !important; }\n    .tw, .card { border: 0; } table.days { min-width: 0; font-size: 11px; }\n    .days input { padding: 1px 2px; border: 0; } .days th { position: static; }\n  }";
  window.PacingTab = function (view, db) {
  var $ = function (s, r) { return (r || view).querySelector(s); };
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  if (!document.getElementById('pacing-css')) { var st = document.createElement('style'); st.id = 'pacing-css'; st.textContent = CSS; document.head.appendChild(st); }
  var REF = db.ref('content/pacing'), listener = null;
  /* ---------- dates ---------- */
  function P(d) { var a = d.split('-'); return new Date(+a[0], a[1] - 1, +a[2]); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function fmt(d) { return d ? P(d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) : '–'; }
  function fmtS(d) { return d ? P(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '–'; }
  var TODAY = iso(new Date());
  function offSet() { var s = {}; (D.noSchool || []).forEach(function (n) { s[n.d] = 1; }); return s; }
  function workday(d, n) { var off = offSet(), x = P(d), c = 0, g = 0; while (c < n && g++ < 400) { x.setDate(x.getDate() + 1); var w = x.getDay(); if (w === 0 || w === 6 || off[iso(x)]) continue; c++; } return iso(x); }
  function monday(d) { var x = P(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return iso(x); }

  /* ---------- data ---------- */
  var D = null, tab = 't3', undo = null, pending = {}, timers = {};
  var ORDER = ['t3', 't4', 'sfs'];
  try { tab = sessionStorage.getItem('pace-tab') || 't3'; } catch (e) {}
  function setSave(t, bad) { var s = $('#save'); if (s) { s.textContent = t; s.classList.toggle('bad', !!bad); } }
  function cleanLinks(a) { return (a || []).filter(function (l) { return l && l.u; }).map(function (l) { return { t: String(l.t || '').trim() || 'Link', u: String(l.u).trim() }; }); }
  function clean(r) { var o = { d: r.d, obj: r.obj || '', plan: r.plan || '', grade: r.grade || '', note: r.note || '' }; if (r.off) o.off = true; var l = cleanLinks(r.links); if (l.length) o.links = l; return o; }
  function save(path, val) {
    pending[path] = val; setSave('Saving…');
    clearTimeout(timers[path]);
    timers[path] = setTimeout(function () {
      var v = pending[path]; delete pending[path];
      REF.child(path).set(v).then(function () { if (!Object.keys(pending).length) setSave('Saved'); })
        .catch(function (e) { setSave('Not saved', true); alert('That didn\'t save: ' + (e.message || e) + (/permission/i.test(e.message || '') ? '\n\nThe database rules may need to allow writes to content/pacing for the teacher account.' : '')); });
    }, 500);
  }
  function saveClass(k) { save('classes/' + k + '/rows', D.classes[k].rows.map(clean)); }
  function okey(o) { return String(o).replace(/[.#$\[\]\/]/g, '_'); }
  function objLinks(o) { return ((D.objLinks || {})[okey(o)]) || []; }
  function saveObjLinks(o, list) { D.objLinks = D.objLinks || {}; var l = cleanLinks(list); if (l.length) D.objLinks[okey(o)] = l; else delete D.objLinks[okey(o)]; save('objLinks/' + okey(o), l.length ? l : null); }
  function saveNoSchool() { save('noSchool', D.noSchool.map(function (n) { return { d: n.d, reason: n.reason || '' }; })); }

  function seedForDb(seed) {
    var out = JSON.parse(JSON.stringify(seed));
    Object.keys(out.classes).forEach(function (k) { out.classes[k].rows = out.classes[k].rows.map(clean); });
    out.version = seed.version || 1; out.updated = firebase.database.ServerValue.TIMESTAMP;
    return out;
  }
  var SEED = null;
  function checkSeed() {
    fetch('/teacher/pacing-seed.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (seed) {
      SEED = seed; if (D && (seed.version || 1) > (D.version || 1)) render();
    }).catch(function () {});
  }
  function updateBanner() {
    if (!SEED || !D || (SEED.version || 1) <= (D.version || 1)) return '';
    return '<div class="msg info noprint" style="margin:0 0 14px;display:flex;gap:12px;align-items:center;flex-wrap:wrap"><span style="flex:1;min-width:260px"><b>Updated plan available.</b> ' + esc(SEED.note || 'Each day now names the practice students work on.') + ' Days you\'ve edited stay the way you left them.</span><button class="btn small primary" id="applySeed">Update my plan</button><button class="btn small" id="skipSeed">Keep mine</button></div>';
  }
  function applySeed() {
    var changed = 0, kept = 0;
    ORDER.forEach(function (k) {
      if (!SEED.classes[k] || !D.classes[k]) return;
      var by = {}; SEED.classes[k].rows.forEach(function (r) { by[r.d] = r; });
      D.classes[k].rows.forEach(function (r) {
        var n = by[r.d]; if (!n || !!r.off !== !!n.off) return;
        if (n.obj === r.obj && n.plan === r.plan) return;
        var wl = n.was ? (Array.isArray(n.was[0]) ? n.was : [n.was]) : [];
        if (wl.some(function (w) { return w && r.obj === w[0] && r.plan === w[1]; })) { r.obj = n.obj; r.plan = n.plan; changed++; } else kept++;
      });
      saveClass(k);
    });
    D.version = SEED.version; save('version', SEED.version);
    return { changed: changed, kept: kept };
  }
  var renumbering = false;
  function start() {
    checkSeed();
    loadResources().then(function () { var a = document.activeElement; if (D && !(a && a.tagName === 'INPUT' && view.contains(a))) render(); });
    listener = REF.on('value', function (snap) {
      var v = snap.val();
      if (!v || !v.classes) {
        view.innerHTML = '<p class="muted">Setting up your pacing guide from the spreadsheet…</p>';
        fetch('/teacher/pacing-seed.json', { cache: 'no-cache' }).then(function (r) { return r.json(); })
          .then(function (seed) { return REF.set(seedForDb(seed)); })
          .catch(function (e) { view.innerHTML = '<div class="msg err">Couldn\'t set up the pacing guide: ' + esc(e.message || e) + '</div>'; });
        return;
      }
      ORDER.forEach(function (k) { if (v.classes[k]) v.classes[k].rows = (v.classes[k].rows || []).filter(Boolean); });
      v.noSchool = (v.noSchool || []).filter(Boolean);
      if (v.pageNum !== 2) {   // plan saved before the unit dividers: move its page numbers once (see /pagenums.js)
        ORDER.forEach(function (k) { if (v.classes[k]) v.classes[k].rows.forEach(NBPages.row); });
        if (!renumbering) {
          renumbering = true;
          REF.transaction(function (d) {
            if (!d || !d.classes || d.pageNum === 2) return d;
            Object.keys(d.classes).forEach(function (k) { var rows = d.classes[k].rows || []; Object.keys(rows).forEach(function (i) { NBPages.row(rows[i]); }); });
            d.pageNum = 2; return d;
          }).catch(function () { renumbering = false; });
        }
      }
      var first = !D; D = v;
      var a = document.activeElement;
      if (first || !(a && a.tagName === 'INPUT' && view.contains(a))) render();
    }, function (e) { view.innerHTML = '<div class="msg err">Couldn\'t load pacing: ' + esc(e.message || e) + '</div>'; });
  }

  /* ---------- derived ---------- */
  function isQuiz(r) { return !r.off && r.obj && /^\s*quiz\b/i.test(r.plan); }
  function summary(k) {
    var c = D.classes[k], by = {}, order = [];
    c.rows.forEach(function (r) {
      if (r.off || !r.obj) return;
      if (!by[r.obj]) { by[r.obj] = { obj: r.obj, start: r.d, days: 0, quiz: '' }; order.push(r.obj); }
      by[r.obj].days++;
      if (isQuiz(r)) by[r.obj].quiz = r.d;
    });
    return order.map(function (o) {
      var s = by[o];
      if (s.quiz) { s.close = workday(s.quiz, +D.retakeDays || 10); s.ext = workday(s.quiz, (+D.retakeDays || 10) + (+D.extDays || 5)); s.fits = s.close > c.end ? 'no' : s.ext > c.end ? 'mid' : 'ok'; }
      return s;
    });
  }
  function fitTag(s) {
    if (!s.quiz) return '<span class="tag no">No quiz day</span>';
    return s.fits === 'ok' ? '<span class="tag ok">Full window</span>' : s.fits === 'mid' ? '<span class="tag mid">Ext. time cut short</span>' : '<span class="tag no">Window cut short</span>';
  }

  /* ---------- moving plans around ---------- */
  var FIELDS = ['obj', 'plan', 'note', 'links'];
  function snapshot(msg) { undo = { msg: msg, classes: JSON.parse(JSON.stringify(D.classes)), noSchool: JSON.parse(JSON.stringify(D.noSchool)) }; }
  /* ---------- links to notebook pages and lessons ---------- */
  var RES = { spreads: {}, lessons: {}, scales: {}, units: {} };
  var UNITA = { 1: '#3f7fc9', 2: '#2f8a52', 3: '#6a4fb8', 4: '#d0692a', 5: '#b8901a', 6: '#c4507a' };
  var UNITL = { 1: '#e3f0ff', 2: '#e2f5e8', 3: '#eee7ff', 4: '#ffeddf', 5: '#fff5d6', 6: '#ffe4ec' };
  function unitOf(o) { return String(o || '').split('.')[0]; }
  function uvars(o) { var u = unitOf(o); return UNITA[u] ? '--uc:' + UNITA[u] + ';--ul:' + UNITL[u] + ';' : ''; }
  function loadResources() {
    var nd = function (t) { return String(t || '').replace(/[\u2013\u2014]/g, '-').replace(/\s+/g, ''); };
    return Promise.all([
      fetch('/notebook-config.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).catch(function () { return {}; }),
      fetch('/lessons/lessons.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).catch(function () { return []; }),
      db.ref('content/spreads').once('value').then(function (x) { return x.val() || {}; }).catch(function () { return {}; }),
      db.ref('content/lessons').once('value').then(function (x) { return x.val() || {}; }).catch(function () { return {}; }),
      fetch('/teacher/pacing-scales.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).catch(function () { return {}; })
    ]).then(function (r) {
      RES.scales = r[4] || {};
      (r[0].units || []).forEach(function (u) { RES.units[u.id] = u.name; });
      (r[0].spreads || []).forEach(function (sp) { RES.spreads[sp.id] = sp.title || sp.label || sp.id; });
      Object.keys(r[2]).forEach(function (k) { var sp = r[2][k] || {}; var id = k.replace(/_/g, '-'); if (sp.hidden) delete RES.spreads[id]; else if (sp.title) RES.spreads[id] = sp.title; });
      (r[1] || []).forEach(function (l) { if (l.pages) RES.lessons[nd(NBPages.range(l.pages))] = { slug: l.slug, title: l.title }; });
      Object.keys(r[3]).forEach(function (slug) { var l = r[3][slug] || {}; if (l.hidden) { Object.keys(RES.lessons).forEach(function (pg) { if (RES.lessons[pg].slug === slug) delete RES.lessons[pg]; }); } else if (l.pages) RES.lessons[nd(NBPages.pages(l))] = { slug: slug, title: l.title || slug }; });
    });
  }
  function autoLinks(plan) {
    var out = [], re = /pp?\.\s*(\d+)\s*[\u2013\u2014-]\s*(\d+)/g, m;
    while ((m = re.exec(plan || ''))) {
      var shown = m[1] + '-' + m[2], id = NBPages.idFor(shown);   // links use the spread's permanent ID
      if (id && RES.spreads[id]) out.push({ k: 'nb', t: 'pp. ' + m[1] + '\u2013' + m[2], u: '/?spread=' + id, title: 'Notebook: ' + RES.spreads[id] });
      var ls = RES.lessons[shown];
      if (ls) out.push({ k: 'vid', t: 'Lesson', u: '/lessons/?lesson=' + encodeURIComponent(ls.slug), title: 'Lesson video: ' + ls.title });
    }
    if (isIntro(plan)) out.push({ k: 'nb', t: 'First-day printables', u: '/teacher/first-day/', title: 'First day: seat cards, By the numbers cards, scavenger hunt, pre-assessments' });
    if (/radicals? bookmark/i.test(plan || '') && RES.spreads['radicals-bookmark']) out.push({ k: 'nb', t: 'Bookmark', u: '/?spread=radicals-bookmark', title: 'Notebook: ' + RES.spreads['radicals-bookmark'] });
    return out;
  }
  function chip(l) { return '<a class="lc ' + (l.k || '') + '" href="' + esc(l.u) + '" target="_blank" rel="noopener" title="' + esc(l.title || l.u) + '">' + esc(l.t) + '</a>'; }
  function rowLinks(r) { return autoLinks(r.plan).concat(cleanLinks(r.links)).map(chip).join(''); }
  /* ---------- INB vocabulary pages (pp. 160-175) ---------- */
  function runs(ns) { var out = [], a = null, b = null; ns.forEach(function (n) { if (a !== null && n === b + 1) b = n; else { if (a !== null) out.push(a === b ? '' + a : a + '\u2013' + b); a = b = n; } }); if (a !== null) out.push(a === b ? '' + a : a + '\u2013' + b); return out.join(', '); }
  function inbVocab(obj, terms) {
    var sc = RES.scales[obj], V = RES.scales._inbVocab; if (!sc || !sc.inb || !sc.inb.length || !V) return null;
    var st = V.start[unitOf(obj)]; if (!st) return null;
    var per = V.rowsPerSpread || 10, groups = {}; terms = terms || sc.inb; if (!terms.length) return null;
    terms.forEach(function (t) { var p = st + Math.floor((t.n - 1) / per) * 2; (groups[p] = groups[p] || []).push(t.n); });
    var label = Object.keys(groups).sort().map(function (p) { p = +p; return '#' + runs(groups[p].sort(function (x, y) { return x - y; })) + ' (pp. ' + p + '\u2013' + (p + 1) + ')'; }).join(' + ');
    return { label: label, terms: terms, link: { k: 'voc', t: 'Vocab ' + label, u: V.pdf, title: 'Vocabulary: ' + terms.map(function (t) { return t.en; }).join(', ') } };
  }
  function vocabDays(k) {             // row index -> vocab for that day. A term is ready on the day its notes spread (term.pp) is taught
    var MAX = 3, rows = D.classes[k].rows, out = {}, byObj = {};   // (or the objective's first notes day); at most 3 a day, extras roll to the next days
    var starts = function (plan) { var a = [], re = /pp?\.\s*(\d+)\s*[\u2013\u2014-]\s*\d+/g, m; while ((m = re.exec(plan || ''))) a.push(+m[1]); return a; };
    rows.forEach(function (r, i) { if (!r.off && r.obj && !isQuiz(r)) (byObj[r.obj] = byObj[r.obj] || []).push(i); });
    Object.keys(byObj).forEach(function (o) {
      var sc = RES.scales[o]; if (!sc || !sc.inb || !sc.inb.length) return;
      var days = byObj[o], notes = days.filter(function (i) { return dayType(rows[i].plan) === 'notes'; });
      var ready = sc.inb.map(function (t) {
        var d0 = notes.length ? notes[0] : days[0];
        if (t.pp) { var hit = notes.filter(function (i) { return starts(rows[i].plan).indexOf(t.pp) >= 0; })[0]; if (hit !== undefined) d0 = hit; }
        return { t: t, at: d0 };
      });
      var left = ready.slice();
      days.forEach(function (i, j) {
        var take = [], last = j === days.length - 1;
        left = left.filter(function (x) { if (x.at <= i && (take.length < MAX || last)) { take.push(x.t); return false; } return true; });
        var v = take.length ? inbVocab(o, take) : null; if (v) out[i] = v;
      });
    });
    return out;
  }
  function schoolIdx(rows) { var a = []; rows.forEach(function (r, i) { if (!r.off) a.push(i); }); return a; }
  function pushDown(k, i) {           // every plan from row i on moves one school day later
    var rows = D.classes[k].rows, idx = schoolIdx(rows), p = idx.indexOf(i);
    if (p < 0) return '';
    var last = rows[idx[idx.length - 1]], spill = last.obj || last.plan ? (last.obj ? last.obj + ' ' : '') + last.plan : '';
    for (var j = idx.length - 1; j > p; j--) FIELDS.forEach(function (f) { rows[idx[j]][f] = rows[idx[j - 1]][f]; });
    FIELDS.forEach(function (f) { rows[i][f] = f === 'links' ? null : ''; });
    if (spill) { last.note = (last.note ? last.note + ' · ' : '') + 'Pushed off the end: ' + spill; }
    return spill;
  }
  function pullUp(k, i) {             // row i's plan is removed and everything after moves one school day earlier
    var rows = D.classes[k].rows, idx = schoolIdx(rows), p = idx.indexOf(i);
    if (p < 0) return;
    for (var j = p; j < idx.length - 1; j++) FIELDS.forEach(function (f) { rows[idx[j]][f] = rows[idx[j + 1]][f]; });
    FIELDS.forEach(function (f) { rows[idx[idx.length - 1]][f] = f === 'links' ? null : ''; });
  }
  function markOff(date, reason) {    // a no-school day for every class
    var spills = [];
    ORDER.forEach(function (k) {
      var rows = D.classes[k].rows, i = rows.findIndex(function (r) { return r.d === date; });
      if (i < 0 || rows[i].off) return;
      var s = pushDown(k, i); if (s) spills.push(D.classes[k].short + ': ' + s);
      rows[i].off = true; rows[i].plan = reason;
      saveClass(k);
    });
    if (!D.noSchool.some(function (n) { return n.d === date; })) { D.noSchool.push({ d: date, reason: reason }); D.noSchool.sort(function (a, b) { return a.d < b.d ? -1 : 1; }); saveNoSchool(); }
    return spills;
  }
  function markOn(date) {
    ORDER.forEach(function (k) {
      var r = D.classes[k].rows.find(function (x) { return x.d === date; });
      if (r && r.off) { delete r.off; r.plan = ''; saveClass(k); }
    });
    D.noSchool = D.noSchool.filter(function (n) { return n.d !== date; }); saveNoSchool();
  }


  /* ---------- Rearrange: drag pieces of a day's plan between days ---------- */
  var arrK = 't3', arrSel = null, arrAdd = null;
  try { arrK = sessionStorage.getItem('pace-arr') || 't3'; } catch (e) {}
  var isNotes = function (x) { return /^pp?\.\s?\d/.test(x); };
  function pieces(plan) {
    plan = String(plan || '').trim(); if (!plan) return [];
    var seg = plan.split(' · ').map(function (x) { return x.trim(); }).filter(Boolean), out = [];
    seg.forEach(function (x, i) {
      var sub = x.split(' + ');
      if (i === 0 && sub.length > 1 && sub.every(function (y) { return isNotes(y.trim()); })) sub.forEach(function (y) { out.push(y.trim()); });
      else out.push(x);
    });
    return out;
  }
  function joinPieces(list) {
    var n = list.filter(isNotes), o = list.filter(function (x) { return !isNotes(x); });
    return n.join(' + ') + (n.length && o.length ? ' · ' : '') + o.join(' · ');
  }
  function setPieces(k, i, list) { var r = D.classes[k].rows[i]; r.plan = joinPieces(list); if (!r.plan) r.obj = ''; }
  function movePiece(k, from, j, to) {
    var rows = D.classes[k].rows; if (from === to || rows[to].off) return;
    snapshot('move'); var a = pieces(rows[from].plan), x = a.splice(j, 1)[0], src = rows[from].obj;
    setPieces(k, from, a); var b = pieces(rows[to].plan); b.push(x); if (!rows[to].obj && src) rows[to].obj = src; setPieces(k, to, b);
    saveClass(k); arrSel = null; render();
  }
  function nextSchool(rows, i) { for (var j = i + 1; j < rows.length; j++) if (!rows[j].off) return j; return -1; }
  function arrView() {
    if (!D.classes[arrK]) arrK = 't3';
    var c = D.classes[arrK], rows = c.rows, today = iso(new Date());
    var h = '<div class="calbar"><span class="muted">Class</span>' + ORDER.map(function (k) { return '<button class="chip" data-arrk="' + k + '" aria-pressed="' + (k === arrK) + '">' + esc(D.classes[k].label) + '</button>'; }).join('') + '</div>';
    h += '<p class="muted" style="margin:0 0 12px;font-size:13px">Drag a piece to another day, or click it and then click <b>Move here</b>. <b>Merge</b> pulls the next day\'s plan into this one and moves everything after it up a day. <b>Split</b> adds an empty day after this one (everything after moves down) and moves the last piece into it.</p>';
    var weeks = {}, order = [];
    rows.forEach(function (r, i) { var w = monday(r.d); if (!weeks[w]) { weeks[w] = []; order.push(w); } weeks[w].push(i); });
    order.forEach(function (w) {
      h += '<div class="awk"><div class="awh">Week of ' + esc(fmtS(w)) + '</div><div class="arow">';
      weeks[w].forEach(function (i) {
        var r = rows[i], ps = pieces(r.plan), q = isQuiz(r);
        if (r.off) { h += '<div class="aday off"><div class="adh">' + esc(fmt(r.d)) + '</div><div class="apz">' + esc(r.plan || 'No school') + '</div></div>'; return; }
        h += '<div class="aday' + (q ? ' q' : '') + (r.d === today ? ' td' : '') + '" data-ai="' + i + '" style="' + uvars(r.obj) + '"><div class="adh"><span>' + esc(fmt(r.d)) + '</span>' + (r.obj ? '<b class="aob">' + esc(r.obj) + '</b>' : '') + '</div><div class="apz">' +
          ps.map(function (x, j) { var sel = arrSel && arrSel.i === i && arrSel.j === j; return '<span class="ap' + (isNotes(x) ? ' n' : '') + (/^quiz\b/i.test(x) ? ' qz' : '') + '" draggable="true" data-ai="' + i + '" data-aj="' + j + '" tabindex="0" role="button" aria-pressed="' + !!sel + '">' + esc(x) + '<button class="apx" data-adel="' + i + ':' + j + '" aria-label="Remove ' + esc(x) + '">×</button></span>'; }).join('') +
          (arrAdd === i ? '<span class="apadd"><input id="apIn" placeholder="e.g. pp. 18–19 (topic) or Work time: Core" aria-label="New piece"><button class="mini" data-aok="' + i + '">Add</button></span>' : '') +
          '</div><div class="aact">' + (arrSel && arrSel.i !== i ? '<button class="mini amv" data-amv="' + i + '">Move here</button>' : '') +
          '<button class="mini" data-aplus="' + i + '" title="Add a piece">+ Add</button>' +
          (nextSchool(rows, i) >= 0 ? '<button class="mini" data-amerge="' + i + '" title="Pull the next day into this one">Merge</button>' : '') +
          (ps.length > 1 ? '<button class="mini" data-asplit="' + i + '" title="Add a day after this and move the last piece there">Split</button>' : '') +
          (!ps.length ? '<button class="mini" data-adrop="' + i + '" title="Remove this empty day; everything after moves up">Close gap</button>' : '') + '</div></div>';
      });
      h += '</div></div>';
    });
    return h;
  }
  function arrClick(b) {
    var rows = D.classes[arrK] && D.classes[arrK].rows, i;
    if (b.dataset.arrk) { arrK = b.dataset.arrk; arrSel = null; arrAdd = null; try { sessionStorage.setItem('pace-arr', arrK); } catch (x) {} render(); return true; }
    if (b.dataset.adel) { var t = b.dataset.adel.split(':'); i = +t[0]; snapshot('remove piece'); var a = pieces(rows[i].plan); a.splice(+t[1], 1); setPieces(arrK, i, a); saveClass(arrK); arrSel = null; render(); return true; }
    if (b.dataset.amv) { movePiece(arrK, arrSel.i, arrSel.j, +b.dataset.amv); return true; }
    if (b.dataset.aplus) { arrAdd = +b.dataset.aplus; render(); var inp = view.querySelector('#apIn'); if (inp) inp.focus(); return true; }
    if (b.dataset.aok) { i = +b.dataset.aok; var v = (view.querySelector('#apIn') || {}).value || ''; v = v.trim(); arrAdd = null; if (v) { snapshot('add piece'); var a2 = pieces(rows[i].plan); a2.push(v); if (!rows[i].obj) { var pj = i; while (pj > 0 && (rows[pj].off || !rows[pj].obj)) pj--; rows[i].obj = rows[pj].obj || ''; } setPieces(arrK, i, a2); saveClass(arrK); } render(); return true; }
    if (b.dataset.amerge) { i = +b.dataset.amerge; var n = nextSchool(rows, i); if (n < 0) return true; snapshot('merge'); var m = pieces(rows[i].plan).concat(pieces(rows[n].plan)); if (!rows[i].obj) rows[i].obj = rows[n].obj; setPieces(arrK, i, m); pullUp(arrK, n); saveClass(arrK); render(); return true; }
    if (b.dataset.asplit) { i = +b.dataset.asplit; var n2 = nextSchool(rows, i); if (n2 < 0) { alert('This is the last day of the term, so there is no day after it to split into.'); return true; } snapshot('split'); var sp = pushDown(arrK, n2), a3 = pieces(rows[i].plan), last = a3.pop(); setPieces(arrK, i, a3); rows[n2].obj = rows[i].obj; setPieces(arrK, n2, [last]); saveClass(arrK); render(); if (sp) alert('The last day was pushed off the end of the term: ' + sp + '. It\'s saved in that day\'s note.'); return true; }
    if (b.dataset.adrop) { snapshot('close gap'); pullUp(arrK, +b.dataset.adrop); saveClass(arrK); render(); return true; }
    return false;
  }

  /* ---------- render ---------- */
  function render() {
    try { sessionStorage.setItem('pace-tab', tab); } catch (e) {}
    var tabs = [['cal', 'Calendar']].concat(ORDER.map(function (k) { return [k, D.classes[k].label]; })).concat([['quiz', 'Quiz dates'], ['off', 'No school'], ['arr', 'Rearrange']]);
    var h = '<div class="tabs ptabs" role="tablist" style="border-bottom:0;margin-bottom:8px">' + tabs.map(function (t) { return '<button role="tab" data-tab="' + t[0] + '" aria-selected="' + (t[0] === tab) + '">' + esc(t[1]) + '</button>'; }).join('') + '</div>';
    h += '<div class="bar"><span class="save" id="save"></span><div class="actions">' +
      (undo ? '<button class="btn small" id="undo">Undo: ' + esc(undo.msg) + '</button>' : '') +
      (D.classes[tab] ? '<button class="btn small" id="csv">Download as spreadsheet</button>' : '') +
      '<button class="btn small" id="print">Print</button></div></div>';
    h += updateBanner();
    if (tab !== 'off' && tab !== 'arr') h += '<div class="ulegend">' + [1, 2, 3, 4].map(function (u) { return '<span><i style="background:' + UNITL[u] + ';box-shadow:inset 0 0 0 2px ' + UNITA[u] + '"></i>' + esc(RES.units[u] || 'Unit ' + u) + '</span>'; }).join('') + '</div>';
    if (D.classes[tab]) h += classView(tab);
    else if (tab === 'cal') h += calView();
    else if (tab === 'quiz') h += quizView();
    else if (tab === 'arr') h += arrView();
    else h += offView();
    h += '<details class="card noprint" style="margin-top:24px"><summary class="muted" style="cursor:pointer">Start over</summary><p style="margin-top:10px">Replace everything here with the original spreadsheet plan. This can\'t be undone.</p><button class="btn small" id="reset">Start over from the spreadsheet</button><p style="margin-top:14px">Or put the latest plan on every day, keeping your links, grade dates and notes. Days you changed by hand get replaced too.</p><button class="btn small" id="forceSeed">Apply the latest plan to every day</button></details>';
    view.innerHTML = h + '<dialog class="lkd" id="lkd"></dialog>';
    var tl = view.querySelector('#tl'); if (tl) { var td = tl.querySelector('.dh.td'); if (td) tl.scrollLeft = Math.max(0, td.offsetLeft - 260); }
    if (focusRow) { var fr = view.querySelector('tr[data-i="' + focusRow + '"] input[data-f="plan"]'); focusRow = null; if (fr) { fr.scrollIntoView({ block: 'center' }); fr.focus(); } }
  }
  function classView(k) {
    var c = D.classes[k], rows = c.rows, weekStart = rows.length ? monday(rows[0].d) : '', lastWk = '';
    return objChips(k) + dayTable(k);
  }
  function objChips(k) {
    return '<div class="objs">' + summary(k).map(function (s) {
      return '<div class="oc" style="' + uvars(s.obj) + '"><b>' + esc(s.obj) + '</b> · ' + s.days + ' day' + (s.days === 1 ? '' : 's') + '<br>' +
        (s.quiz ? 'Quiz ' + fmtS(s.quiz) + ' · closes ' + fmtS(s.close) : 'No quiz day yet') + '<br><span class="w ' + (s.fits === 'ok' ? 'ok' : 'no') + '">' +
        (!s.quiz ? '' : s.fits === 'ok' ? 'Full window' : s.fits === 'mid' ? 'Ext. time cut short' : 'Window cut short') + '</span>' +
        '<div class="lk">' + objLinks(s.obj).map(chip).join('') + (inbVocab(s.obj) ? chip(inbVocab(s.obj).link) : '') + '</div><button class="mini noprint" data-a="objlinks" data-o="' + esc(s.obj) + '">' + (objLinks(s.obj).length ? 'Edit assignment links' : '+ Assignment links') + '</button></div>';
    }).join('') + '</div>';
  }
  function dayTable(k) {
    var c = D.classes[k], rows = c.rows, weekStart = rows.length ? monday(rows[0].d) : '', lastWk = '', vd = vocabDays(k);
    var h = '<div class="tw"><table class="days"><colgroup><col style="width:112px"><col style="width:72px"><col><col style="width:12%"><col style="width:14%"><col style="width:300px"></colgroup><thead><tr><th>Date</th><th>Obj</th><th>Plan</th><th>Grade dates</th><th>Notes</th><th class="noprint"></th></tr></thead><tbody>';
    rows.forEach(function (r, i) {
      var wk = monday(r.d);
      if (wk !== lastWk) {
        lastWk = wk;
        var n = Math.round((P(wk) - P(weekStart)) / 6048e5) + 1;
        h += '<tr class="wk"><td colspan="6">Week ' + n + ' · ' + fmtS(wk) + '<button class="wkp noprint" data-a="lpweek" data-wk="' + wk + '">Print this week\'s lesson plans</button></td></tr>';
      }
      var cls = (r.off ? 'off ' : '') + (isQuiz(r) ? 'quiz ' : '') + (r.d === TODAY ? 'today' : '');
      h += '<tr class="' + cls + '" data-i="' + i + '" style="' + (r.off ? '' : uvars(r.obj)) + '"><td class="dt">' + fmt(r.d) + '</td>' +
        '<td class="ocell"><input class="ob" data-f="obj" value="' + esc(r.obj) + '" aria-label="Objective ' + fmt(r.d) + '"' + (r.off ? ' disabled' : '') + '></td>' +
        '<td class="pl"><input data-f="plan" value="' + esc(r.plan) + '" aria-label="Plan ' + fmt(r.d) + '"><div class="lk">' + (r.off ? '' : rowLinks(r) + (vd[i] ? chip(vd[i].link) : '')) + '</div></td>' +
        '<td class="gd"><input data-f="grade" value="' + esc(r.grade) + '" aria-label="Grade dates ' + fmt(r.d) + '"></td>' +
        '<td class="nt"><input data-f="note" value="' + esc(r.note) + '" aria-label="Notes ' + fmt(r.d) + '"></td>' +
        '<td class="acts">' + (r.off
          ? '<button class="mini" data-a="on" title="Make this a school day again (every class)">School day</button>'
          : '<button class="mini" data-a="down" title="Push this day\'s plan and everything after it one day later">Push ↓</button><button class="mini" data-a="up" title="Remove this day\'s plan and pull everything after it one day earlier">Pull ↑</button><button class="mini" data-a="off" title="No school this day for every class; plans get pushed back">No school</button><button class="mini" data-a="links" title="Add links for this day (activity, Canvas page, worksheet)">Links</button><button class="mini" data-a="lp" title="Printable lesson plan for this day">Plan</button><button class="mini" data-a="sub" title="Sub plans for this day: one-page cover with procedures, then each class">Sub</button>') + '</td></tr>';
    });
    h += '</tbody></table></div><p class="legend">Quiz days (Plan starts with "Quiz") are highlighted, and they set the retake dates on the Quiz dates tab. <b>Push ↓</b> moves this day and everything after it one school day later. <b>Pull ↑</b> removes this day\'s plan and moves everything after it one day earlier. <b>No school</b> marks the day off for all three classes and pushes their plans back. Grade dates stay put. Pages like "pp. 4–5" link to that notebook spread and its lesson video on their own. <b>Vocab</b> chips mark the days students add terms to their vocabulary pages (pp. 160–177); it opens the printable pages. Use <b>Links</b> to add an activity or Canvas page for a day, and <b>+ Assignment links</b> above for an objective\'s Skill Builder, Core and Extension.</p>';
    return h;
  }
  function quizView() {
    var h = '<div class="card"><h2>Quiz dates and retake windows</h2><p class="muted">Built from the quiz days in each class tab. Retakes close ' + (D.retakeDays || 10) + ' school days after the quiz; extended time adds ' + (D.extDays || 5) + ' more.</p>' +
      '<table class="list"><thead><tr><th>Class</th><th>Obj</th><th>Starts</th><th>Days</th><th>Quiz</th><th>Retakes close</th><th>Ext. time closes</th><th>Term ends</th><th></th></tr></thead><tbody>';
    ORDER.forEach(function (k) {
      var c = D.classes[k];
      summary(k).forEach(function (s) {
        h += '<tr><td>' + esc(c.short) + '</td><td><span class="uchip" style="background:' + (UNITL[unitOf(s.obj)] || '#eef1f6') + ';color:' + (UNITA[unitOf(s.obj)] || 'inherit') + '">' + esc(s.obj) + '</span></td><td>' + fmtS(s.start) + '</td><td>' + s.days + '</td><td>' + (s.quiz ? fmt(s.quiz) : '–') + '</td><td>' + (s.close ? fmt(s.close) : '–') + '</td><td>' + (s.ext ? fmt(s.ext) : '–') + '</td><td>' + fmtS(c.end) + '</td><td>' + fitTag(s) + '</td></tr>';
      });
    });
    return h + '</tbody></table></div>';
  }
  function offView() {
    return '<div class="card"><h2>No-school days</h2><p class="muted">These are skipped when counting retake windows. To add one, use <b>No school</b> on that day in any class tab. You can edit the reason here.</p>' +
      '<table class="list"><thead><tr><th style="width:180px">Date</th><th>Reason</th><th></th></tr></thead><tbody>' +
      D.noSchool.map(function (n, i) { return '<tr data-n="' + i + '"><td>' + fmt(n.d) + '</td><td><input data-f="reason" value="' + esc(n.reason) + '" aria-label="Reason for ' + fmt(n.d) + '"></td><td class="acts"><button class="mini" data-a="ns-on" data-d="' + n.d + '">Make it a school day</button></td></tr>'; }).join('') +
      '</tbody></table></div>';
  }

  /* ---------- events ---------- */
  view.addEventListener('input', function (e) {
    var x = e.target;
    if (x.dataset.f === 'reason') { D.noSchool[+x.closest('tr').dataset.n].reason = x.value; saveNoSchool(); return; }
    var tr = x.closest('tr[data-i]'); if (!tr || !D.classes[tab]) return;
    var r = D.classes[tab].rows[+tr.dataset.i]; r[x.dataset.f] = x.value;
    if (x.dataset.f === 'plan' || x.dataset.f === 'obj') tr.classList.toggle('quiz', isQuiz(r));
    saveClass(tab);
  });
  view.addEventListener('change', function (e) {
    if ((e.target.dataset.f === 'plan' || e.target.dataset.f === 'obj') && D.classes[tab]) {
      var o = $('.objs', view); if (o) o.outerHTML = objChips(tab);
      var tr = e.target.closest('tr[data-i]'); if (tr) { var lk = tr.querySelector('.lk'); if (lk) lk.innerHTML = rowLinks(D.classes[tab].rows[+tr.dataset.i]); }
    }
    if (e.target.dataset.cal) { calSel = e.target.dataset.cal; render(); }
  });
  view.addEventListener('keydown', function (e) {
    var x = e.target; if (x.tagName !== 'INPUT' || !x.closest('table.days')) return;
    if (e.key === 'Enter' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      var rows = Array.prototype.slice.call(view.querySelectorAll('table.days input[data-f="' + x.dataset.f + '"]:not(:disabled)'));
      var n = rows[rows.indexOf(x) + (e.key === 'ArrowUp' ? -1 : 1)];
      if (n) { n.focus(); n.select(); }
    }
  });
  view.addEventListener('dragstart', function (e) { var ap = e.target.closest && e.target.closest('.ap'); if (!ap) return; e.dataTransfer.setData('text/plain', ap.dataset.ai + ':' + ap.dataset.aj); e.dataTransfer.effectAllowed = 'move'; ap.classList.add('drag'); });
  view.addEventListener('dragover', function (e) { var d = e.target.closest && e.target.closest('.aday[data-ai]'); if (!d) return; e.preventDefault(); d.classList.add('over'); });
  view.addEventListener('dragleave', function (e) { var d = e.target.closest && e.target.closest('.aday[data-ai]'); if (d && !d.contains(e.relatedTarget)) d.classList.remove('over'); });
  view.addEventListener('drop', function (e) { var d = e.target.closest && e.target.closest('.aday[data-ai]'); if (!d) return; e.preventDefault(); var t = (e.dataTransfer.getData('text/plain') || '').split(':'); if (t.length === 2) movePiece(arrK, +t[0], +t[1], +d.dataset.ai); });
  view.addEventListener('keydown', function (e) {
    if (tab !== 'arr') return;
    if (e.target.id === 'apIn' && e.key === 'Enter') { var ok = view.querySelector('[data-aok]'); if (ok) ok.click(); return; }
    if (e.target.id === 'apIn' && e.key === 'Escape') { arrAdd = null; render(); return; }
    var ap = e.target.closest && e.target.closest('.ap'); if (ap && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); ap.click(); }
  });
  view.addEventListener('click', function (e) {
    if (!e.target.closest('a')) { var ce = e.target.closest('.ce, .ce2, .ob[data-k]'); if (ce) { tab = ce.dataset.k; focusRow = ce.dataset.i; render(); return; } }
    if (tab === 'arr' && !e.target.closest('button')) { var apc = e.target.closest('.ap'); if (apc) { var ii = +apc.dataset.ai, jj = +apc.dataset.aj; arrSel = arrSel && arrSel.i === ii && arrSel.j === jj ? null : { i: ii, j: jj }; render(); return; } }
    var b = e.target.closest('button'); if (!b) return;
    if (tab === 'arr' && arrClick(b)) return;
    if (b.dataset.tab) { tab = b.dataset.tab; render(); return; }
    if (b.dataset.calmode) { calMode = b.dataset.calmode; try { sessionStorage.setItem('pace-calmode', calMode); } catch (x) {} render(); return; }
    if (b.dataset.cal) { calSel = b.dataset.cal; try { sessionStorage.setItem('pace-cal', calSel); } catch (x) {} render(); return; }
    if (b.dataset.a === 'objlinks') { openLinks('Assignment links for ' + b.dataset.o, objLinks(b.dataset.o).length ? objLinks(b.dataset.o) : [{ t: b.dataset.o + ' Skill Builder', u: '' }, { t: b.dataset.o + ' Core', u: '' }, { t: b.dataset.o + ' Extension', u: '' }], function (l) { saveObjLinks(b.dataset.o, l); render(); }); return; }
    if (b.id === 'print') { if (tab === 'cal') printCal(); else window.print(); return; }
    if (b.id === 'applySeed') { snapshot('plan update'); var res = applySeed(); render(); alert('Updated ' + res.changed + ' day' + (res.changed === 1 ? '' : 's') + '.' + (res.kept ? ' Left ' + res.kept + ' day' + (res.kept === 1 ? '' : 's') + ' you had edited.' : '')); return; }
    if (b.id === 'forceSeed') {
      if (!confirm('Put the latest plan on every day? Your links, grade dates and notes stay; edited plans get replaced. Undo can reverse it.')) return;
      fetch('/teacher/pacing-seed.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (seed) {
        SEED = seed; snapshot('plan update'); var n = 0;
        ORDER.forEach(function (k) {
          if (!seed.classes[k] || !D.classes[k]) return;
          var by = {}; seed.classes[k].rows.forEach(function (r) { by[r.d] = r; });
          D.classes[k].rows.forEach(function (r) { var s2 = by[r.d]; if (!s2 || r.off || s2.off) return; if (r.obj !== s2.obj || r.plan !== s2.plan) { r.obj = s2.obj; r.plan = s2.plan; n++; } });
          saveClass(k);
        });
        D.version = seed.version; save('version', seed.version); render(); alert('Updated ' + n + ' day' + (n === 1 ? '' : 's') + '.');
      });
      return;
    }
    if (b.id === 'skipSeed') { D.version = SEED.version; save('version', SEED.version); render(); return; }
    if (b.id === 'csv') { csv(tab); return; }
    if (b.id === 'undo' && undo) {
      D.classes = undo.classes; D.noSchool = undo.noSchool; if (undo.msg === 'plan update') { D.version = 1; save('version', 1); } undo = null;
      ORDER.forEach(saveClass); saveNoSchool(); render(); return;
    }
    if (b.id === 'reset') {
      if (!confirm('Replace all pacing with the original spreadsheet plan?')) return;
      fetch('/teacher/pacing-seed.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (seed) { undo = null; return REF.set(seedForDb(seed)); });
      return;
    }
    if (b.dataset.a === 'lpweek') { var wk0 = b.dataset.wk, list = []; D.classes[tab].rows.forEach(function (rr, ii) { if (monday(rr.d) === wk0 && !rr.off && (rr.obj || rr.plan)) list.push({ k: tab, i: ii }); }); if (list.length) printPlans(list, 'Lesson plans · week of ' + fmtS(wk0)); return; }
    if (b.dataset.a === 'ns-on') { snapshot('school day ' + fmtS(b.dataset.d)); markOn(b.dataset.d); render(); return; }
    var tr = b.closest('tr[data-i]'); if (!tr) return;
    var i = +tr.dataset.i, rows = D.classes[tab].rows, r = rows[i];
    if (b.dataset.a === 'lp') { printPlans([{ k: tab, i: i }], 'Lesson plan · ' + fmt(r.d)); return; }
    if (b.dataset.a === 'sub') { printSub(r.d); return; }
    if (b.dataset.a === 'links') { openLinks('Links for ' + fmt(r.d), cleanLinks(r.links).length ? cleanLinks(r.links) : [{ t: '', u: '' }], function (l) { r.links = cleanLinks(l); if (!r.links.length) delete r.links; saveClass(tab); render(); }); return; }
    if (b.dataset.a === 'down') {
      snapshot('push ' + fmtS(r.d));
      var s = pushDown(tab, i); saveClass(tab); render();
      if (s) alert('The last day\'s plan ("' + s + '") was pushed past the end of the term. It\'s saved in that day\'s notes.');
    } else if (b.dataset.a === 'up') {
      if ((r.obj || r.plan) && !confirm('Remove "' + (r.plan || r.obj) + '" on ' + fmt(r.d) + ' and pull everything after it one day earlier?')) return;
      snapshot('pull ' + fmtS(r.d)); pullUp(tab, i); saveClass(tab); render();
    } else if (b.dataset.a === 'off') {
      var reason = prompt('No school on ' + fmt(r.d) + ' for every class. Plans in all three classes get pushed back a day.\n\nReason:', 'No school');
      if (reason === null) return;
      snapshot('no school ' + fmtS(r.d));
      var sp = markOff(r.d, reason.trim() || 'No school'); render();
      if (sp.length) alert('These plans were pushed past the end of the term and saved in the last day\'s notes:\n' + sp.join('\n'));
    } else if (b.dataset.a === 'on') {
      if (!confirm('Make ' + fmt(r.d) + ' a school day again for every class? It will be a blank day you can fill in.')) return;
      snapshot('school day ' + fmtS(r.d)); markOn(r.d); render();
    }
  });
  var calSel = 'both', focusRow = null, calMode = 'line';
  try { calMode = sessionStorage.getItem('pace-calmode') || 'line'; } catch (e) {}
  try { calSel = sessionStorage.getItem('pace-cal') || 'both'; } catch (e) {}
  function entryFor(k, d) { var rows = D.classes[k].rows; for (var i = 0; i < rows.length; i++) if (rows[i].d === d) return { k: k, i: i, r: rows[i] }; return null; }
  function calView() {
    var off = {}; (D.noSchool || []).forEach(function (n) { off[n.d] = n.reason || 'No school'; });
    var all = []; ORDER.forEach(function (k) { D.classes[k].rows.forEach(function (r) { all.push(r.d); }); });
    all.sort();
    var groups = calSel === 'p1' ? [['sfs']] : calSel === 'p34' ? [['t3', 't4']] : [['t3', 't4'], ['sfs']];
    var tagOf = { t3: 'P3–4', t4: 'P3–4', sfs: 'P1' };
    var h = '<div class="calbar"><span class="muted" style="font-size:13px">Show</span>' +
      [['both', 'All classes'], ['p34', 'Periods 3 & 4'], ['p1', 'Period 1 (SFS)']].map(function (o) { return '<button class="chip" data-cal="' + o[0] + '" aria-pressed="' + (calSel === o[0]) + '">' + o[1] + '</button>'; }).join('') +
      '<span style="flex:1"></span>' + [['line', 'Timeline'], ['month', 'Month grid']].map(function (o) { return '<button class="chip" data-calmode="' + o[0] + '" aria-pressed="' + (calMode === o[0]) + '">' + o[1] + '</button>'; }).join('') +
      '<span class="muted" style="font-size:13px;margin-left:6px">Click a day to edit it.</span></div>';
    if (!all.length) return h;
    if (calMode === 'line') return h + timeline(all, off, groups);
    var m = P(all[0]); m.setDate(1); var last = P(all[all.length - 1]);
    while (m <= last) {
      var y = m.getFullYear(), mo = m.getMonth();
      h += '<section class="month"><h3>' + m.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) + '</h3><div class="cal">' +
        ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(function (d) { return '<div class="hd">' + d + '</div>'; }).join('');
      var first = new Date(y, mo, 1); if (iso(first) < all[0]) first = P(monday(all[0]));
      var lead = (first.getDay() + 6) % 7; if (lead > 4) lead = 0;
      for (var b = 0; b < lead; b++) h += '<div class="cday blank"></div>';
      for (var d = new Date(first); d.getMonth() === mo; d.setDate(d.getDate() + 1)) {
        var w = d.getDay(); if (w === 0 || w === 6) continue;
        var key = iso(d), num = d.getDate();
        if (key > all[all.length - 1]) break;
        if (off[key]) { h += '<div class="cday off"><span class="dn">' + num + '</span>' + esc(off[key]) + '</div>'; continue; }
        var ents = [], grade = '';
        groups.forEach(function (g) { for (var j = 0; j < g.length; j++) { var e = entryFor(g[j], key); if (e) { ents.push(e); if (e.r.grade) grade = e.r.grade; break; } } });
        h += '<div class="cday' + (key === TODAY ? ' today' : '') + '"><span class="dn">' + num + '</span>' +
          ents.map(function (e) {
            if (e.r.off) return '';
            if (!e.r.obj && !e.r.plan) return '';
            return '<div class="ce' + (isQuiz(e.r) ? ' q' : '') + '" style="' + uvars(e.r.obj) + '" data-k="' + e.k + '" data-i="' + e.i + '" title="Edit in ' + esc(D.classes[e.k].label) + '">' +
              (groups.length > 1 ? '<span class="ct">' + tagOf[e.k] + '</span>' : '') + (e.r.obj ? '<span class="co">' + esc(e.r.obj) + '</span>' : '') + esc(e.r.plan) +
              '<div class="lk">' + rowLinks(e.r) + '</div></div>';
          }).join('') + (grade ? '<div class="cg">' + esc(grade) + '</div>' : '') + '</div>';
      }
      h += '</div></section>';
      m = new Date(y, mo + 1, 1);
    }
    return h;
  }
  /* ---------- printable calendar: one month per page, black on white ---------- */
  function printCal() {
    var w = window.open('', '_blank');
    if (!w) { alert('Your browser blocked the new tab. Allow pop-ups for this site and try again.'); return; }
    var off = {}; (D.noSchool || []).forEach(function (n) { off[n.d] = n.reason || 'No school'; });
    var all = []; ORDER.forEach(function (k) { D.classes[k].rows.forEach(function (r) { all.push(r.d); }); }); all.sort();
    var groups = calSel === 'p1' ? [['sfs']] : calSel === 'p34' ? [['t3', 't4']] : [['t3', 't4'], ['sfs']];
    var who = calSel === 'p1' ? 'Period 1 (SFS)' : calSel === 'p34' ? 'Periods 3 & 4' : 'All classes', two = groups.length > 1;
    var h = '', m = P(all[0]); m.setDate(1);
    var last = P(all[all.length - 1]);
    while (m <= last) {
      var y = m.getFullYear(), mo = m.getMonth(), days = [], d;
      for (d = P(monday(iso(new Date(y, mo, 1)))); d <= new Date(y, mo + 1, 0); d.setDate(d.getDate() + 1)) if (d.getDay() % 6) days.push(iso(d));
      while (days.length % 5) { days.push(iso(d)); d.setDate(d.getDate() + 1); }
      var weeks = []; for (var q = 0; q < days.length; q += 5) weeks.push(days.slice(q, q + 5));
      weeks = weeks.filter(function (wk) { return wk.some(function (x) { return P(x).getMonth() === mo && x >= all[0] && x <= all[all.length - 1]; }); });
      h += '<section class="pm"><header><h1>' + m.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) + '</h1><span>Algebra 3/4 \u00b7 ' + esc(who) + '</span></header><table><thead><tr>' +
        ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' +
        weeks.map(function (wk) { return '<tr style="height:' + (6.55 / weeks.length).toFixed(2) + 'in">' + wk.map(function (key) {
          if (P(key).getMonth() !== mo) return '<td></td>';
          var num = '<div class="dn">' + P(key).getDate() + '</div>';
          if (off[key]) return '<td>' + num + '<i>' + esc(off[key]) + '</i></td>';
          var grade = '', body = groups.map(function (g) {
            var e = null; g.forEach(function (k) { e = e || entryFor(k, key); });
            if (!e || e.r.off || (!e.r.obj && !e.r.plan)) return '';
            if (e.r.grade) grade = e.r.grade;
            var act = actOf(e.r.plan), plan = String(e.r.plan).split(' \u00b7 ').filter(function (x) { return !isAct(x) && !/^Extension \(optional\)$/i.test(x); }).join(' \u00b7 ');
            return '<div class="e' + (isQuiz(e.r) ? ' q' : '') + '"><b>' + (two ? (g[0] === 'sfs' ? 'P1 ' : 'P3\u20134 ') : '') + esc(e.r.obj) + '</b> ' + esc(plan) + (act ? '<div class="act">' + esc(act) + '</div>' : '') + '</div>';
          }).join('');
          return '<td>' + num + body + (grade ? '<div class="g">' + esc(grade) + '</div>' : '') + '</td>';
        }).join('') + '</tr>'; }).join('') + '</tbody></table></section>';
      m = new Date(y, mo + 1, 1);
    }
    var css = '*{box-sizing:border-box}body{margin:0;background:#eee;color:#000;font:' + (two ? '8.5pt/1.22' : '10pt/1.3') + ' Lexend,Arial,sans-serif}' +
      '.bar{position:sticky;top:0;background:#fff;border-bottom:1px solid #999;padding:10px 16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:13px}.bar button{font:inherit;font-weight:600;border:1px solid #000;background:#fff;border-radius:8px;padding:7px 14px;cursor:pointer}' +
      '.pm{background:#fff;width:10.2in;margin:16px auto;padding:.1in}.pm header{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:.06in}h1{font:700 18pt/1 "League Spartan",Lexend,Arial,sans-serif;margin:0}' +
      'table{width:calc(100% - 3px);border-collapse:collapse;table-layout:fixed}th{font-size:9pt;text-align:left;padding:2px 5px;border-bottom:1.5px solid #000}td{border:.75px solid #777;vertical-align:top;padding:3px 5px;overflow-wrap:break-word}' +
      '.dn{font-weight:600;font-size:9pt}.e{margin-top:2px}.e+.e{border-top:.5px solid #aaa;margin-top:3px;padding-top:3px}.e.q{border:1.75px solid #000;border-radius:4px;padding:1px 4px;font-weight:600}.act{font-weight:600;text-decoration:underline}.g{font-style:italic;margin-top:3px}' +
      '@page{size:letter landscape;margin:.4in}@media print{body{background:#fff}.bar{display:none}.pm{width:auto;margin:0;padding:0;break-after:page;break-inside:avoid}.pm:last-child{break-after:auto}}';
    w.document.open();
    w.document.write('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Pacing calendar \u00b7 ' + esc(who) + '</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@700&family=Lexend:wght@400;600&display=swap"><style>' + css + '</style></head><body><div class="bar"><button onclick="window.print()">Print</button><span>One month per page, black and white. To print one class, choose it on the Calendar tab first.</span></div>' + h + '</body></html>');
    w.document.close();
  }
  var UNITC = { 1: '#cfe8ff', 2: '#d8f3dc', 3: '#e6d9ff', 4: '#ffe5d0', 5: '#fff1c2', 6: '#ffdbe4' };
  function timeline(all, off, groups) {
    var start = P(monday(all[0])), endD = all[all.length - 1], days = [];
    for (var d = new Date(start); iso(d) <= endD; d.setDate(d.getDate() + 1)) { var w = d.getDay(); if (w > 0 && w < 6) days.push(iso(d)); }
    var COL = 112, n = days.length, col = function (i) { return (i + 2) + ' / span 1'; };
    var lanes = groups.map(function (g) { return { keys: g, name: g[0] === 'sfs' ? 'Period 1 (SFS)' : 'Periods 3 & 4' }; });
    var h = '<div class="tl" id="tl"><div class="tlg" style="grid-template-columns:132px repeat(' + n + ', ' + COL + 'px)">';
    // month row
    h += '<div class="lbl mh" style="grid-row:1;grid-column:1"></div>';
    var i = 0; while (i < n) { var mo = days[i].slice(0, 7), j = i; while (j < n && days[j].slice(0, 7) === mo) j++;
      h += '<div class="mh" style="grid-row:1;grid-column:' + (i + 2) + ' / span ' + (j - i) + '"><span style="position:sticky;left:140px">' + P(days[i]).toLocaleDateString('en-US', { month: 'long' }) + '</span></div>'; i = j; }
    // week + day rows
    h += '<div class="lbl wh" style="grid-row:2;grid-column:1">Week of</div><div class="lbl dh" style="grid-row:3;grid-column:1"></div>';
    days.forEach(function (k, x) {
      var mon = P(k).getDay() === 1;
      if (mon || x === 0) { var span = 0; while (x + span < n && (span === 0 || P(days[x + span]).getDay() !== 1)) span++; h += '<div class="wh wkstart" style="grid-row:2;grid-column:' + (x + 2) + ' / span ' + span + '">' + fmtS(monday(k)) + '</div>'; }
      h += '<div class="dh' + (k === TODAY ? ' td' : '') + (mon ? ' wkstart' : '') + '" style="grid-row:3;grid-column:' + col(x) + '">' + P(k).toLocaleDateString('en-US', { weekday: 'short' }) + ' ' + P(k).getDate() + '</div>';
    });
    var row = 4;
    lanes.forEach(function (ln) {
      // which class row applies on each day (Term 3 then Term 4 for P3-4)
      var ent = days.map(function (k) { for (var q = 0; q < ln.keys.length; q++) { var e = entryFor(ln.keys[q], k); if (e) return e; } return null; });
      h += '<div class="lbl" style="grid-row:' + row + ' / span 2;grid-column:1">' + ln.name + '</div>';
      // objective bars
      var x = 0, seen = {}, tot = {};
      ln.keys.forEach(function (kk) { summary(kk).forEach(function (sm) { tot[kk + sm.obj] = sm.days; }); });
      while (x < n) {
        var e = ent[x], o = e && !e.r.off ? e.r.obj : '', y = x + 1;
        if (off[days[x]]) { while (y < n && off[days[y]]) y++; h += '<div class="ob offc" style="grid-row:' + row + ';grid-column:' + (x + 2) + ' / span ' + (y - x) + '">' + esc(off[days[x]]) + '</div>'; x = y; continue; }
        if (!o) { x++; continue; }
        while (y < n && !off[days[y]] && ent[y] && !ent[y].r.off && ent[y].r.obj === o) y++;
        var unit = String(o).split('.')[0];
        h += '<div class="ob" data-k="' + e.k + '" data-i="' + e.i + '" title="' + esc(o) + '" style="grid-row:' + row + ';grid-column:' + (x + 2) + ' / span ' + (y - x) + ';background:' + (UNITL[unit] || '#eef1f6') + ';box-shadow:inset 4px 0 0 ' + (UNITA[unit] || 'transparent') + '">' + esc(o) + (seen[e.k + o] ? '' : ' · ' + (tot[e.k + o] || (y - x)) + ' day' + ((tot[e.k + o] || (y - x)) === 1 ? '' : 's')) + '</div>';
        seen[e.k + o] = 1;
        x = y;
      }
      // day plans
      days.forEach(function (k, x2) {
        var e2 = ent[x2], mon = P(k).getDay() === 1;
        if (off[k] || (e2 && e2.r.off)) { h += '<div class="pc off' + (mon ? ' wkstart' : '') + '" style="grid-row:' + (row + 1) + ';grid-column:' + col(x2) + '"></div>'; return; }
        if (!e2) { h += '<div class="pc' + (mon ? ' wkstart' : '') + '" style="grid-row:' + (row + 1) + ';grid-column:' + col(x2) + ';cursor:default"></div>'; return; }
        h += '<div class="pc ce2' + (isQuiz(e2.r) ? ' q' : '') + (mon ? ' wkstart' : '') + '" data-k="' + e2.k + '" data-i="' + e2.i + '" style="grid-row:' + (row + 1) + ';grid-column:' + col(x2) + '" title="' + esc(e2.r.plan) + '">' + esc(e2.r.plan) +
          '<div class="lk">' + rowLinks(e2.r) + '</div>' + (e2.r.grade ? '<div class="gc">' + esc(e2.r.grade) + '</div>' : '') + '</div>';
      });
      row += 2;
    });
    return h + '</div></div><p class="legend">Scroll sideways to move through the semester. Bars are colored by unit. Click a bar or a day to edit it.</p>';
  }
  /* ---------- printable lesson plans ---------- */
  function practicePart(plan) { var m = String(plan).split(' · '); return m.length > 1 ? m.slice(1).join(' · ') : ''; }
  function withVocab(ag, v) {          // vocab days: students do the vocabulary pages together with bell work (5 more minutes, taken from the longest segment)
    if (!v) return ag;
    var j = 0; ag.forEach(function (a, x) { if (a[0] > ag[j][0]) j = x; });
    if (ag[j][0] < 30) return ag;
    ag[j] = [ag[j][0] - 5, ag[j][1], ag[j][2]];
    var vt = 'Vocabulary pages: add ' + v.label + ' (' + v.terms.map(function (t) { return t.en; }).join(', ') + '). Students look up each definition, then add a picture and their own words.';
    if (ag[0] && /^Bell work/.test(ag[0][1])) { ag[0] = [ag[0][0] + 5, ag[0][1] + ' + vocabulary', (ag[0][2] ? ag[0][2] + ' ' : '') + vt]; return ag; }
    ag.unshift([5, 'Vocabulary', vt]);
    return ag;
  }
  function isIntro(p) { return /^\s*(intro\b|first day)/i.test(String(p || '').split(' · ')[0]); }
  function firstObj(k) { var f = (D.classes[k].rows || []).filter(function (x) { return !x.off && x.obj; })[0]; return f ? f.obj : ''; }
  function introAgenda(r, k) {
    var mon = P(r.d).getDay() === 1, sfs = k === 'sfs', fo = firstObj(k) || 'the first objective';
    var door = [3, 'Door', 'Greet each student and hand them a random seat-number card (1\u201330). They find their numbered seat.'];
    var btn = function (m) { return [m, 'Class Warm-Up: By the numbers', 'Bluffing game. Show your 5 numbers (1 fake); tables get 1 minute to guess, +1 per number explained, +2 for spotting the fake. Students make their own card (4 real, 1 fake, star the fake on the back; back = info card). Pairs hold up cards (cards stay in their own hands), guess the fake and one number, then switch. Collect cards.']; };
    var hunt = function (m) { return [m, 'Room and link hunt', 'Pairs complete the scavenger card (seats, notebook spot, paper copies, supplies, Classroom Screen, vocab pages, Canvas, notes hub, YouTube, ParentVUE), then review together.']; };
    var syl = function (m, all) { return [m, 'Syllabus', 'Learning cycle (Learn, Revise 2 of 4: Summarize, Fix it, Teach it, One-pager, Assess) and 1\u20134 grading (3.2+ A, 2.5 B, 1.7 C, 1.0 D; no work = 0; Learn only caps at 1).' + (all ? ' One retake within 10 school days (+5 extended time). AI is a learning tool on approved assignments.' : '') + ' Check: 3 parts of the cycle? Highest score with Learn only? One way to Revise?']; };
    var pre = function (m) { return [m, fo + ' pre-assessment', 'Ungraded, on paper, 2 questions per level. Students circle a confidence choice after each one and skip anything they\u2019ve never seen. Show answers; their highest level with both right is their starting goal.']; };
    var trk = function (m) { return [m, 'Tracker', 'Model in demo mode on the projector, then students sign in (first name + perm ID @yumaunion.org), open ' + fo + ', and set a goal. Note anyone who can\u2019t sign in.']; };
    var refl = function (m) { return [m, 'Reflection', 'End-of-class reflection in the tracker.']; };
    if (mon && sfs) return [door, btn(11), syl(8, false), trk(8), refl(5)];
    if (mon) return [door, btn(12), hunt(7), syl(10, false), pre(15), trk(8), refl(5)];
    return [door, btn(12), [10, 'Table commonalities', 'Each table finds 3 things everyone has in common (not \u201cwe go to Vista\u201d) and 1 unique thing per person. One share-out per table.'], hunt(10), syl(15, true), pre(20), trk(10), refl(10)];
  }
  /* ACT strategies: a plan piece that starts with "ACT:" goes in the bell work slot */
  var ACTS = [
    [/learn rank it/i, 10, 'Model Rank It with one ACT question. Students rank the choices alone: 1 correct, 2 small slip (sign, arithmetic), 3 wrong process, 4 doesn\u2019t make sense. Compare with a partner, then explain one wrong answer: \u201cSomeone would pick ___ if they ___.\u201d'],
    [/rank it/i, 10, 'One ACT question. Students rank the choices alone (1 correct, 2 small slip, 3 wrong process, 4 doesn\u2019t make sense), compare with a partner, then explain one wrong answer: \u201cSomeone would pick ___ if they ___.\u201d'],
    [/plug in/i, 10, 'Model working backward: put each answer choice into the problem, starting with a middle number. Students try one ACT question this way.'],
    [/trap/i, 10, 'Look at one ACT question and find the choice that comes from stopping early or skipping the check. Students check their answer in the original problem before picking.'],
    [/sketch/i, 10, 'Students make a quick sketch or decide on the sign and size of the answer, cross off choices that can\u2019t work, then solve.'],
    [/own number/i, 10, 'Model choosing a small number for x (not 0 or 1), finding the value of the original, then testing each choice. If two choices match, try another number.'],
    [/timed set/i, 15, '9 ACT questions in 10 minutes, the same pace as the real test. Do the quick ones first, mark and skip long ones, come back, and answer every question (no penalty for guessing). Then go over the 1 or 2 most missed.'],
    [/refresher/i, 5, 'Students name the strategies: plug in choices, sketch and cross off, pick a number, skip and return, never leave a blank.']
  ];
  function isAct(x) { return /^\s*ACT:/i.test(x); }
  function actOf(p) { return String(p || '').split(' \u00b7 ').filter(isAct)[0] || ''; }
  function agendaFor(r, sc, k) {
    var act = actOf(r.plan); if (!act) return agendaBase(r, sc, k);
    var q = {}; Object.keys(r).forEach(function (x) { q[x] = r[x]; });
    q.plan = String(r.plan).split(' \u00b7 ').filter(function (x) { return !isAct(x); }).join(' \u00b7 ');
    var ag = agendaBase(q, sc, k), nm = act.replace(/^\s*ACT:\s*/i, ''), hit = ACTS.filter(function (a) { return a[0].test(nm); })[0] || [0, 10, ''];
    if (!ag[0] || ag[0][1] !== 'Bell work') return ag;
    var add = Math.max(0, hit[1] - ag[0][0]), j = 0, st = -1;
    ag.forEach(function (a, x) { if (a[1] === 'Stations') st = x; if (a[0] > ag[j][0]) j = x; });
    if (st >= 0 && add > 5) { ag[st][0] -= 4; ag[st][2] = ag[st][2].replace('18 minutes', '17 minutes'); ag[ag.length - 1][0] -= add - 4; }
    else if (st >= 0) ag[ag.length - 1][0] -= add;
    else ag[j][0] -= add;
    ag[0] = [ag[0][0] + add, 'Bell work: ACT strategy', nm + '. ' + hit[2] + (ag[0][2] ? ' ' + ag[0][2] : '')];
    return ag;
  }
  function agendaBase(r, sc, k) {
    var p = r.plan || '', pr = practicePart(p), head = p.split(' · ')[0], obj = r.obj;
    if (isIntro(p) && k && D.classes[k]) return introAgenda(r, k);
    var work = pr ? pr.replace(/^start /, 'Start ').replace(/^finish /, 'Finish ') : 'Skill Builder / Core';
    if (/^\s*quiz/i.test(p)) return [[10, 'Bell work', 'Quick warm-up on ' + obj + ' (one problem per level).'], [55, obj + ' quiz', 'Quiz on ' + obj + (sc ? ' (' + sc.name + ')' : '') + '. Extended-time students get the full period.'], [25, 'After the quiz', 'Revise work from earlier objectives, or preview the next notes. Retakes need Fix it on this quiz plus a retake ticket.']];
    if (/^stations/i.test(head)) {
      var fin = pr.replace(/^(Work time:\s*|Review for quiz · )/i, '').replace(/^finish /, '');
      return [[8, 'Bell work', 'Then go over the stations and send groups to their first one.'], [72, 'Stations', '4 stations, 18 minutes each: small group with the teacher (intervention pages); personalized worksheet; finish ' + fin + '; game or task cards.'], [10, 'Wrap-up', 'Students check off finished work.' + (/review for quiz/i.test(pr) ? ' Quiz is next class.' : '')]];
    }
    if (/^activity:/i.test(head)) return [[10, 'Bell work', ''], [55, head.replace(/^activity:\s*/i, ''), 'Class activity (recorded as Learn; record only unless set to count).'], [20, 'Practice', work], [5, 'Wrap-up', 'Quick reflection or exit check.']];
    if (/^work time/i.test(head)) return [[10, 'Bell work', ''], [15, 'Mini-lesson / reteach', 'Small group at the board on the last notes spread.'], [55, 'Work time', pr.replace(/^Work time:\s*/i, '') || head.replace(/^work time:\s*/i, '')], [10, 'Wrap-up', 'Check-in on progress. Students check off finished work.']];
    if (/^review for quiz|^review/i.test(head)) return [[10, 'Bell work', ''], [40, 'Review', 'Quiz-style practice at levels 1–4' + (sc ? ' for ' + obj + '.' : '.')], [35, 'Finish Learn work', work], [5, 'Wrap-up', 'Quiz is next class.']];
    if (/catch-up|retake/i.test(head)) return [[10, 'Bell work', ''], [75, 'Learning cycle catch-up', 'Missing Learn work, Revise (2 of 4: Summarize, Fix it, Teach it, One-pager), and retakes for students who are ready.'], [5, 'Wrap-up', '']];
    if (/^pp?\./.test(head)) return [[10, 'Bell work', ''], [25, 'Notes', head + (head.indexOf('(') < 0 && autoLinks(head)[0] ? ' (' + (autoLinks(head)[0].title || '').replace(/^Notebook: /, '') + ')' : '')], [45, 'Practice', work], [10, 'Wrap-up', 'Check for understanding; students check off notes and practice.']];
    return [[90, head || 'Plan', '']];
  }
  function dayType(p) {
    var h = String(p || '').split(' · ')[0];
    if (isIntro(h)) return 'intro';
    if (/^\s*quiz/i.test(h)) return 'quiz';
    if (/^(activity:|stations)/i.test(h)) return 'act';
    if (/^work time/i.test(h)) return 'work';
    if (/^review/i.test(h)) return 'review';
    if (/catch-up|retake/i.test(h)) return 'catch';
    if (/^pp?\./.test(h)) return 'notes';
    return 'other';
  }
  var ELD = {
    notes: { std: ['2', '9'], obj: 'Students will explain the steps for today\'s notes example to a partner using sequence words (first, next, then) and today\'s vocabulary.', frames: ['First, I ___. Next, I ___. Then, I ___.', '___ means ___.', 'I know my answer is right because ___.'], talk: 'Turn and talk: partners take turns explaining one example step by step.' },
    work: { std: ['6'], obj: 'Students will ask a partner or the teacher a question to clarify a step, using a question stem.', frames: ['How did you get ___?', 'I don\'t understand the step where ___.', 'Can you show me how you ___?'], talk: 'Partner check: compare one answer and ask a clarifying question.' },
    act: { std: ['6d'], obj: 'Students will discuss their reasoning with their group using academic vocabulary and agree/disagree stems.', frames: ['I agree with ___ because ___.', 'I solved it differently. I ___.', 'Our group thinks ___ because ___.'], talk: 'Cooperative groups: each member explains one answer.' },
    review: { std: ['9', '5'], obj: 'Students will explain how to solve a quiz-level problem out loud using transition words and domain-specific vocabulary.', frames: ['To solve ___, first ___ because ___.', 'The most important step is ___ because ___.', 'A mistake to watch for is ___.'], talk: 'Turn and talk before sharing with the class.' },
    quiz: { std: ['8'], obj: 'After the quiz, students will identify an error in a worked solution and explain the correct step in writing.', frames: ['The mistake was ___.', 'The correct step is ___ because ___.', 'Next time I will ___.'], talk: 'Fix it (error analysis) with a partner once quizzes are returned.' },
    catch: { std: ['8', '6'], obj: 'Students will explain a correction or teach a problem to a partner using a sentence frame (Fix it / Teach it).', frames: ['My mistake was ___. The correct step is ___ because ___.', 'To solve this, first ___.', 'What question do you have about ___?'], talk: 'Teach it: partners take turns explaining a problem.' },
    intro: { std: ['6', '9'], obj: 'Students will introduce themselves and explain their reasoning about a classmate\'s numbers using sentence frames.', frames: ['My number ___ stands for ___.', 'I think your ___ means ___ because ___.', 'I think ___ is the fake because ___.'], talk: 'Partners take turns guessing and explaining; tables agree on a guess before sharing.' },
    other: { std: ['6d'], obj: 'Students will share an idea with a partner using a sentence frame.', frames: ['I think ___ because ___.'], talk: 'Turn and talk.' }
  };
  function eldSection(r, sc) {
    var E = (RES.scales && RES.scales._elp) || null; if (!E) return '';
    var t = ELD[dayType(r.plan)] || ELD.other;
    var stds = t.std.map(function (k) { var st = E.standards[k]; if (!st) return ''; var codes = Object.keys(st.pi);
      return '<div class="elps"><b>' + esc(st.title) + '</b><table class="eld3"><tr>' + codes.map(function (c) { return '<td><b>' + esc(c) + '</b> ' + esc(st.pi[c]) + '</td>'; }).join('') + '</tr></table></div>'; }).join('');
    var inb = sc && sc.inb ? sc.inb : [], seen = {}; inb.forEach(function (v) { seen[v.en.toLowerCase()] = 1; });
    var more = sc && sc.vocab ? sc.vocab.filter(function (v) { return !seen[v.en.toLowerCase()]; }) : [];
    var vf = function (v) { return esc(v.en) + ' <i>(' + esc(v.es) + ')</i>'; }, iv = inbVocab(r.obj);
    var voc = inb.length || more.length ? '<div class="voc"><b>Key vocabulary</b> ' + (inb.length ? inb.map(vf).join(' · ') + (iv ? ' <span style="color:#666">(vocab pages ' + esc(iv.label) + ')</span>' : '') : '') + (more.length ? (inb.length ? '<br><b>Also use</b> ' : '') + more.map(vf).join(' · ') : '') + '</div>' : '';
    return '<h2>English language development</h2>' + stds +
      '<p><b>Language objective:</b> ' + esc(t.obj) + '</p>' +
      '<p><b>Sentence frames:</b> ' + t.frames.map(esc).join(' &nbsp;|&nbsp; ') + '</p>' +
      '<p><b>Discourse:</b> ' + esc(t.talk) + '</p>' + voc +
      '<table class="eld3 sup"><tr><td><b>Pre-Emergent/Emergent</b><br>' + esc(E.supports['PE/E']) + '</td><td><b>Basic</b><br>' + esc(E.supports.Basic) + '</td><td><b>Intermediate</b><br>' + esc(E.supports.Intermediate) + '</td></tr></table>';
  }
  var EQ = {
    '1.1': 'How can I undo operations, step by step, to find the value that makes an equation true?',
    '1.2': 'How is solving an inequality like solving an equation, and when does the answer change direction?',
    '1.3': 'Why can an absolute value equation have two solutions, one solution, or none?',
    '1.4': 'How do I undo a square root, and how do I know if an answer really works?',
    '1.5': 'How can I clear the fractions from an equation, and which answers have to be thrown out?',
    '2.1': 'How do the slope and y-intercept tell me what a line looks like?',
    '2.2': 'What information do I need to write the equation of a line?',
    '2.3': 'What does the solution to a system mean, and how do I choose the best method to find it?',
    '2.4': 'How does a graph show every solution to an inequality?',
    '3.1': 'How can I break a polynomial into simpler factors, and how do I choose the right method?',
    '3.2': 'How does factoring or taking a square root help me solve a quadratic equation?',
    '3.3': 'How can I solve any quadratic, even one that will not factor?',
    '3.4': 'What do the parts of a quadratic equation tell me about its graph?',
    '4.1': 'How can I tell if a relation is a function, and what inputs and outputs does it allow?',
    '4.2': 'What does f(x) mean, and how do I find a function value from an equation, a table, or a graph?',
    '4.3': 'How can a table of values help me graph a function?',
    '4.4': 'How do changes to a function\'s equation move or reshape its graph?'
  };
  function canvasBox(r, sc) {
    if (!r.obj) return '';
    var t = ELD[dayType(r.plan)] || ELD.other, E = (RES.scales && RES.scales._elp) || null;
    var u = unitOf(r.obj), acc = UNITA[u] || '#2f5d9e', lt = UNITL[u] || '#eef1f6';
    var elpT = E ? t.std.map(function (k) { return E.standards[k] ? E.standards[k].title.replace(/\.\s*$/, '') : ''; }).filter(Boolean).join('; ') : '';
    var h = '<div style="border-left: 10px solid ' + acc + '; background: ' + lt + '; padding: 14px 20px; border-radius: 10px; margin: 0 0 16px 0; font-family: Lato, Helvetica, Arial, sans-serif; color: #263238; line-height: 1.5;">' +
      '<h3 style="margin: 0 0 8px 0; color: #30213f;">Today: ' + esc(fmt(r.d)) + ' &middot; ' + esc(r.obj) + (sc ? ' ' + esc(sc.name) : '') + '</h3>' +
      '<p style="margin: 0 0 6px 0;"><strong>Essential question:</strong> ' + esc(EQ[r.obj] || '') + '</p>' +
      (sc ? '<p style="margin: 0 0 6px 0;"><strong>SLO ' + esc(r.obj) + ':</strong> ' + esc(sc.ican) + '</p>' : '') +
      '<p style="margin: 0;"><strong>Language goal:</strong> ' + esc(t.obj) + (elpT ? ' <span style="color: #625a6c;">(ELP: ' + esc(elpT) + ')</span>' : '') + '</p></div>';
    return '<div class="cv noprint"><div class="cvh"><b>For Canvas</b><button type="button" class="cpy">Copy for Canvas</button><span class="cpm"></span></div><div class="cvb">' + h + '</div>' +
      '<details><summary>HTML (for the &lt;/&gt; editor)</summary><textarea readonly>' + esc(h) + '</textarea></details></div>';
  }
  function planSection(k, i) {
    var c = D.classes[k], r = c.rows[i], sc = RES.scales[r.obj], u = unitOf(r.obj), acc = UNITA[u] || '#2f5d9e', lt = UNITL[u] || '#eef1f6';
    var sm = summary(k).find(function (x) { return x.obj === r.obj; }) || {};
    var dayN = 0; c.rows.slice(0, i + 1).forEach(function (x) { if (!x.off && x.obj === r.obj) dayN++; });
    var links = autoLinks(r.plan).concat(cleanLinks(r.links)).concat(r.obj ? objLinks(r.obj) : []);
    var wed = P(r.d).getDay() === 3;
    var ag = withVocab(agendaFor(r, sc, k), vocabDays(k)[i] || null);
    var intro = isIntro(r.plan), mon = P(r.d).getDay() === 1, fo = intro ? firstObj(k) : '';
    var introX = !intro ? '' : '<h2>Prep</h2><ul class="links"><li>Number seats 1\u201330 and shuffle the seat cards</li><li>Print: seat cards, By the numbers cards (English/Spanish, double-sided), ' + (mon && k === 'sfs' ? '' : 'scavenger cards (1 per pair), ') + 'the ' + esc(fo) + ' pre-assessment</li><li>Fill in your 5 numbers (1 fake) on the printables page projector slide</li><li>Pick the notebook storage spot; set today\'s agenda in Classroom Screen</li><li>Import the roster into the tracker and test a student sign-in</li></ul>' +
      (mon ? '<h2>Moved to next class</h2><p>' + (k === 'sfs' ? 'Room and link hunt, AI policy, and the ' + esc(fo) + ' pre-assessment (or use the Factoring Check-In).' : 'Table commonalities, retakes and the AI policy.') + '</p>' : '');
    return '<section class="lp" style="--acc:' + acc + ';--lt:' + lt + '">' +
      '<header><div><div class="unit">' + esc(r.obj ? (RES.units[u] || 'Unit ' + u) : 'Algebra 3/4') + '</div><h1>' + esc(r.obj ? r.obj + ' ' + (sc ? sc.name : '') : (r.plan || 'Lesson plan')) + '</h1></div>' +
      '<div class="meta"><b>' + esc(fmt(r.d)) + '</b><br>' + esc(c.label) + (r.obj && sm.days ? '<br>Day ' + dayN + ' of ' + sm.days : '') + (wed ? '<br>Flex day schedule' : '') + '</div></header>' +
      canvasBox(r, sc) +
      (sc ? '<div class="slo"><div><b>SLO ' + esc(r.obj) + '</b> · ' + esc(sc.std) + '</div><div class="ican">' + esc(sc.ican) + '</div>' + (EQ[r.obj] ? '<div class="eq"><b>Essential question:</b> ' + esc(EQ[r.obj]) + '</div>' : '') + '<table class="lv"><tr>' + sc.levels.map(function (l, j) { return '<td><b>' + (j + 1) + '</b> ' + esc(l) + '</td>'; }).join('') + '</tr></table></div>' : '') +
      '<h2>Today</h2><p class="today">' + esc(r.plan || '') + '</p>' +
      '<table class="ag"><thead><tr><th>Time</th><th>What</th><th>Details</th></tr></thead><tbody>' + ag.map(function (a) { return '<tr><td>' + a[0] + ' min</td><td><b>' + esc(a[1]) + '</b></td><td>' + esc(a[2]) + '</td></tr>'; }).join('') + '</tbody></table>' + introX +
      eldSection(r, sc) +
      (links.length ? '<h2>Links</h2><ul class="links">' + links.map(function (l) { var u2 = /^https?:/.test(l.u) ? l.u : location.origin + l.u; return '<li><b>' + esc(l.title ? l.title.replace(/^Notebook: /, 'Notebook pp. ' + l.t.replace(/^pp\. /, '') + ': ').replace(/^Lesson video: /, 'Lesson video: ') : l.t) + '</b><br><span>' + esc(u2) + '</span></li>'; }).join('') + '</ul>' : '') +
      (r.obj && sm.quiz ? '<h2>Learning cycle</h2><p>Quiz <b>' + esc(fmt(sm.quiz)) + '</b> · retakes close <b>' + esc(fmt(sm.close)) + '</b> · extended time <b>' + esc(fmt(sm.ext)) + '</b>. Learn: notes + Skill Builder + Core. Revise: 2 of 4 (Summarize, Fix it, Teach it, One-pager). One retake after Fix it on the quiz and a retake ticket.</p>' : '') +
      (r.grade ? '<p class="grade">' + esc(r.grade) + '</p>' : '') +
      '<h2>Notes</h2><div class="notes">' + esc(r.note || '') + '</div></section>';
  }
  function printPlans(list, title, html) {
    var w = window.open('', '_blank');
    if (!w) { alert('Your browser blocked the new tab. Allow pop-ups for this site and try again.'); return; }
    var cssP = 'body{font:13px/1.45 Lexend,system-ui,sans-serif;color:#1d2433;margin:0;background:#f3f5f9}' +
      '.bar{position:sticky;top:0;background:#fff;border-bottom:1px solid #d9dee8;padding:10px 16px;display:flex;gap:10px;align-items:center}.bar button{font:inherit;font-weight:600;border:1px solid #2f5d9e;background:#2f5d9e;color:#fff;border-radius:9px;padding:7px 14px;cursor:pointer}.bar span{color:#556073;font-size:12px}' +
      '.lp{background:#fff;max-width:7.5in;margin:16px auto;padding:.45in .5in;box-shadow:0 1px 4px rgba(0,0,0,.08);page-break-after:always;border-top:10px solid var(--acc)}' +
      '.lp header{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;border-bottom:2px solid var(--lt);padding-bottom:8px}.unit{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--acc)}' +
      'h1{font-family:"League Spartan",Lexend,sans-serif;font-size:26px;margin:2px 0 0;line-height:1.1}.meta{text-align:right;font-size:12px;color:#556073;white-space:nowrap}.meta b{color:#1d2433;font-size:14px}' +
      '.slo{background:var(--lt);border-radius:10px;padding:9px 12px;margin:12px 0}.ican{font-style:italic;margin:2px 0 6px}.lv{width:100%;border-collapse:collapse;font-size:11px}.lv td{vertical-align:top;padding:4px 6px;border-left:2px solid #fff;width:25%}.lv td b{color:var(--acc)}' +
      'h2{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--acc);margin:14px 0 4px}.today{font-size:15px;font-weight:600;margin:0}' +
      '.ag{width:100%;border-collapse:collapse;margin-top:8px}.ag th{text-align:left;font-size:11px;color:#556073;border-bottom:1.5px solid #d9dee8;padding:4px 6px}.ag td{border-bottom:1px solid #eef1f6;padding:6px;vertical-align:top}.ag td:first-child{white-space:nowrap;width:60px;color:#556073}.ag td:nth-child(2){width:170px}' +
      '.elps{margin:4px 0 6px}.eld3{width:100%;border-collapse:collapse;font-size:11px;margin-top:3px}.eld3 td{vertical-align:top;padding:4px 6px;background:var(--lt);border-left:2px solid #fff;width:33%}.eld3 td b{color:var(--acc)}.eld3.sup td{background:#f6f7fa}.voc{background:var(--lt);border-radius:8px;padding:6px 10px;margin:6px 0;font-size:12px}.voc i{color:#556073}' +
      '.links{margin:0;padding-left:18px}.links li{margin-bottom:4px}.links span{color:#556073;font-size:11px;word-break:break-all}.grade{color:#2f5d9e;font-weight:600}' +
      '.notes{min-height:1.2in;border:1px dashed #d9dee8;border-radius:8px;padding:8px;white-space:pre-wrap}[contenteditable]:focus{outline:2px solid #f2c94c}' +
      '.eq{margin:0 0 6px}.cv{border:1.5px dashed #b9c2d3;border-radius:10px;padding:10px 12px;margin:12px 0;background:#fbfcfe}.cvh{display:flex;gap:10px;align-items:center;margin-bottom:8px}.cvh b{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#556073}.cpy{font:inherit;font-weight:600;border:1px solid #2f5d9e;background:#2f5d9e;color:#fff;border-radius:8px;padding:5px 12px;cursor:pointer}.cpm{font-size:12px;color:#1d7a4a}.cv details{margin-top:6px;font-size:12px;color:#556073}.cv textarea{width:100%;height:90px;font:11px/1.35 Consolas,monospace;margin-top:4px}' +
      '.cov h2{margin-top:12px}.cov ul{margin:2px 0 0;padding-left:18px}.cov li{margin-bottom:3px}.pin{font:inherit;font-weight:600;font-size:15px;width:9em;border:0;border-bottom:1.5px solid #1d2433;padding:1px 4px;background:transparent}.sn{min-height:.55in;border:1px dashed #d9dee8;border-radius:8px;padding:6px 8px;white-space:pre-wrap;margin:3px 0 8px}.sn:empty::before{content:"Type notes here (allergies, IEP/504 supports, who to seat apart, who can help).";color:#8a93a3}.sn b{display:block}.snl{font-weight:600;font-size:12px;margin-top:6px}.who{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}.who div{background:var(--lt);border-radius:10px;padding:8px 12px}.who b{display:block;color:var(--acc);font-size:12px;letter-spacing:.06em;text-transform:uppercase}.who ul{margin:4px 0 0;padding-left:18px}.ag.sub td:nth-child(2){width:120px}.ag.sub td:nth-child(3),.ag.sub td:nth-child(4){width:38%}.blog{width:100%;border-collapse:collapse;margin-top:6px}.blog th{text-align:left;font-size:11px;color:#556073;border-bottom:1.5px solid #d9dee8;padding:4px 6px}.blog td{border-bottom:1px solid #c9d0dc;height:.32in}.how{min-height:1in;border:1px dashed #d9dee8;border-radius:8px;padding:8px;white-space:pre-wrap}' +
      '@page{size:letter;margin:.4in}@media print{body{background:#fff}.bar{display:none}.noprint{display:none!important}.lp{box-shadow:none;margin:0;padding:0;max-width:none;border-top-width:8px}}';
    w.document.open();
    w.document.write('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>' + esc(title) + '</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@700&family=Lexend:wght@400;600&display=swap"><style>' + cssP + '</style></head><body>' +
      '<div class="bar"><button onclick="window.print()">Print</button><span>Click any text to change it before printing. Changes here aren\'t saved.</span></div><div contenteditable="true">' +
      (html || list.map(function (x) { return planSection(x.k, x.i); }).join('')) + '</div>' +
      '<script>document.addEventListener("click",function(e){var b=e.target.closest(".cpy");if(!b)return;var box=b.closest(".cv"),el=box.querySelector(".cvb"),html=el.innerHTML,txt=el.innerText,m=box.querySelector(".cpm");' +
      'function ok(){m.textContent="Copied. Paste it into the Canvas editor.";setTimeout(function(){m.textContent=""},3000)}' +
      'try{if(window.ClipboardItem&&navigator.clipboard&&navigator.clipboard.write){navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([html],{type:"text/html"}),"text/plain":new Blob([txt],{type:"text/plain"})})]).then(ok,fb);return}}catch(_){}fb();' +
      'function fb(){var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand("copy");ok()}catch(_){m.textContent="Select the box and press Ctrl+C."}s.removeAllRanges()}});<\/script>' +
      '<script>(function(){var K="sub-notes-v1";document.addEventListener("input",function(){var ns=document.querySelectorAll(".sn");if(!ns.length)return;try{var o=JSON.parse(localStorage.getItem(K)||"{}");ns.forEach(function(n){o[n.dataset.k]=n.innerText.trim();});localStorage.setItem(K,JSON.stringify(o));var m=document.getElementById("snm");if(m)m.textContent="Student notes saved on this computer.";}catch(_){}});})();<\/script>' +
      '</body></html>');
    w.document.close();
  }
  /* ---------- sub plans ---------- */
  var SUBK = 'sub-notes-v1';
  function subNotes() { try { return JSON.parse(localStorage.getItem(SUBK) || '{}'); } catch (e) { return {}; } }
  function subRows(ag) {
    return ag.map(function (a) {
      var w = a[1], wl = w.toLowerCase(), d = a[2] || '', t, s;
      if (/^bell work/.test(wl)) { t = 'Students open bell work on their own device (msgoodwinmath.github.io/go/bellwork) and answer it.' + (/vocab/.test(wl) ? ' Write the vocabulary terms (in the Students column) on the whiteboard.' : ''); s = 'Open bell work on their device and answer it.' + (/vocab/.test(wl) ? ' ' + d.replace(/^.*?(?=Vocabulary pages:)/, '') : ''); if (/act strategy/.test(wl)) t += ' Skip the ACT strategy; students do the regular bell work question.'; }
      else if (/^vocabulary/.test(wl)) { t = 'Write the terms (in the Students column) on the whiteboard.'; s = d; }
      else if (wl === 'notes') { t = 'Students watch the lesson video on their own device (Links below, also on Canvas) and copy the notes. Walk around and check notebooks.'; s = 'Watch the lesson video for ' + d + ' on their device, pausing to copy each example into their notebook.'; }
      else if (wl === 'stations') { t = 'Skip the teacher station and the rotation. Students work quietly instead. Hand out paper copies to anyone who wants one.'; s = (d.match(/finish ([^;]*)/) ? 'Finish ' + d.match(/finish ([^;]*)/)[1] + '. ' : '') + 'On MyOpenMath (Canvas) or the paper copy.'; }
      else if (/after the quiz/.test(wl)) { t = 'Students who finish work quietly. No retakes today.'; s = 'Revise work from earlier objectives, or preview the next notes.'; }
      else if (/quiz/.test(wl)) { t = 'Hand out the quizzes I left. Collect every one, and let extended-time students use the full period.'; s = d; }
      else if (/mini-lesson|reteach/.test(wl)) { t = 'Skip this. Students start work time instead.'; s = 'Start work time.'; }
      else if (/practice|finish learn|work time/.test(wl)) { t = 'Hand out paper copies to anyone who wants one. Walk around and keep students working.'; s = (d ? d + '. ' : '') + 'On MyOpenMath (Canvas) or the paper copy.'; }
      else if (/review/.test(wl)) { t = 'Walk around and keep students on task.'; s = d; }
      else if (/catch-up/.test(wl)) { t = 'Students work on anything missing. No retakes today.'; s = d.replace(/,? and retakes for students who are ready/, ''); }
      else if (/wrap|reflection/.test(wl)) { t = 'Remind students to check off finished work and do the end-of-class reflection.'; s = 'Check off finished work in the tracker and do the reflection.'; }
      else { t = 'Students open the activity from Canvas on their own devices. You don\'t need the teacher side. Walk around and keep groups working.'; s = d || w; }
      return [a[0], w, t, s];
    });
  }
  function subSection(k, i) {
    var c = D.classes[k], r = c.rows[i], sc = RES.scales[r.obj], u = unitOf(r.obj), acc = UNITA[u] || '#2f5d9e', lt = UNITL[u] || '#eef1f6';
    var links = autoLinks(r.plan).concat(cleanLinks(r.links)).concat(r.obj ? objLinks(r.obj) : []);
    var rows = subRows(withVocab(agendaFor(r, sc, k), vocabDays(k)[i] || null)), sfs = k === 'sfs';
    return '<section class="lp" style="--acc:' + acc + ';--lt:' + lt + '">' +
      '<header><div><div class="unit">Sub plan · ' + esc(c.label) + '</div><h1>' + esc(r.obj ? r.obj + ' ' + (sc ? sc.name : '') : (r.plan || 'Class')) + '</h1></div>' +
      '<div class="meta"><b>' + esc(fmt(r.d)) + '</b><br>' + esc(c.label) + (P(r.d).getDay() === 3 ? '<br>Flex day schedule' : '') + '</div></header>' +
      '<h2>Today</h2><p class="today">' + esc(r.plan || '') + '</p>' +
      '<div class="who"><div><b>You (the sub)</b><ul><li>No projector or sign-in needed. Students do everything on their own devices.</li><li>Hand out paper copies, walk around, and keep students working.</li><li>The teacher side of the tracker and activities needs my account, so you can skip it.</li></ul></div>' +
      '<div><b>Students</b><ul><li>Use their own device, signed in with their school Google account (Canvas, bell work, videos, tracker, activities).</li><li>Check off their own work in the tracker.</li><li>Nothing for you to grade.</li></ul></div></div>' +
      '<table class="ag sub"><thead><tr><th>Time</th><th>What</th><th>You</th><th>Students</th></tr></thead><tbody>' + rows.map(function (a) { return '<tr><td>' + a[0] + ' min</td><td><b>' + esc(a[1]) + '</b></td><td>' + esc(a[2]) + '</td><td>' + esc(a[3]) + '</td></tr>'; }).join('') + '</tbody></table>' +
      (links.length ? '<h2>Links</h2><ul class="links">' + links.map(function (l) { var u2 = /^https?:/.test(l.u) ? l.u : location.origin + l.u; return '<li><b>' + esc(l.title ? l.title.replace(/^Notebook: /, 'Notebook pp. ' + l.t.replace(/^pp\. /, '') + ': ') : l.t) + '</b><br><span>' + esc(u2) + '</span></li>'; }).join('') + '</ul>' : '') +
      (sfs ? '<h2>Behavior log</h2><p style="margin:0">Write down behaviors (good and bad) so points can be given fairly.</p><table class="blog"><thead><tr><th style="width:30%">Student</th><th>What happened</th><th style="width:15%">Time</th></tr></thead><tbody>' + '<tr><td></td><td></td><td></td></tr>'.repeat(7) + '</tbody></table>' : '') +
      '<h2>How it went</h2><div class="how"></div></section>';
  }
  function subCover(d, list) {
    var notes = subNotes(), has = function (k) { return list.some(function (x) { return x.k === k; }); }, vhs = has('t3') || has('t4');
    return '<section class="lp cov" style="--acc:#30213f;--lt:#efeaf6">' +
      '<header><div><div class="unit">Algebra 3/4 · Ms. Goodwin</div><h1>Sub plans</h1></div><div class="meta"><b>' + esc(fmt(d)) + '</b><br>' + list.map(function (x) { return esc(D.classes[x.k].label); }).join('<br>') + '</div></header>' +
      '<p style="margin:10px 0 0">Thank you for covering my classes. Each class has its own page after this one with what you do and what students do.</p>' +
      '<h2>All classes</h2><ul><li>Backpacks go on the wall hooks.</li></ul>' +
      (has('sfs') ? '<h2>Period 1 (SFS)</h2><ul><li><b>Phones:</b> no phones. If a phone comes out, send it to the office to be locked up.</li><li><b>Bathroom breaks:</b> 9:20 on Tuesday, Thursday and Friday. 9:10 on Monday and Flex Wednesday.</li><li><b>Behavior:</b> write behaviors on the behavior log (on the Period 1 page) so points can be given fairly.</li></ul>' : '') +
      (vhs ? '<h2>Periods 3 and 4 (VHS)</h2><ul><li><b>Phones:</b> one warning, then the phone gets locked up.</li><li><b>Bathroom:</b> students use e-hallpass. PIN: <span contenteditable="false"><input class="pin" aria-label="e-hallpass PIN" placeholder="type PIN"></span></li></ul>' : '') +
      '<h2>Important student notes</h2>' + list.map(function (x) { return '<div class="snl">' + esc(D.classes[x.k].label) + '</div><div class="sn" data-k="' + esc(x.k) + '">' + esc(notes[x.k] || '') + '</div>'; }).join('') +
      '<p class="noprint" id="snm" style="font-size:11px;color:#556073;margin:0">Student notes are saved on this computer only, not online. The PIN isn\'t saved.</p></section>';
  }
  function printSub(d) {
    var list = [];
    ['sfs', 't3', 't4'].forEach(function (k) { var c = D.classes[k]; if (!c) return; var i = (c.rows || []).findIndex(function (x) { return x.d === d && !x.off; }); if (i >= 0) list.push({ k: k, i: i }); });
    if (!list.length) { alert('No class meets on ' + fmt(d) + '.'); return; }
    printPlans(list, 'Sub plans · ' + fmt(d), subCover(d, list) + list.map(function (x) { return subSection(x.k, x.i); }).join(''));
  }
  function openLinks(title, list, done) {
    var dlg = $('#lkd'); if (!dlg) return;
    var rows = list.map(function (l) { return { t: l.t || '', u: l.u || '' }; });
    function draw() {
      dlg.innerHTML = '<h2>' + esc(title) + '</h2><p class="muted" style="font-size:13px">Name each link and paste its address (https://…). Leave the address blank to skip a row.</p>' +
        rows.map(function (l, i) { return '<div class="lkrow"><input data-li="' + i + '" data-lf="t" value="' + esc(l.t) + '" placeholder="Name" aria-label="Link name"><input data-li="' + i + '" data-lf="u" value="' + esc(l.u) + '" placeholder="https://" aria-label="Link address"><button class="mini" data-ldel="' + i + '" aria-label="Remove">×</button></div>'; }).join('') +
        '<div class="actions" style="margin-top:10px"><button class="btn small" data-ladd="1">+ Add link</button><span style="flex:1"></span><button class="btn small" data-lcancel="1">Cancel</button><button class="btn small primary" data-lsave="1">Save</button></div><div id="lkerr"></div>';
    }
    draw();
    dlg.oninput = function (e) { var x = e.target; if (x.dataset.li !== undefined) rows[+x.dataset.li][x.dataset.lf] = x.value; };
    dlg.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.ladd) { rows.push({ t: '', u: '' }); draw(); dlg.querySelectorAll('input[data-lf="t"]')[rows.length - 1].focus(); }
      else if (b.dataset.ldel) { rows.splice(+b.dataset.ldel, 1); draw(); }
      else if (b.dataset.lcancel) dlg.close();
      else if (b.dataset.lsave) {
        var bad = rows.filter(function (l) { return l.u.trim() && !/^https?:\/\//i.test(l.u.trim()); });
        if (bad.length) { dlg.querySelector('#lkerr').innerHTML = '<div class="msg err">Addresses need to start with https:// (check "' + esc(bad[0].t || bad[0].u) + '").</div>'; return; }
        dlg.close(); done(rows.filter(function (l) { return l.u.trim(); }));
      }
    };
    dlg.showModal();
    var f = dlg.querySelector('input[data-lf="u"]'); if (f) f.focus();
  }
  function csv(k) {
    var q = function (v) { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    var lines = [['Date', 'Objective', 'Plan', 'Grade dates', 'Notes', 'Links'].join(',')].concat(D.classes[k].rows.map(function (r) { return [r.d, r.obj, r.plan, r.grade, r.note, cleanLinks(r.links).map(function (l) { return l.t + ': ' + l.u; }).join(' | ')].map(q).join(','); }));
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv' }));
    a.download = 'Pacing ' + D.classes[k].short + '.csv'; document.body.appendChild(a); a.click(); a.remove();
  }
  var mainEl = view.closest('main'), oldMax = mainEl ? mainEl.style.maxWidth : '';
  view.innerHTML = '<p class="muted">Loading pacing…</p>';
  start();
  return { destroy: function () { if (listener) REF.off('value', listener); if (mainEl) mainEl.style.maxWidth = oldMax; } };
  };
})();
