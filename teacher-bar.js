/* Teacher menu: a button in the bottom-left corner that opens a list of
   every teacher page. Only shows when you're signed in with a teacher
   email (NB_TEACHER_EMAILS in firebase-config.js). Students see nothing.

   To add a page, add a line to PAGES below.
   Short links you make at /go/admin/ show up in the menu on their own. */
(function () {
  'use strict';

  var PAGES = [
    { group: 'Teacher', label: 'Command center', href: '/command/',          note: 'Every shortcut in one place' },
    { group: 'Class', label: 'Notebook',        href: '/?nb',                 note: 'Interactive notebook' },
    { group: 'Class', label: 'Start page',      href: '/start/',              note: 'For students and families' },
    { group: 'Class', label: 'Lessons',         href: '/lessons/',            note: 'Lesson videos' },
    { group: 'Class', label: 'Student checklist', href: '/go/checklist/',     note: 'Learning Cycle tracker' },
    { group: 'Class', label: 'Syllabus',        href: '/syllabus/',           note: 'Course syllabus with live dates' },
    { group: 'Class', label: 'Learning outcomes', href: '/scales/',          note: 'Proficiency scales for every objective' },
    { group: 'Teacher', label: 'Teacher hub',   href: '/teacher/',            note: 'Pacing, interventions, family contact' },
    { group: 'Teacher', label: 'Notebook hub',  href: '/teacher/notebook/',   note: 'Add lessons and notebook pages' },
    { group: 'Teacher', label: 'Pacing',        href: '/teacher/?tab=pacing', note: 'Spring 2027 pacing guide' },
    { group: 'Teacher', label: 'Interventions', href: '/teacher/?tab=interventions', note: 'Small-group skill pages to print' },
    { group: 'Teacher', label: 'Family contact', href: '/teacher/?tab=contact', note: 'ParentSquare messages and log' },
    { group: 'Teacher', label: 'Record a lesson', href: '/teacher/record.html', note: 'Screen and voice recorder' },
    { group: 'Teacher', label: 'Short links',   href: '/go/admin/',           note: 'Make /go/ redirect links' },
    { group: 'Teacher', label: 'Teacher resources', href: '/resources/',      note: 'AI prompt builders and how-tos' }
    // { group: 'Teacher', label: 'Class board', href: 'https://script.google.com/...', note: 'Projector board' },
  ];

  if (window.__teacherBar) return;
  window.__teacherBar = true;

  function load(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = src; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }

  async function getAuth() {
    if (!window.firebase) await load('/vendor/firebase-app-compat.js');
    if (!window.NB_FIREBASE_CONFIG) await load('/firebase-config.js');
    if (!firebase.auth) await load('/vendor/firebase-auth-compat.js');
    if (!firebase.apps.length) firebase.initializeApp(window.NB_FIREBASE_CONFIG);
    return firebase.auth();
  }

  function start() {
    getAuth().then(function (auth) {
      var teachers = (window.NB_TEACHER_EMAILS || []).map(function (e) { return String(e).toLowerCase(); });
      auth.onAuthStateChanged(function (u) {
        var email = u && u.email ? u.email.toLowerCase() : '';
        if (email && teachers.indexOf(email) > -1) build();
        else remove();
      });
    }).catch(function () { /* no menu if Firebase can't load */ });
  }

  var root = null;

  function remove() { if (root) { root.remove(); root = null; } document.documentElement.classList.remove('tb-docked'); }

  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function here(href) {
    if (/^https?:/.test(href)) return false;
    var p = location.pathname.replace(/index\.html$/, '');
    return p === href.replace(/\?nb$/, '');
  }

  function build() {
    if (root) return;
    root = document.createElement('div');
    root.className = 'tb-root' + (/^\/lessons(\/|$)/.test(location.pathname) ? ' tb-side' : '');
    /* Teacher pages: the menu stays docked on the left (unless you unpin it). */
    var dockable = /^\/(teacher|go\/admin)(\/|$)/.test(location.pathname);
    var pinned = function () { try { return localStorage.getItem('tb-dock') !== '0'; } catch (e) { return true; } };
    var groups = {};
    PAGES.forEach(function (p) { (groups[p.group] = groups[p.group] || []).push(p); });

    var html = '<style>' +
      '.tb-root{font:15px/1.4 Quicksand,"Lexend",system-ui,sans-serif;color:#1d1730}' +
      '.tb-btn{position:fixed;left:14px;bottom:14px;z-index:2147483000;display:flex;align-items:center;gap:8px;border:1px solid #bfb2db;background:#fff;color:#1d1730;border-radius:999px;padding:8px 14px 8px 11px;font:600 14px Quicksand,"Lexend",system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px #1d173022;opacity:.6;transition:opacity .15s}' +
      '.tb-btn:hover,.tb-btn:focus-visible{opacity:1}' +
      /* Lesson player: its controls fill the bottom bar, so the button becomes a small tab on the left edge. */
      '.tb-side .tb-btn{left:0;bottom:auto;top:50%;transform:translateY(-50%);border-left:0;border-radius:0 12px 12px 0;padding:10px 7px 10px 5px}' +
      '.tb-side .tb-lab{display:none}' +
      '.tb-btn svg{width:18px;height:18px}' +
      '.tb-shade{position:fixed;inset:0;z-index:2147483001;background:#1d173055;opacity:0;pointer-events:none;transition:opacity .2s}' +
      '.tb-panel{position:fixed;top:0;left:0;bottom:0;z-index:2147483002;width:300px;max-width:88vw;background:#fbf9fe;border-right:1px solid #d5cbe7;box-shadow:8px 0 30px #1d173022;transform:translateX(-105%);transition:transform .22s ease;display:flex;flex-direction:column;color-scheme:light}' +
      '.tb-panel[hidden]{display:none}.tb-open .tb-panel{transform:none}.tb-open .tb-shade{opacity:1;pointer-events:auto}' +
      '.tb-head{display:flex;align-items:center;justify-content:space-between;padding:18px 18px 8px}' +
      '.tb-head b{font:700 22px "League Spartan",Quicksand,sans-serif}' +
      '.tb-x{border:0;background:none;font-size:24px;line-height:1;cursor:pointer;color:#4b4364;padding:4px 8px;border-radius:8px}' +
      '.tb-body{overflow:auto;padding:0 10px 18px;flex:1}' +
      '.tb-g{font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#4b4364;margin:16px 10px 6px}' +
      '.tb-a{display:block;text-decoration:none;color:#1d1730;padding:9px 12px;border-radius:10px;margin:2px 0}' +
      '.tb-a:hover{background:#e6defa}' +
      '.tb-a.tb-here{background:#2d2142;color:#fff}.tb-a.tb-here small{color:#d6cce9}' +
      '.tb-a span{display:block;font-weight:600}' +
      '.tb-a small{display:block;color:#4b4364;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.tb-foot{padding:10px 18px 16px;font-size:12px;color:#4b4364;border-top:1px solid #d5cbe7}' +
      '.tb-root button:focus-visible,.tb-a:focus-visible{outline:3px solid #d6559a;outline-offset:2px}' +
      '.tb-pin{border:1px solid #bfb2db;background:#fff;font:600 12px Quicksand,"Lexend",system-ui,sans-serif;cursor:pointer;color:#4b4364;padding:4px 10px;border-radius:8px;margin-left:auto;margin-right:6px}' +
      '@media (min-width:1000px){' +
        'html.tb-docked body{padding-left:280px}' +
        '.tb-dock .tb-panel{width:280px;transform:none;box-shadow:none;transition:none}' +
        '.tb-dock .tb-btn,.tb-dock .tb-shade,.tb-dock .tb-x{display:none}' +
      '}' +
      '@media (max-width:999px){.tb-pin{display:none}}' +
      '@media print{.tb-root{display:none}html.tb-docked body{padding-left:0!important}}' +
      '</style>' +
      '<button class="tb-btn" type="button" aria-label="Teacher menu" aria-expanded="false" aria-controls="tb-panel" title="Teacher menu (Alt+T)">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span class="tb-lab">Teacher</span></button>' +
      '<div class="tb-shade"></div>' +
      '<nav class="tb-panel" id="tb-panel" aria-label="Teacher pages" hidden>' +
      '<div class="tb-head"><b>My pages</b>' + (dockable ? '<button class="tb-pin" type="button"></button>' : '') + '<button class="tb-x" type="button" aria-label="Close menu">&times;</button></div>' +
      '<div class="tb-body">';

    Object.keys(groups).forEach(function (g) {
      html += '<div class="tb-g">' + esc(g) + '</div>';
      groups[g].forEach(function (p) {
        var ext = /^https?:/.test(p.href);
        html += '<a class="tb-a' + (here(p.href) ? ' tb-here" aria-current="page' : '') + '" href="' + esc(p.href) + '"' +
          (ext ? ' target="_blank" rel="noopener"' : '') + '><span>' + esc(p.label) + '</span>' +
          (p.note ? '<small>' + esc(p.note) + '</small>' : '') + '</a>';
      });
    });
    html += '<div id="tb-links"></div></div><div class="tb-foot">Alt+T opens this menu. Only you see it.</div></nav>';
    root.innerHTML = html;
    document.body.appendChild(root);

    var btn = root.querySelector('.tb-btn'), panel = root.querySelector('.tb-panel');
    function open() {
      panel.hidden = false;
      requestAnimationFrame(function () { root.classList.add('tb-open'); });
      btn.setAttribute('aria-expanded', 'true');
      var first = panel.querySelector('.tb-a'); if (first) first.focus();
    }
    function close(refocus) {
      root.classList.remove('tb-open');
      btn.setAttribute('aria-expanded', 'false');
      setTimeout(function () { if (!root || !root.classList.contains('tb-open')) panel.hidden = true; }, 230);
      if (refocus) btn.focus();
    }
    btn.addEventListener('click', open);
    function setDock(on) {
      if (!dockable) return;
      root.classList.toggle('tb-dock', on);
      document.documentElement.classList.toggle('tb-docked', on);
      var pb = root.querySelector('.tb-pin');
      if (pb) { pb.textContent = on ? 'Hide' : 'Keep open'; pb.title = on ? 'Hide this menu (Alt+T brings it back)' : 'Keep this menu open on teacher pages'; }
      if (on) { panel.hidden = false; root.classList.remove('tb-open'); btn.setAttribute('aria-expanded', 'true'); }
      else { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    }
    if (dockable) {
      setDock(pinned());
      root.querySelector('.tb-pin').addEventListener('click', function () {
        var on = !root.classList.contains('tb-dock');
        try { localStorage.setItem('tb-dock', on ? '1' : '0'); } catch (e) {}
        setDock(on); if (!on) btn.focus();
      });
    }
    root.querySelector('.tb-x').addEventListener('click', function () { close(true); });
    root.querySelector('.tb-shade').addEventListener('click', function () { close(false); });
    document.addEventListener('keydown', function (e) {
      if (!root) return;
      if (e.key === 'Escape' && root.classList.contains('tb-open')) close(true);
      if (e.altKey && (e.key === 't' || e.key === 'T' || e.code === 'KeyT')) {
        e.preventDefault();
        if (root.classList.contains('tb-dock') && window.innerWidth >= 1000) { var f = panel.querySelector('.tb-a'); if (f) f.focus(); return; }
        root.classList.contains('tb-open') ? close(true) : open();
      }
    });

    fetch('/go/links.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).then(function (links) {
      var keys = Object.keys(links || {}).sort();
      if (!keys.length || !root) return;
      var h = '<div class="tb-g">Short links</div>';
      keys.forEach(function (k) {
        h += '<a class="tb-a" href="/go/' + esc(k) + '/" target="_blank" rel="noopener"><span>/go/' + esc(k) + '</span>' +
          '<small>' + esc(links[k].url) + '</small></a>';
      });
      root.querySelector('#tb-links').innerHTML = h;
    }).catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
