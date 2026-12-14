/* Pacing tab for the Teacher hub (/teacher/). Data lives at content/pacing in the
   Realtime Database; the first time it opens, it loads teacher/pacing-seed.json
   (the spring 2027 spreadsheet plan). */
(function () {
  'use strict';
  var CSS = ".bar { display: flex; flex-wrap: wrap; gap: 8px 14px; align-items: center; justify-content: space-between; margin-bottom: 12px; }\n.save { font-size: 13px; font-weight: 600; color: var(--muted); min-width: 64px; }\n.save.bad { color: var(--warn); }\n.mini:focus-visible { outline: 3px solid #f2c94c; outline-offset: 2px; }\n:root { --quiz:#fff4dc; --quizink:#7a4e00; }\n/* objective summary */\n  .objs { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 14px; }\n  .oc { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 6px 12px; font-size: 13px; line-height: 1.35; }\n  .oc b { font-size: 15px; }\n  .oc .w { font-size: 12px; font-weight: 600; }\n  .oc .w.ok { color: var(--ok); } .oc .w.no { color: var(--warn); }\n\n  /* day table */\n  .tw { background: var(--card); border: 1px solid var(--line); border-radius: 14px; overflow-x: auto; }\n  table.days { width: 100%; border-collapse: collapse; font-size: 14px; min-width: 760px; table-layout: fixed; }\n  .days th { text-align: left; font-size: 12px; color: var(--muted); font-weight: 600; padding: 8px; border-bottom: 1px solid var(--line); background: var(--soft); position: sticky; top: 0; }\n  .days td { padding: 3px 6px; border-bottom: 1px solid var(--soft); vertical-align: middle; }\n  .days tr.wk td { background: var(--soft); font-size: 12px; font-weight: 600; color: var(--muted); padding: 6px 10px; letter-spacing: .04em; }\n  .days td.dt { white-space: nowrap; font-weight: 600; width: 112px; padding-left: 12px; }\n  .days td.dt small { display: block; font-weight: 500; color: var(--muted); font-size: 11px; }\n  .days input { font: inherit; font-size: 14px; width: 100%; border: 1.5px solid transparent; border-radius: 8px; padding: 6px 8px; background: transparent; color: var(--ink); }\n  .days input:hover { border-color: var(--line); }\n  .days input:focus { border-color: var(--accent); background: #fff; outline: none; }\n  .days input.ob { width: 64px; font-weight: 600; text-align: center; }\n  .days td.gd input { color: var(--accent); font-size: 13px; }\n  .days td.nt input { font-size: 13px; color: var(--muted); }\n  .days tr.quiz td { background: var(--quiz); }\n  .days tr.quiz td.pl input { color: var(--quizink); font-weight: 600; }\n  .days tr.off td { background: #f6f6f6; color: #8a8f99; }\n  .days tr.off td.pl input { color: #8a8f99; font-style: italic; }\n  .days tr.today td.dt { box-shadow: inset 4px 0 0 #f2c94c; }\n  .days td.acts { white-space: nowrap; text-align: right; width: 1%; padding-right: 10px; }\n  .mini { font: inherit; font-size: 12px; font-weight: 600; border: 1px solid var(--line); background: #fff; color: var(--muted); border-radius: 7px; padding: 3px 7px; cursor: pointer; margin-left: 2px; }\n  .mini:hover { color: var(--ink); border-color: var(--ink); }\n@media (hover: hover) { .days td.acts .mini { opacity: 0; } .days tr:hover td.acts .mini, .days tr:focus-within td.acts .mini { opacity: 1; } }\n  .legend { font-size: 13px; color: var(--muted); margin-top: 10px; }\n\n  /* quiz + no-school tables */\n  table.list { width: 100%; border-collapse: collapse; font-size: 14px; }\n  .list th { text-align: left; font-size: 12px; color: var(--muted); font-weight: 600; padding: 6px 8px; border-bottom: 1px solid var(--line); }\n  .list td { padding: 8px; border-bottom: 1px solid var(--soft); }\n  .tag { display: inline-block; font-size: 12px; font-weight: 600; padding: 2px 9px; border-radius: 999px; }\n  .tag.ok { background: var(--okbg); color: var(--ok); } .tag.no { background: var(--warnbg); color: var(--warn); } .tag.mid { background: var(--quiz); color: var(--quizink); }\n  .list input { font: inherit; font-size: 14px; width: 100%; border: 1.5px solid transparent; border-radius: 8px; padding: 5px 8px; }\n  .list input:hover { border-color: var(--line); } .list input:focus { border-color: var(--accent); outline: none; }\n\n  @media print {\n    body { background: #fff; } main { max-width: none; padding: 0; }\n    body .who, .tabs, .bar .actions, .acts, .noprint, #teacher-bar-root, .top p { display: none !important; }\n    .tw, .card { border: 0; } table.days { min-width: 0; font-size: 11px; }\n    .days input { padding: 1px 2px; border: 0; } .days th { position: static; }\n  }";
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
  function clean(r) { var o = { d: r.d, obj: r.obj || '', plan: r.plan || '', grade: r.grade || '', note: r.note || '' }; if (r.off) o.off = true; return o; }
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
  function saveNoSchool() { save('noSchool', D.noSchool.map(function (n) { return { d: n.d, reason: n.reason || '' }; })); }

  function start() {
    listener = REF.on('value', function (snap) {
      var v = snap.val();
      if (!v || !v.classes) {
        view.innerHTML = '<p class="muted">Setting up your pacing guide from the spreadsheet…</p>';
        fetch('/teacher/pacing-seed.json', { cache: 'no-cache' }).then(function (r) { return r.json(); })
          .then(function (seed) { seed.updated = firebase.database.ServerValue.TIMESTAMP; return REF.set(seed); })
          .catch(function (e) { view.innerHTML = '<div class="msg err">Couldn\'t set up the pacing guide: ' + esc(e.message || e) + '</div>'; });
        return;
      }
      ORDER.forEach(function (k) { if (v.classes[k]) v.classes[k].rows = (v.classes[k].rows || []).filter(Boolean); });
      v.noSchool = (v.noSchool || []).filter(Boolean);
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
  var FIELDS = ['obj', 'plan', 'note'];
  function snapshot(msg) { undo = { msg: msg, classes: JSON.parse(JSON.stringify(D.classes)), noSchool: JSON.parse(JSON.stringify(D.noSchool)) }; }
  function schoolIdx(rows) { var a = []; rows.forEach(function (r, i) { if (!r.off) a.push(i); }); return a; }
  function pushDown(k, i) {           // every plan from row i on moves one school day later
    var rows = D.classes[k].rows, idx = schoolIdx(rows), p = idx.indexOf(i);
    if (p < 0) return '';
    var last = rows[idx[idx.length - 1]], spill = last.obj || last.plan ? (last.obj ? last.obj + ' ' : '') + last.plan : '';
    for (var j = idx.length - 1; j > p; j--) FIELDS.forEach(function (f) { rows[idx[j]][f] = rows[idx[j - 1]][f]; });
    FIELDS.forEach(function (f) { rows[i][f] = ''; });
    if (spill) { last.note = (last.note ? last.note + ' · ' : '') + 'Pushed off the end: ' + spill; }
    return spill;
  }
  function pullUp(k, i) {             // row i's plan is removed and everything after moves one school day earlier
    var rows = D.classes[k].rows, idx = schoolIdx(rows), p = idx.indexOf(i);
    if (p < 0) return;
    for (var j = p; j < idx.length - 1; j++) FIELDS.forEach(function (f) { rows[idx[j]][f] = rows[idx[j + 1]][f]; });
    FIELDS.forEach(function (f) { rows[idx[idx.length - 1]][f] = ''; });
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

  /* ---------- render ---------- */
  function render() {
    try { sessionStorage.setItem('pace-tab', tab); } catch (e) {}
    var tabs = ORDER.map(function (k) { return [k, D.classes[k].label]; }).concat([['quiz', 'Quiz dates'], ['off', 'No school']]);
    var h = '<div class="tabs ptabs" role="tablist" style="border-bottom:0;margin-bottom:8px">' + tabs.map(function (t) { return '<button role="tab" data-tab="' + t[0] + '" aria-selected="' + (t[0] === tab) + '">' + esc(t[1]) + '</button>'; }).join('') + '</div>';
    h += '<div class="bar"><span class="save" id="save"></span><div class="actions">' +
      (undo ? '<button class="btn small" id="undo">Undo: ' + esc(undo.msg) + '</button>' : '') +
      (D.classes[tab] ? '<button class="btn small" id="csv">Download as spreadsheet</button>' : '') +
      '<button class="btn small" id="print">Print</button></div></div>';
    if (D.classes[tab]) h += classView(tab);
    else if (tab === 'quiz') h += quizView();
    else h += offView();
    h += '<details class="card noprint" style="margin-top:24px"><summary class="muted" style="cursor:pointer">Start over</summary><p style="margin-top:10px">Replace everything here with the original spreadsheet plan. This can\'t be undone.</p><button class="btn small" id="reset">Start over from the spreadsheet</button></details>';
    view.innerHTML = h;
  }
  function classView(k) {
    var c = D.classes[k], rows = c.rows, weekStart = rows.length ? monday(rows[0].d) : '', lastWk = '';
    return objChips(k) + dayTable(k);
  }
  function objChips(k) {
    return '<div class="objs">' + summary(k).map(function (s) {
      return '<div class="oc"><b>' + esc(s.obj) + '</b> · ' + s.days + ' day' + (s.days === 1 ? '' : 's') + '<br>' +
        (s.quiz ? 'Quiz ' + fmtS(s.quiz) + ' · closes ' + fmtS(s.close) : 'No quiz day yet') + '<br><span class="w ' + (s.fits === 'ok' ? 'ok' : 'no') + '">' +
        (!s.quiz ? '' : s.fits === 'ok' ? 'Full window' : s.fits === 'mid' ? 'Ext. time cut short' : 'Window cut short') + '</span></div>';
    }).join('') + '</div>';
  }
  function dayTable(k) {
    var c = D.classes[k], rows = c.rows, weekStart = rows.length ? monday(rows[0].d) : '', lastWk = '';
    var h = '<div class="tw"><table class="days"><colgroup><col style="width:112px"><col style="width:72px"><col><col style="width:15%"><col style="width:17%"><col style="width:206px"></colgroup><thead><tr><th>Date</th><th>Obj</th><th>Plan</th><th>Grade dates</th><th>Notes</th><th class="noprint"></th></tr></thead><tbody>';
    rows.forEach(function (r, i) {
      var wk = monday(r.d);
      if (wk !== lastWk) {
        lastWk = wk;
        var n = Math.round((P(wk) - P(weekStart)) / 6048e5) + 1;
        h += '<tr class="wk"><td colspan="6">Week ' + n + ' · ' + fmtS(wk) + '</td></tr>';
      }
      var cls = (r.off ? 'off ' : '') + (isQuiz(r) ? 'quiz ' : '') + (r.d === TODAY ? 'today' : '');
      h += '<tr class="' + cls + '" data-i="' + i + '"><td class="dt">' + fmt(r.d) + '</td>' +
        '<td><input class="ob" data-f="obj" value="' + esc(r.obj) + '" aria-label="Objective ' + fmt(r.d) + '"' + (r.off ? ' disabled' : '') + '></td>' +
        '<td class="pl"><input data-f="plan" value="' + esc(r.plan) + '" aria-label="Plan ' + fmt(r.d) + '"></td>' +
        '<td class="gd"><input data-f="grade" value="' + esc(r.grade) + '" aria-label="Grade dates ' + fmt(r.d) + '"></td>' +
        '<td class="nt"><input data-f="note" value="' + esc(r.note) + '" aria-label="Notes ' + fmt(r.d) + '"></td>' +
        '<td class="acts">' + (r.off
          ? '<button class="mini" data-a="on" title="Make this a school day again (every class)">School day</button>'
          : '<button class="mini" data-a="down" title="Push this day\'s plan and everything after it one day later">Push ↓</button><button class="mini" data-a="up" title="Remove this day\'s plan and pull everything after it one day earlier">Pull ↑</button><button class="mini" data-a="off" title="No school this day for every class; plans get pushed back">No school</button>') + '</td></tr>';
    });
    h += '</tbody></table></div><p class="legend">Quiz days (Plan starts with "Quiz") are highlighted, and they set the retake dates on the Quiz dates tab. <b>Push ↓</b> moves this day and everything after it one school day later. <b>Pull ↑</b> removes this day\'s plan and moves everything after it one day earlier. <b>No school</b> marks the day off for all three classes and pushes their plans back. Grade dates stay put.</p>';
    return h;
  }
  function quizView() {
    var h = '<div class="card"><h2>Quiz dates and retake windows</h2><p class="muted">Built from the quiz days in each class tab. Retakes close ' + (D.retakeDays || 10) + ' school days after the quiz; extended time adds ' + (D.extDays || 5) + ' more.</p>' +
      '<table class="list"><thead><tr><th>Class</th><th>Obj</th><th>Starts</th><th>Days</th><th>Quiz</th><th>Retakes close</th><th>Ext. time closes</th><th>Term ends</th><th></th></tr></thead><tbody>';
    ORDER.forEach(function (k) {
      var c = D.classes[k];
      summary(k).forEach(function (s) {
        h += '<tr><td>' + esc(c.short) + '</td><td><b>' + esc(s.obj) + '</b></td><td>' + fmtS(s.start) + '</td><td>' + s.days + '</td><td>' + (s.quiz ? fmt(s.quiz) : '–') + '</td><td>' + (s.close ? fmt(s.close) : '–') + '</td><td>' + (s.ext ? fmt(s.ext) : '–') + '</td><td>' + fmtS(c.end) + '</td><td>' + fitTag(s) + '</td></tr>';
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
  view.addEventListener('change', function (e) { if ((e.target.dataset.f === 'plan' || e.target.dataset.f === 'obj') && D.classes[tab]) { var o = $('.objs', view); if (o) o.outerHTML = objChips(tab); } });
  view.addEventListener('keydown', function (e) {
    var x = e.target; if (x.tagName !== 'INPUT' || !x.closest('table.days')) return;
    if (e.key === 'Enter' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      var rows = Array.prototype.slice.call(view.querySelectorAll('table.days input[data-f="' + x.dataset.f + '"]:not(:disabled)'));
      var n = rows[rows.indexOf(x) + (e.key === 'ArrowUp' ? -1 : 1)];
      if (n) { n.focus(); n.select(); }
    }
  });
  view.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.tab) { tab = b.dataset.tab; render(); return; }
    if (b.id === 'print') { window.print(); return; }
    if (b.id === 'csv') { csv(tab); return; }
    if (b.id === 'undo' && undo) {
      D.classes = undo.classes; D.noSchool = undo.noSchool; undo = null;
      ORDER.forEach(saveClass); saveNoSchool(); render(); return;
    }
    if (b.id === 'reset') {
      if (!confirm('Replace all pacing with the original spreadsheet plan?')) return;
      fetch('/teacher/pacing-seed.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (seed) { undo = null; return REF.set(seed); });
      return;
    }
    if (b.dataset.a === 'ns-on') { snapshot('school day ' + fmtS(b.dataset.d)); markOn(b.dataset.d); render(); return; }
    var tr = b.closest('tr[data-i]'); if (!tr) return;
    var i = +tr.dataset.i, rows = D.classes[tab].rows, r = rows[i];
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
  function csv(k) {
    var q = function (v) { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    var lines = [['Date', 'Objective', 'Plan', 'Grade dates', 'Notes'].join(',')].concat(D.classes[k].rows.map(function (r) { return [r.d, r.obj, r.plan, r.grade, r.note].map(q).join(','); }));
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv' }));
    a.download = 'Pacing ' + D.classes[k].short + '.csv'; document.body.appendChild(a); a.click(); a.remove();
  }
  var mainEl = view.closest('main'), oldMax = mainEl ? mainEl.style.maxWidth : '';
  if (mainEl) mainEl.style.maxWidth = '1180px';
  view.innerHTML = '<p class="muted">Loading pacing…</p>';
  start();
  return { destroy: function () { if (listener) REF.off('value', listener); if (mainEl) mainEl.style.maxWidth = oldMax; } };
  };
})();
