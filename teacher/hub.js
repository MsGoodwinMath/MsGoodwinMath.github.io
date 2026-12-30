/* Teacher hub and Notebook hub. Sign-in, tabs, lesson and notebook page uploads. */
(function () {
  'use strict';
  /* Runs both hub pages. <body data-hub="plan"> is the Teacher hub (/teacher/);
     <body data-hub="notebook"> is the Notebook hub (/teacher/notebook/). */
  var HUB = document.body.dataset.hub === 'notebook'
    ? { key: 'nb-hub-tab', tabs: [['lessons', 'Lesson videos'], ['pages', 'Notebook pages']], other: '<a href="/teacher/">Teacher hub</a><a href="/">Notebook</a><a href="/lessons/">Lessons</a>' }
    : { key: 'hub-tab', tabs: [['pacing', 'Pacing'], ['interventions', 'Interventions'], ['contact', 'Family contact']], other: '<a href="/command/">Command center</a><a href="/teacher/notebook/">Notebook hub</a>' };
  function hasTab(t) { return HUB.tabs.some(function (x) { return x[0] === t; }); }
  var want = new URLSearchParams(location.search).get('tab');
  if (want && !hasTab(want)) {   // old links: each tab now lives on one of the two hubs
    if (want === 'lessons' || want === 'pages') { location.replace('/teacher/notebook/?tab=' + want); return; }
    if (/^(pacing|interventions|contact)$/.test(want)) { location.replace('/teacher/?tab=' + want); return; }
  }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var view = $('#view'), who = $('#who');
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mb(n) { return (n / 1048576).toFixed(1) + ' MB'; }
  function when(t) { return t ? new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : ''; }
  var ORIGIN = location.origin;
  var MAX = 9.5 * 1048576;   // one database value can be 10 MB

  if (!window.NB_FIREBASE_CONFIG || /PASTE/.test(NB_FIREBASE_CONFIG.apiKey || 'PASTE')) { view.innerHTML = '<p>Paste your Firebase keys into firebase-config.js first.</p>'; return; }
  firebase.initializeApp(NB_FIREBASE_CONFIG);
  var auth = firebase.auth(), db = firebase.database();
  var TEACHERS = (window.NB_TEACHER_EMAILS || []).map(function (e) { return String(e).toLowerCase(); });

  auth.onAuthStateChanged(function (u) {
    var email = u && u.email ? u.email.toLowerCase() : '';
    if (!email) return showSignIn();
    if (TEACHERS.indexOf(email) < 0) {
      who.innerHTML = '';
      view.innerHTML = '<div class="card"><p>Signed in as ' + esc(email) + ', which isn\'t the teacher account.</p><button class="btn" id="out">Sign out</button></div>';
      $('#out').onclick = function () { auth.signOut(); };
      return;
    }
    who.innerHTML = '<span>Signed in as <b>' + esc(email) + '</b></span>' + HUB.other + '<button class="btn small" id="out">Sign out</button>';
    $('#out').onclick = function () { auth.signOut(); };
    start();
  });

  function showSignIn() {
    who.innerHTML = '';
    view.innerHTML = '<form class="card signin" id="si" novalidate><h2>Teacher sign-in</h2>' +
      '<button type="button" class="btn gbtn" id="gg"><svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.2l7.8 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4 7.1-10 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.8l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.8 6.1C6.6 42.6 14.6 48 24 48z"/></svg>Sign in with Google</button>' +
      '<p class="or"><span>or use your notebook password</span></p>' +
      '<label class="f" for="em">Email</label><input id="em" type="email" autocomplete="username" required>' +
      '<label class="f" for="pw">Password</label><input id="pw" type="password" autocomplete="current-password" required>' +
      '<div class="actions"><button class="btn primary" type="submit" id="go">Sign in</button></div><div id="sierr"></div></form>';
    $('#gg').focus();
    $('#gg').onclick = function () {
      var provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ hd: 'yumaunion.org', prompt: 'select_account' });
      $('#sierr').innerHTML = '';
      auth.signInWithPopup(provider).catch(function (x) {
        var code = (x && x.code) || '';
        if (/popup-blocked|operation-not-supported|web-storage-unsupported/.test(code)) return auth.signInWithRedirect(provider);
        if (/popup-closed|cancelled-popup/.test(code)) return;
        $('#sierr').innerHTML = '<div class="msg err">' + (/operation-not-allowed/.test(code) ? 'Google sign-in isn\'t turned on yet. In the Firebase console: Authentication, Sign-in method, Google.'
          : /unauthorized-domain/.test(code) ? 'This address isn\'t allowed for Google sign-in yet. In the Firebase console: Authentication, Settings, Authorized domains.'
          : 'Google sign-in didn\'t work (' + esc(code || x) + '). Use your password instead.') + '</div>';
      });
    };
    $('#si').onsubmit = function (e) {
      e.preventDefault();
      var go = $('#go'); go.disabled = true; go.textContent = 'Signing in…';
      auth.signInWithEmailAndPassword($('#em').value.trim(), $('#pw').value).catch(function (x) {
        go.disabled = false; go.textContent = 'Sign in';
        var code = (x && x.code) || '';
        $('#sierr').innerHTML = '<div class="msg err">' + (/network/.test(code) ? 'Couldn\'t reach the sign-in server. Check the connection and try again.'
          : /too-many/.test(code) ? 'Too many tries. Wait a few minutes, then try again.' : 'That email and password didn\'t match.') + '</div>';
      });
    };
  }

  /* ================= data ================= */
  var S = { tab: HUB.tabs[0][0], hostedLessons: [], dbLessons: {}, hostedCfg: null, dbSpreads: {} };
  try { var last = sessionStorage.getItem(HUB.key); if (hasTab(last)) S.tab = last; } catch (e) {}
  if (hasTab(want)) S.tab = want;

  function start() {
    if (hasTab('pacing')) return renderPlan();
    view.innerHTML = '<p class="muted">Loading…</p>';
    Promise.all([
      fetch('/lessons/lessons.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }),
      fetch('/notebook-config.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }),
    ]).then(function (r) {
      S.hostedLessons = r[0] || []; S.hostedCfg = r[1];
      db.ref('content/lessons').on('value', function (s) { S.dbLessons = s.val() || {}; render(); });
      db.ref('content/spreads').on('value', function (s) { S.dbSpreads = s.val() || {}; render(); });
    }).catch(function (e) { view.innerHTML = '<div class="msg err">Couldn\'t load the notebook settings: ' + esc(e.message || e) + '</div>'; });
  }

  /* ---------- lessons ---------- */
  function lessonKey(name) {
    return String(name).replace(/\.html?$/i, '').replace(/^copy of\s+/i, '').replace(/\s*\(\d+\)\s*$/, '').replace(/^\d+[\s._-]*/, '')
      .toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  function dec(t) { return t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'"); }
  function lessonInfo(text) {
    var head = text.slice(0, 8000), body = text.slice(0, 200000);
    var t = head.match(/<title>([^<]*)<\/title>/i), g = head.match(/<meta\s+name=["']lesson-group["']\s+content=["']([^"']+)["']/i);
    var pm = body.match(/Notes p\. ?(\d+)(?:\s*[–-]\s*(\d+))?/);
    var parts = [], re = /<section\b[^>]*>/g, m;
    while ((m = re.exec(body))) {
      var tag = m[0], at = function (k) { var x = tag.match(new RegExp('data-' + k + '="([^"]*)"')); return x ? dec(x[1]) : ''; };
      var v = at('view'); if (!v || v === 'tour' || v === 'key') continue;
      parts.push({ v: v, t: at('title'), p: at('pg') });
    }
    var title = t ? dec(t[1].trim()) : '';
    var guess = /factor/i.test(title) ? '3.1 Factoring' : /radical|square root/i.test(title) ? '1.4 Radical Equations' : '';
    return { title: title, group: (g && g[1].trim()) || guess || 'More lessons', pages: pm ? (pm[2] ? pm[1] + '–' + pm[2] : pm[1]) : '', parts: parts };
  }
  function allLessons() {
    var map = {};
    S.hostedLessons.forEach(function (l) { map[l.slug] = { slug: l.slug, title: l.title, group: l.group, pages: NBPages.range(l.pages), builtIn: true }; });
    Object.keys(S.dbLessons).forEach(function (slug) {
      var e = S.dbLessons[slug] || {}, cur = map[slug] || { slug: slug, builtIn: false };
      if (e.size) { cur.title = e.title || slug; cur.group = e.group; cur.pages = NBPages.pages(e); cur.uploaded = e.updated || 1; cur.size = e.size; }
      else if (cur.builtIn) {
        if (e.title) cur.title = e.title;
        if (e.group) cur.group = e.group;
        if (e.pages != null) cur.pages = NBPages.pages(e);
        if (e.override) cur.edited = true;
      }
      cur.spread = e.spread || '';
      cur.hidden = !!e.hidden;
      if (cur.title) map[slug] = cur;
    });
    var unit = function (g) { var n = parseFloat(g); return isNaN(n) ? -1 : n; };
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) {
      return unit(b.group) - unit(a.group) || String(a.group).localeCompare(b.group) || (parseInt(a.pages, 10) || 9999) - (parseInt(b.pages, 10) || 9999);
    });
  }

  /* ---------- notebook pages ---------- */
  var firstPage = function (id) { var n = parseInt(String(id), 10); return isNaN(n) ? 99999 : n; };
  function mergedCfg() {
    var c = JSON.parse(JSON.stringify(S.hostedCfg || {})), extra = S.dbSpreads;
    c.spreads = c.spreads || []; c.objectives = c.objectives || [];
    c.spreads.forEach(function (s) { s.builtIn = true; });
    Object.keys(extra).forEach(function (id) {
      var e = extra[id] || {};
      c.objectives.forEach(function (o) { if (e.hidden || (e.obj && o.id !== e.obj)) o.spreads = (o.spreads || []).filter(function (x) { return x !== id; }); });
      var cur = c.spreads.filter(function (s) { return s.id === id; })[0];
      if (!cur) { cur = { id: id, builtIn: false }; c.spreads.push(cur); }
      cur.hidden = !!e.hidden; cur.edited = true;
      if (e.label) cur.label = e.label;
      if (e.title) cur.title = e.title;
      if (Array.isArray(e.videos)) cur.videos = e.videos; else if (e.videos === 'none') cur.videos = [];
      if (e.src === 'db') { cur.uploaded = e.updated || 1; cur.file = e.file; cur.size = e.size; }
      cur.obj = e.obj || cur.obj;
      if (e.obj && !e.hidden) {
        var o = c.objectives.filter(function (x) { return x.id === e.obj; })[0];
        if (o) { o.spreads = o.spreads || []; if (o.spreads.indexOf(id) < 0) o.spreads.push(id); var key = function (id) { var sp = c.spreads.filter(function (x) { return x.id === id; })[0]; return sp && sp.sort != null ? +sp.sort : firstPage(id); }; o.spreads.sort(function (a, b) { return key(a) - key(b); }); }
      }
    });
    c.objectives.forEach(function (o) { (o.spreads || []).forEach(function (id) { c.spreads.forEach(function (s) { if (s.id === id && !s.obj) s.obj = o.id; }); }); });
    return NBPages.spreads(c);
  }
  function objLabel(o) { return /^\d/.test(o.id) ? 'SLO ' + o.id + ' – ' + o.name : o.name; }
  function sloOptions(c, sel) {
    var units = {}; (c.units || []).forEach(function (u) { units[u.id] = u.name || ('Unit ' + u.id); });
    var html = '', grp = null;
    c.objectives.forEach(function (o) {
      var g = o.unit ? (units[o.unit] || 'Unit ' + o.unit) : 'Other';
      if (g !== grp) { if (grp !== null) html += '</optgroup>'; grp = g; html += '<optgroup label="' + esc(g) + '">'; }
      html += '<option value="' + esc(o.id) + '"' + (o.id === sel ? ' selected' : '') + '>' + esc(objLabel(o)) + '</option>';
    });
    return html + (grp !== null ? '</optgroup>' : '');
  }
  function parseSpread(code) {
    code = String(code).replace(/^﻿/, '').replace(/<\/?script[^>]*>/gi, '');
    var got = null;
    try { new Function('NB', code)({ registerSpread: function (d) { got = d; } }); }
    catch (e) { return { error: 'This file has an error in it (' + e.message + '). Ask Claude for a fresh copy.' }; }
    if (!got || !got.id) return { error: 'This doesn\'t look like a notebook page file. Notebook page files are named like Spread_76_77.js.' };
    var nums = (got.pages || []).map(function (p) { return p.num; }).filter(function (n) { return /^\d+$/.test(String(n)); });
    return { id: String(got.id), code: code, pages: nums, label: String(got.id).replace(/-/g, '–'), title: spreadTitle(got, code) };
  }
  /* The title students see, pulled from the page file: its title: field, or the top comment ("Spread 62–63: Factor by Box Method. …"). */
  function spreadTitle(got, code) {
    var t = got && typeof got.title === 'string' ? got.title.trim() : '';
    if (!t) {
      var m = String(code).match(/\/\*\s*(?:Spread|Pages?)\s+[\d–\-]+\s*:\s*([^\n]*)/i);
      if (m) t = m[1].replace(/\*\/.*$/, '').split(/\.\s+(?=[A-Z(])|\.\s*$/)[0].trim();
    }
    t = t.replace(/\s+/g, ' ').replace(/[.\s]+$/, '');
    return /^(page|pages|plain pages|title)?$/i.test(t) ? '' : t;
  }
  function cleanVideoUrl(u) {
    var m = String(u).match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return m ? 'https://www.youtube.com/watch?v=' + m[1] : String(u);
  }
  function parseVideos(text) {
    var out = [], bad = [];
    String(text || '').split(/\n+/).forEach(function (line) {
      line = line.trim(); if (!line) return;
      var m = line.match(/https?:\/\/\S+/);
      if (!m) { bad.push(line); return; }
      out.push({ url: cleanVideoUrl(m[0]), label: line.replace(m[0], '').replace(/^[\s·:–-]+|[\s·:–-]+$/g, '') });
    });
    return { list: out, bad: bad };
  }
  function videosText(v) { return (v || []).map(function (x) { return x.url + (x.label ? ' ' + x.label : ''); }).join('\n'); }
  function safeKey(k) { return String(k).replace(/[.#$\[\]\/]/g, '_'); }

  /* ================= rendering ================= */
  function render() {
    if (!S.hostedCfg) return;
    var keep = document.activeElement && document.activeElement.id;
    var pending = $('#lessonForm') && $('#lessonForm').dataset.busy === '1' || $('#pageForm') && $('#pageForm').dataset.busy === '1';
    if (pending) return;   // don't wipe a form while it's uploading
    var draftL = S.draftLesson, draftP = S.draftPage;
    view.innerHTML = tabsHtml() + '<div id="panel" class="folder"></div>';
    bindTabs(render);
    if (S.tab === 'lessons') renderLessons(draftL); else renderPages(draftP);
    if (keep && document.getElementById(keep)) document.getElementById(keep).focus();
  }

  function tabsHtml() {
    return '<div class="tabs" role="tablist">' + HUB.tabs.map(function (t) {
      return '<button role="tab" data-tab="' + t[0] + '" aria-selected="' + (S.tab === t[0]) + '">' + t[1] + '</button>';
    }).join('') + '</div>';
  }
  function bindTabs(after) {
    view.querySelectorAll('.tabs [data-tab]').forEach(function (b) {
      b.onclick = function () { S.tab = b.dataset.tab; try { sessionStorage.setItem(HUB.key, S.tab); } catch (e) {} after(); };
    });
  }

  /* ---------- Teacher hub: each tab loads once and stays open behind the others,
     so a half-written family message is still there when you come back ---------- */
  var planOn = false, mounted = {};
  function renderPlan() {
    if (planOn) return;
    planOn = true;
    view.innerHTML = tabsHtml() + HUB.tabs.map(function (t) { return '<div class="folder" data-panel="' + t[0] + '" hidden></div>'; }).join('');
    bindTabs(showPlan); showPlan();
  }
  function showPlan() {
    view.querySelectorAll('#view > .tabs [data-tab]').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === S.tab); });
    view.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.dataset.panel !== S.tab; });
    var el = $('[data-panel="' + S.tab + '"]', view);
    if (!mounted[S.tab]) { mounted[S.tab] = true; ({ pacing: function () { window.PacingTab(el, db); }, interventions: function () { window.InterventionsTab(el); }, contact: function () { contactTab(el); } })[S.tab](); }
    else window.dispatchEvent(new Event('resize'));
  }

  /* Family contact is an Apps Script page. Its script has to allow embedding (see /teacher/contact.css);
     when it opens it posts "family-contact-ready". Student data stays inside that page. */
  function contactTab(el) {
    el.innerHTML = '<div class="bar"><span id="fcMsg" class="muted">Opening Family contact…</span><a class="btn small" href="/go/contact/" target="_blank" rel="noopener">Open in its own tab</a></div>' +
      '<iframe id="fcFrame" title="Family contact" allow="clipboard-write"></iframe>';
    var msg = $('#fcMsg', el);
    var slow = setTimeout(function () { msg.textContent = 'If nothing shows below, use the button. Your school Google account has to be signed in.'; }, 12000);
    window.addEventListener('message', function (e) {
      if (e.data !== 'family-contact-ready' || !/\.googleusercontent\.com$/.test(new URL(e.origin).hostname)) return;
      clearTimeout(slow); msg.textContent = '';
    });
    fetch('/go/links.json').then(function (r) { return r.json(); }).then(function (d) { $('#fcFrame', el).src = d.contact.url; })
      .catch(function () { clearTimeout(slow); msg.textContent = 'Couldn\'t find the Family contact link. Check it in Short links.'; });
  }

  function dropZone(id, accept, text) {
    return '<input type="file" id="' + id + 'File" accept="' + accept + '" hidden>' +
      '<div class="drop" id="' + id + 'Drop" tabindex="0" role="button">' + text + '</div>';
  }
  function wireDrop(id, onFile) {
    var input = $('#' + id + 'File'), zone = $('#' + id + 'Drop');
    zone.onclick = function () { input.click(); };
    zone.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); } };
    input.onchange = function () { if (input.files[0]) onFile(input.files[0]); input.value = ''; };
    zone.ondragover = function (e) { e.preventDefault(); zone.classList.add('over'); };
    zone.ondragleave = function () { zone.classList.remove('over'); };
    zone.ondrop = function (e) { e.preventDefault(); zone.classList.remove('over'); var f = e.dataTransfer.files[0]; if (f) onFile(f); };
  }
  function copy(text, btn) {
    var done = function () { var t = btn.textContent; btn.textContent = 'Copied!'; setTimeout(function () { btn.textContent = t; }, 1400); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () { prompt('Copy this link:', text); });
    else prompt('Copy this link:', text);
  }

  /* ---------- lessons tab ---------- */
  function renderLessons(draft) {
    var panel = $('#panel'), list = allLessons();
    var html = '<section class="card" id="lessonForm"><h2>Add or replace a lesson</h2>' +
      '<p class="muted">Pick the lesson\'s <b>.html</b> file. You can change its title, SLO and which notebook card it shows on before uploading. If a lesson already uses that link name, the new file replaces it and the link stays the same.</p>' +
      dropZone('les', '.html,.htm,text/html', '<b>Choose a lesson file</b> or drop it here') +
      '<p class="muted" style="margin-top:10px">To record your voice for a lesson, select <b>Record</b> next to it below, or <a href="/teacher/record.html">record a new lesson file</a>.</p>' +
      '<div id="lesPrev"></div></section>';
    html += '<section class="card"><h2>All lessons</h2><p class="note">“Uploaded” lessons came from this hub. “Built in” lessons came with the site.</p>';
    var grp = null;
    if (!list.length) html += '<p class="empty">No lessons yet.</p>';
    list.forEach(function (l, i) {
      if (l.group !== grp) { if (grp !== null) html += '</tbody></table>'; grp = l.group; html += '<h3>' + esc(grp) + '</h3><table><tbody>'; }
      var link = ORIGIN + '/lessons/?lesson=' + l.slug;
      html += '<tr class="' + (l.hidden ? 'hidden' : '') + '"><td class="pg">' + (l.pages ? 'p. ' + esc(l.pages) : '—') + '</td>' +
        '<td>' + esc(l.title) + '<br><span class="link">?lesson=' + esc(l.slug) + '</span></td>' +
        '<td class="hide-sm">' + (l.hidden ? '<span class="badge hid">Hidden</span> ' : '') +
          (l.uploaded ? '<span class="badge mine">Uploaded ' + esc(when(l.uploaded)) + '</span>' : l.edited ? '<span class="badge mine">Edited</span>' : '<span class="badge">Built in</span>') + '</td>' +
        '<td class="acts"><a class="btn small" href="' + esc(link) + '" target="_blank" rel="noopener">Open ↗</a>' +
          '<button class="btn small" data-copy="' + esc(link) + '">Copy link</button>' +
          '<a class="btn small" href="/teacher/record.html?lesson=' + encodeURIComponent(l.slug) + '">Record</a>' +
          '<button class="btn small" data-ledit="' + esc(l.slug) + '">Edit</button>' +
          '<button class="btn small" data-replace="' + esc(l.slug) + '">Replace</button>' +
          '<button class="btn small" data-hide="' + esc(l.slug) + '">' + (l.hidden ? 'Show' : 'Hide') + '</button>' +
          (l.uploaded ? '<button class="btn small danger" data-del="' + esc(l.slug) + '">' + (l.builtIn ? 'Undo upload' : 'Delete') + '</button>'
            : l.edited ? '<button class="btn small danger" data-del="' + esc(l.slug) + '">Undo changes</button>' : '') +
        '</td></tr>';
    });
    if (grp !== null) html += '</tbody></table>';
    html += '</section>';
    panel.innerHTML = html;

    wireDrop('les', function (f) { pickLesson(f, null); });
    panel.querySelectorAll('[data-copy]').forEach(function (b) { b.onclick = function () { copy(b.dataset.copy, b); }; });
    panel.querySelectorAll('[data-replace]').forEach(function (b) {
      b.onclick = function () {
        var input = $('#lesFile'); input.onchange = function () { if (input.files[0]) pickLesson(input.files[0], b.dataset.replace); input.value = ''; };
        input.click();
      };
    });
    panel.querySelectorAll('[data-ledit]').forEach(function (b) {
      b.onclick = function () {
        var l = list.filter(function (x) { return x.slug === b.dataset.ledit; })[0];
        showLessonDraft({ edit: true, slug: l.slug, name: '', info: { title: l.title, group: l.group, pages: l.pages || '', spread: l.spread || '' }, uploaded: !!l.uploaded });
        $('#lesPrev').scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
    });
    panel.querySelectorAll('[data-hide]').forEach(function (b) {
      b.onclick = function () {
        var slug = b.dataset.hide, e = S.dbLessons[slug] || {};
        if (e.hidden) { if (e.size || e.override) db.ref('content/lessons/' + slug + '/hidden').remove(); else db.ref('content/lessons/' + slug).remove(); }
        else db.ref('content/lessons/' + slug + '/hidden').set(true);
      };
    });
    panel.querySelectorAll('[data-del]').forEach(function (b) {
      b.onclick = function () {
        var slug = b.dataset.del, l = list.filter(function (x) { return x.slug === slug; })[0];
        var ask = l.builtIn ? 'Undo your changes to "' + l.title + '"? Students will see the built-in version again.' : 'Delete "' + l.title + '"? Its link will stop working.';
        if (!confirm(ask)) return;
        b.disabled = true;
        var upd = {}; upd['lessons/' + slug] = null; upd['lessonFiles/' + slug] = null;
        db.ref('content').update(upd).catch(function (err) { alert('That didn\'t work: ' + err.message); b.disabled = false; });
      };
    });
    if (draft) showLessonDraft(draft); else if (S.flashL) $('#lesPrev').innerHTML = S.flashL;
  }

  function pickLesson(file, forceSlug) {
    S.flashL = '';
    var reader = new FileReader();
    reader.onload = function () {
      var text = String(reader.result || '');
      if (!/<html|<section|<body/i.test(text)) return showLessonDraft({ error: file.name + ' doesn\'t look like a lesson file. Lesson files end in .html.' });
      if (text.length > MAX) return showLessonDraft({ error: file.name + ' is ' + mb(text.length) + '. The limit is 9.5 MB. Ask Claude to shrink the audio in it.' });
      var info = lessonInfo(text);
      showLessonDraft({ name: file.name, text: text, info: info, slug: forceSlug || lessonKey(file.name) || 'lesson' });
    };
    reader.onerror = function () { showLessonDraft({ error: 'Couldn\'t read ' + file.name + '.' }); };
    reader.readAsText(file, 'utf-8');
  }

  /* SLO + notebook card choices for a lesson */
  function objIdOf(group) { var m = String(group || '').match(/^(\d+\.\d+)/); return m ? m[1] : ''; }
  function lessonFieldsHtml(info) {
    var c = mergedCfg(), oid = objIdOf(info.group);
    var cards = '<option value="">Automatic: match by notebook pages</option>';
    c.objectives.forEach(function (o) {
      var ids = o.spreads || []; if (!ids.length) return;
      cards += '<optgroup label="' + esc(objLabel(o)) + '">';
      ids.forEach(function (id) {
        var sp = c.spreads.filter(function (x) { return x.id === id; })[0] || { id: id, label: id };
        var lab = (/^\d/.test(sp.label || id) ? 'pp. ' : '') + (sp.label || id) + (sp.title ? ' · ' + sp.title : '');
        cards += '<option value="' + esc(id) + '"' + (info.spread === id ? ' selected' : '') + '>' + esc(lab) + '</option>';
      });
      cards += '</optgroup>';
    });
    return '<div class="row2"><div><label class="f" for="lfTitle">Title students see</label><input type="text" id="lfTitle" value="' + esc(info.title || '') + '"></div>' +
      '<div><label class="f" for="lfObj">SLO</label><select id="lfObj"><option value="">(none: put under “More lessons”)</option>' + sloOptions(c, oid) + '</select></div></div>' +
      '<div class="row2"><div><label class="f" for="lfCard">Show it on this notebook card</label><select id="lfCard">' + cards + '</select></div>' +
      '<div><label class="f" for="lfPages">Notebook pages <span class="muted" style="font-weight:400">(optional, like 74–75)</span></label><input type="text" id="lfPages" value="' + esc(info.pages || '') + '"></div></div>' +
      '<p class="note">The lesson’s <b>Video / Slides</b> button goes on the card you pick. “Automatic” uses the notebook pages.</p>';
  }
  function readLessonFields(orig) {
    var c = mergedCfg(), oid = $('#lfObj').value, o = c.objectives.filter(function (x) { return x.id === oid; })[0];
    var group = !oid ? 'More lessons' : (objIdOf(orig.group) === oid ? orig.group : oid + ' ' + (o ? o.name : ''));
    var spread = $('#lfCard').value;
    var pages = $('#lfPages').value.trim().replace(/\s*-\s*/, '–');
    if (!pages && spread && /^\d/.test(spread)) pages = NBPages.label(spread) || spread;
    if (spread && !oid) { c.objectives.forEach(function (x) { if ((x.spreads || []).indexOf(spread) >= 0 && !oid) { oid = x.id; group = x.id + ' ' + x.name; } }); }
    return { title: $('#lfTitle').value.trim(), group: group, pages: pages, spread: spread };
  }

  function showLessonDraft(d) {
    S.draftLesson = d;
    var box = $('#lesPrev'); if (!box) return;
    if (d.error) { box.innerHTML = '<div class="msg err">' + esc(d.error) + '</div>'; return; }
    var list = allLessons();
    var html = '<div class="preview">' + (d.edit ? '<h2 style="font-size:16px">Edit “' + esc(d.info.title) + '”</h2>'
        : '<dl class="facts"><dt>File</dt><dd>' + esc(d.name) + ' (' + mb(d.text.length) + ', ' + d.info.parts.length + ' parts)</dd></dl>') +
      lessonFieldsHtml(d.info) +
      (d.edit ? '<p class="note">Link: <span class="link">' + esc(ORIGIN + '/lessons/?lesson=' + d.slug) + '</span></p>'
        : '<label class="f" for="lesSlug">Link name</label><input type="text" id="lesSlug" value="' + esc(d.slug) + '" spellcheck="false">' +
          '<label class="f" for="lesNum">Page numbers in this file</label><select id="lesNum"><option value="2">New (2.1 starts on p. 42)</option><option value="1">Old (2.1 started on p. 40)</option></select>' +
          '<p class="note" id="lesLink"></p><div id="lesWhat"></div>') +
      '<div class="actions"><button class="btn primary" id="lesGo">' + (d.edit ? 'Save' : 'Upload lesson') + '</button><button class="btn" id="lesCancel">Cancel</button></div><div id="lesMsg"></div></div>';
    box.innerHTML = html;
    $('#lesCancel').onclick = function () { S.draftLesson = null; S.flashL = ''; box.innerHTML = ''; };
    var slugIn = $('#lesSlug');
    if (slugIn) {
      var upd = function () {
        var slug = slugIn.value.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+/, '');
        if (slug !== slugIn.value) slugIn.value = slug;
        d.slug = slug;
        $('#lesLink').innerHTML = 'Students will use <span class="link">' + esc(ORIGIN + '/lessons/?lesson=' + slug) + '</span>';
        var ex = list.filter(function (l) { return l.slug === slug; })[0];
        $('#lesWhat').innerHTML = ex ? '<div class="msg info">This <b>replaces</b> “' + esc(ex.title) + '”. The link stays the same.</div>'
          : '<div class="msg info">This is a <b>new lesson</b>.</div>';
        $('#lesGo').disabled = !slug;
      };
      slugIn.oninput = upd; upd();
      var orig = d.info.pages || '';   // keep the pages box in the new numbers
      $('#lesNum').onchange = function () { var box2 = $('#lfPages'); if (box2.value.trim() === orig || box2.value.trim() === NBPages.range(orig)) box2.value = this.value === '1' ? NBPages.range(orig) : orig; };
    }
    $('#lesGo').onclick = function () {
      var f = readLessonFields(d.info);
      if (!f.title) { $('#lesMsg').innerHTML = '<div class="msg err">Give the lesson a title.</div>'; $('#lfTitle').focus(); return; }
      var slug = d.slug.replace(/-+$/, ''); if (!slug) return;
      var nv = $('#lesNum') ? +$('#lesNum').value : 0;
      var form = $('#lessonForm'); form.dataset.busy = '1';
      var go = $('#lesGo'); go.disabled = true; go.textContent = d.edit ? 'Saving…' : 'Uploading ' + mb(d.text.length) + '…';
      var link = ORIGIN + '/lessons/?lesson=' + slug;
      var job;
      if (d.edit) {
        var upd2 = { title: f.title, group: f.group, pages: f.pages, pv: 2, spread: f.spread || null, updatedInfo: firebase.database.ServerValue.TIMESTAMP };
        if (!d.uploaded) upd2.override = true;
        job = db.ref('content/lessons/' + slug).update(upd2);
      } else {
        job = db.ref('content/lessonFiles/' + slug).set(d.text).then(function () {
          return db.ref('content/lessons/' + slug).set({ title: f.title, group: f.group, pages: f.pages, pv: 2, nv: nv, spread: f.spread || null, parts: d.info.parts,
            size: d.text.length, file: d.name, updated: firebase.database.ServerValue.TIMESTAMP });
        });
      }
      job.then(function () {
        form.dataset.busy = ''; S.draftLesson = null;
        S.flashL = '<div class="msg ok">' + (d.edit ? 'Saved' : 'Uploaded') + ' “' + esc(f.title) + '”. Students see it now at <a href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(link) + '</a>.</div>';
        render();
      }).catch(function (err) {
        form.dataset.busy = ''; go.disabled = false; go.textContent = d.edit ? 'Save' : 'Upload lesson';
        $('#lesMsg').innerHTML = '<div class="msg err">That didn\'t save: ' + esc(err.message || err) + '</div>';
      });
    };
  }

  /* ---------- notebook pages tab ---------- */
  function renderPages(draft) {
    var panel = $('#panel'), c = mergedCfg();
    var html = '<section class="card" id="pageForm"><h2>Add or replace notebook pages</h2>' +
      '<p class="muted">Pick a page file from Claude (named like <b>Spread_76_77.js</b>). If those pages are already in the notebook, the new file replaces them. Ink you already wrote on them stays.</p>' +
      dropZone('pg', '.js,.html,.htm,text/javascript,text/html', '<b>Choose a page file</b> or drop it here') +
      '<div id="pgPrev"></div></section>';
    var units = {}; (c.units || []).forEach(function (u) { units[u.id] = u; });
    html += '<section class="card"><h2>Pages by SLO</h2><p class="note">Change a title, add video links, or move pages to another SLO with <b>Edit</b>. <b>Hide</b> takes pages out of the student list without deleting any ink.</p>';
    var spreadById = {}; c.spreads.forEach(function (s) { spreadById[s.id] = s; });
    var grp = null;
    c.objectives.forEach(function (o) {
      var u = o.unit ? units[o.unit] : null, g = u ? (u.name || 'Unit ' + u.id) : 'Other';
      if (g !== grp) { grp = g; html += '<h3>' + esc(g) + '</h3>'; }
      html += '<div class="slo"><h4>' + esc(objLabel(o)) + (o.teacherOnly ? ' <span class="badge">Teacher only</span>' : '') + '</h4>';
      var ids = o.spreads || [];
      if (!ids.length) html += '<p class="empty">No pages yet.</p>';
      else {
        html += '<table><tbody>';
        ids.forEach(function (id) { html += pageRow(spreadById[id] || { id: id, title: '' }, o); });
        html += '</tbody></table>';
      }
      html += '</div>';
    });
    var hidden = c.spreads.filter(function (s) { return s.hidden; });
    if (hidden.length) {
      html += '<h3>Hidden pages</h3><table><tbody>';
      hidden.forEach(function (s) { html += pageRow(s, null); });
      html += '</tbody></table>';
    }
    html += '</section>';
    panel.innerHTML = html;

    wireDrop('pg', function (f) { pickPage(f); });
    panel.querySelectorAll('[data-pedit]').forEach(function (b) { b.onclick = function () { editPage(b.dataset.pedit, c); }; });
    panel.querySelectorAll('[data-preplace]').forEach(function (b) {
      b.onclick = function () { var input = $('#pgFile'); input.onchange = function () { if (input.files[0]) pickPage(input.files[0], b.dataset.preplace); input.value = ''; }; input.click(); };
    });
    panel.querySelectorAll('[data-phide]').forEach(function (b) {
      b.onclick = function () {
        var id = b.dataset.phide, e = S.dbSpreads[id] || {}, s = spreadById[id] || {};
        if (e.hidden) {
          if (e.src === 'db' || e.title) db.ref('content/spreads/' + safeKey(id) + '/hidden').remove();
          else db.ref('content/spreads/' + safeKey(id)).remove();
        } else db.ref('content/spreads/' + safeKey(id)).update({ hidden: true, obj: s.obj || e.obj || null });
      };
    });
    panel.querySelectorAll('[data-pundo]').forEach(function (b) {
      b.onclick = function () {
        var id = b.dataset.pundo, s = spreadById[id] || {};
        var msg = s.builtIn ? 'Undo your changes to pages ' + (s.label || id) + '? The built-in version, title and SLO come back. Ink stays.'
          : 'Remove pages ' + (s.label || id) + ' from the notebook? Ink on them is kept in case you add them again.';
        if (!confirm(msg)) return;
        var upd = {}; upd['spreads/' + safeKey(id)] = null;
        if (s.uploaded && s.file) upd['files/' + safeKey(s.file)] = null;
        db.ref('content').update(upd).catch(function (err) { alert('That didn\'t work: ' + err.message); });
      };
    });
    if (draft) showPageDraft(draft); else if (S.flashP) $('#pgPrev').innerHTML = S.flashP;
  }

  function pageRow(s, o) {
    var open = o ? ORIGIN + '/?obj=' + encodeURIComponent(o.id) + '&spread=' + encodeURIComponent(s.id) : '';
    return '<tr class="' + (s.hidden ? 'hidden' : '') + '"><td class="pg">' + (/^\d/.test(s.label || s.id) ? 'pp. ' : '') + esc(s.label || s.id) + '</td><td>' + esc(s.title || '') + ((s.videos || []).length ? ' <span class="badge">▶ ' + s.videos.length + (s.videos.length === 1 ? ' video' : ' videos') + '</span>' : '') + '</td>' +
      '<td class="hide-sm">' + (s.uploaded ? '<span class="badge mine">Uploaded ' + esc(when(s.uploaded)) + '</span>' : s.edited && !s.hidden ? '<span class="badge mine">Edited</span>' : s.hidden ? '<span class="badge hid">Hidden</span>' : '<span class="badge">Built in</span>') + '</td>' +
      '<td class="acts">' + (open && !s.hidden ? '<a class="btn small" href="' + esc(open) + '" target="_blank" rel="noopener">Open ↗</a>' : '') +
      '<button class="btn small" data-pedit="' + esc(s.id) + '">Edit</button>' +
      '<button class="btn small" data-preplace="' + esc(s.id) + '">Replace</button>' +
      '<button class="btn small" data-phide="' + esc(s.id) + '">' + (s.hidden ? 'Show' : 'Hide') + '</button>' +
      (s.edited ? '<button class="btn small danger" data-pundo="' + esc(s.id) + '">' + (s.builtIn ? 'Undo changes' : 'Remove') + '</button>' : '') + '</td></tr>';
  }

  /* A page file numbered the new way (what Canva prints now): store it under the spread's permanent ID. See /pagenums.js. */
  function useNew(p) {
    var id = NBPages.idFor(p.id);
    if (id === null) return { error: 'pages ' + p.label + ' are a unit divider. Dividers aren\'t kept in the online notebook.' };
    if (id === p.id) return Object.assign({}, p, { numbering: 2, label: NBPages.label(id) || p.label });
    var q = p.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var code = p.code.replace(new RegExp('(\\bid\\s*:\\s*[\'"])' + q + '([\'"])'), function (m, a, b) { return a + id + b; });
    var n = parseSpread(code);
    if (n.error || n.id !== id) return { error: 'the page numbers couldn\'t be read. Ask Claude for a fresh copy.' };
    return Object.assign(n, { numbering: 2, label: NBPages.label(id) || n.label, title: n.title || p.title });
  }

  function pickPage(file, expectId) {
    S.flashP = '';
    var reader = new FileReader();
    reader.onload = function () {
      var p = parseSpread(reader.result);
      if (p.error) return showPageDraft({ error: file.name + ': ' + p.error });
      if (expectId && p.id !== expectId && NBPages.idFor(p.id) === expectId) p = useNew(p);
      else if (expectId) p.numbering = 1;
      if (p.error) return showPageDraft({ error: file.name + ': ' + p.error });
      if (expectId && p.id !== expectId) return showPageDraft({ error: file.name + ' is pages ' + p.label + ', not ' + (NBPages.label(expectId) || expectId) + '. Pick the file for ' + (NBPages.label(expectId) || expectId) + ', or add this one as its own pages.' });
      if (p.code.length > MAX) return showPageDraft({ error: file.name + ' is too large (' + mb(p.code.length) + ').' });
      if (!p.numbering) { var raw = p; p = useNew(p); if (p.error) return showPageDraft({ error: file.name + ': ' + p.error }); p.raw = raw; }
      p.name = file.name;
      showPageDraft(p);
    };
    reader.readAsText(file, 'utf-8');
  }

  function showPageDraft(d) {
    S.draftPage = d;
    var box = $('#pgPrev'); if (!box) return;
    if (d.error) { box.innerHTML = '<div class="msg err">' + esc(d.error) + '</div>'; return; }
    var c = mergedCfg(), ex = c.spreads.filter(function (s) { return s.id === d.id; })[0];
    var guessObj = ex && ex.obj;
    if (!guessObj) {  // the SLO of the nearest earlier pages
      var best = null;
      c.objectives.forEach(function (o) { (o.spreads || []).forEach(function (id) { if (firstPage(id) < firstPage(d.id) && (!best || firstPage(id) > firstPage(best.id))) best = { id: id, obj: o.id }; }); });
      guessObj = best ? best.obj : '';
    }
    box.innerHTML = '<div class="preview"><dl class="facts"><dt>File</dt><dd>' + esc(d.name) + '</dd><dt>Pages</dt><dd><b>' + esc(NBPages.label(d.id) || d.label) + '</b></dd></dl>' +
      (d.raw ? '<label class="f" for="pgNum">Page numbers in this file</label><select id="pgNum"><option value="2">New (2.1 starts on p. 42)</option><option value="1">Old (2.1 started on p. 40)</option></select>' : '') +
      (ex ? '<div class="msg info">These pages are already in the notebook. This <b>replaces</b> them. Ink stays.</div>' : '<div class="msg info">These are <b>new pages</b>.</div>') +
      '<div class="row2"><div><label class="f" for="pgTitle">Title students see</label><input type="text" id="pgTitle" value="' + esc(d.title || (ex ? ex.title || '' : '')) + '" placeholder="e.g. Quadratic Formula">' +
        (d.title ? '<p class="muted" style="margin:4px 0 0;font-size:12px">Filled in from the file.' + (ex && ex.title && ex.title !== d.title ? ' It was “' + esc(ex.title) + '”.' : '') + ' You can change it.</p>' : '') + '</div>' +
      '<div><label class="f" for="pgObj">SLO</label><select id="pgObj">' + sloOptions(c, guessObj) + '</select></div></div>' +
      '<div class="actions"><button class="btn primary" id="pgGo">' + (ex ? 'Replace pages' : 'Add pages') + '</button><button class="btn" id="pgCancel">Cancel</button></div><div id="pgMsg"></div></div>';
    if (d.raw) {
      $('#pgNum').value = String(d.numbering);
      $('#pgNum').onchange = function () {
        var n = this.value === '1' ? Object.assign({}, d.raw, { numbering: 1 }) : useNew(d.raw);
        n.raw = d.raw; n.name = d.name; showPageDraft(n);
      };
    }
    $('#pgCancel').onclick = function () { S.draftPage = null; box.innerHTML = ''; };
    $('#pgGo').onclick = function () {
      var title = $('#pgTitle').value.trim(), obj = $('#pgObj').value;
      if (!title) { $('#pgMsg').innerHTML = '<div class="msg err">Give the pages a title.</div>'; $('#pgTitle').focus(); return; }
      var form = $('#pageForm'); form.dataset.busy = '1';
      var go = $('#pgGo'); go.disabled = true; go.textContent = 'Saving…';
      var file = (ex && ex.uploaded && ex.file) || ('Spread_' + d.id.replace(/[^A-Za-z0-9]+/g, '_'));
      var upd = {};
      upd['files/' + safeKey(file)] = d.code;
      upd['spreads/' + safeKey(d.id)] = { label: NBPages.label(d.id) || d.label, title: title, obj: obj, file: file, src: 'db', size: d.code.length, updated: firebase.database.ServerValue.TIMESTAMP };
      db.ref('content').update(upd).then(function () {
        form.dataset.busy = ''; S.draftPage = null;
        var link = ORIGIN + '/?obj=' + encodeURIComponent(obj) + '&spread=' + encodeURIComponent(d.id);
        S.flashP = '<div class="msg ok">Saved pages ' + esc(NBPages.label(d.id) || d.label) + '. Students see them now. Link: <a href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(link) + '</a></div>';
        render();
      }).catch(function (err) {
        form.dataset.busy = ''; go.disabled = false; go.textContent = ex ? 'Replace pages' : 'Add pages';
        $('#pgMsg').innerHTML = '<div class="msg err">That didn\'t save: ' + esc(err.message || err) + '</div>';
      });
    };
  }

  function editPage(id, c) {
    var s = c.spreads.filter(function (x) { return x.id === id; })[0] || { id: id };
    var box = $('#pgPrev');
    box.innerHTML = '<div class="preview"><h2 style="font-size:16px">Edit pages ' + esc(s.label || id) + '</h2>' +
      '<div class="row2"><div><label class="f" for="edTitle">Title students see</label><input type="text" id="edTitle" value="' + esc(s.title || '') + '"></div>' +
      '<div><label class="f" for="edObj">SLO</label><select id="edObj">' + sloOptions(c, s.obj) + '</select></div></div>' +
      '<label class="f" for="edVid">Video links <span class="muted" style="font-weight:400">(optional, one per line; text after a link becomes its button label, like “p. 20”)</span></label>' +
      '<textarea id="edVid" rows="3" spellcheck="false" placeholder="https://www.youtube.com/watch?v=… p. 20">' + esc(videosText(s.videos)) + '</textarea>' +
      '<div class="actions"><button class="btn primary" id="edGo">Save</button><button class="btn" id="edCancel">Cancel</button></div><div id="edMsg"></div></div>';
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    $('#edTitle').focus();
    $('#edCancel').onclick = function () { box.innerHTML = ''; };
    $('#edGo').onclick = function () {
      var title = $('#edTitle').value.trim(), obj = $('#edObj').value;
      if (!title) { $('#edMsg').innerHTML = '<div class="msg err">Give the pages a title.</div>'; return; }
      var vids = parseVideos($('#edVid').value);
      if (vids.bad.length) { $('#edMsg').innerHTML = '<div class="msg err">Each video line needs a link starting with https://. Check: ' + esc(vids.bad[0]) + '</div>'; return; }
      S.flashP = '<div class="msg ok">Saved pages ' + esc(s.label || id) + '.</div>';
      db.ref('content/spreads/' + safeKey(id)).update({ label: s.label || id.replace(/-/g, '–'), title: title, obj: obj, hidden: null, videos: vids.list.length ? vids.list : 'none' }).then(function () {
        render();
      }, function (err) { S.flashP = ''; if ($('#edMsg')) $('#edMsg').innerHTML = '<div class="msg err">That didn\'t save: ' + esc(err.message) + '</div>'; });
    };
  }
})();
