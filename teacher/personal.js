/* Personalized worksheets. Builds one sheet per student from scores that the caller passes in.
   Used by the Learning Cycle tracker (Reports → Worksheets). No student data is stored here. */
(function () {
  'use strict';
  var IV = window.IV, IVT = window.IVT;
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function covers(k, lv) { var r = String(k.lv).split('–').map(Number); return lv >= r[0] && lv <= (r[1] || r[0]); }
  function skillsAt(obj, lv) { return IV.skills.filter(function (k) { return k.g === obj && covers(k, lv); }); }
  function hash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function next(v) { return v == null ? 1 : Math.min(4, Math.floor(v) + 1); }

  /* st: { id, scores: { '1.1': 2, '1.2': null }, easy }   o: { objs, n, pre: [skill ids], seed }
     Most problems are one level above each score, 2 are review (1 on a short sheet), plus any prerequisite skills picked. */
  function plan(st, o) {
    var used = {}, out = [], turn = hash(st.id + o.seed);
    function add(k, why) { var j = used[k.id] || 0; used[k.id] = j + 1; out.push({ k: k, x: nth(k, j), why: why }); }
    function nth(k, j) {   // j-th different problem for this student; starts a new batch when one runs out
      var seen = {}, c = 0, last; for (var b = 0; b < 8; b++) { var l = IV.build(k, o.seed + '~' + st.id + (b ? '~' + b : ''), !!st.easy).pr; for (var i = 0; i < l.length; i++) { var u = l[i].uid || l[i].q; last = l[i]; if (seen[u]) continue; seen[u] = 1; if (c++ === j) return l[i]; } } return last;
    }
    function pick(list) {   // least-used skill first, starting in a different place for each student
      var best = null, bu = 99; list.forEach(function (_, i) { var k = list[(i + turn) % list.length], u = used[k.id] || 0; if (u < bu) { bu = u; best = k; } }); return best;
    }
    var pre = (o.pre || []).slice(0, 2).map(function (id) { return IV.skills.filter(function (k) { return k.id === id; })[0]; }).filter(Boolean);
    var rev = o.n < 8 ? 1 : 2, val = function (k) { return st.scores[k] == null ? 0 : st.scores[k]; };
    var known = o.objs.filter(function (k) { return val(k) >= 1; }).sort(function (a, b) { return val(b) - val(a); });
    pre.forEach(function (k) { add(k, 'pre'); });
    for (var i = 0; i < rev; i++) {
      var l = known.length ? skillsAt(known[i % known.length], Math.floor(val(known[i % known.length]))) : IV.skills.filter(function (k) { return k.slo.indexOf(o.objs[i % o.objs.length]) > -1; });
      if (l.length) add(pick(l), 'review');
    }
    var grow = o.objs.filter(function (k) { return val(k) < 4; }); if (!grow.length) grow = o.objs.slice();
    grow.sort(function (a, b) { return val(a) - val(b); });
    for (var g = 0; out.length < o.n; g++) { var ob = grow[g % grow.length]; add(pick(skillsAt(ob, next(st.scores[ob]))), 'next'); }
    return out;
  }

  var CSS = '<style>.ws .nm{font-size:14px;margin:0 0 9px;align-items:baseline}.ws .nm b{font:700 25px "League Spartan",Lexend,sans-serif;flex:1}.ws .nm span{flex:0 0 1.3in}.ws .pr{padding:9px 13px}.ws .pd{font-size:12px;line-height:1.3;margin:0 0 6px}.ws .pr .q{font-size:20px}.ws .pr .q .wp{font-size:15px}.ws .n12 .pr .q{font-size:17px}.ws .n12 .gr{max-width:1.75in}' +
    '.ks{width:7.5in;margin:16px auto;background:#fff;outline:.5in solid #fff}.ks h1{font:700 21px "League Spartan",Lexend,sans-serif;margin:0 0 8px}.kst{break-inside:avoid;margin:0 0 11px}.kst h2{font-size:14px;font-weight:600;margin:0 0 3px}.kst .kg{margin:0}.kst .kg .gr{width:.95in;margin:0}.kst .kg{font-size:13px}.kst .tb{font-size:10px!important}.kst .kg>div{overflow:hidden;min-width:0}@media print{.ks{margin:0;outline:0;break-before:page}}</style>';
  function cell(p, i, L) {
    var es = L === 'es' ? 1 : 0;
    return IVT.prob(p.k, p.x, L, i).replace('<div class="pr">', '<div class="pr"><p class="pd">' + p.k.d[es] + '</p>');
  }
  function sheet(st, probs, o) {
    var L = st.lang === 'es' ? 'es' : 'en', per = o.n === 12 ? 6 : 4, out = '';
    for (var s = 0; s * per < probs.length; s++) {
      out += '<section class="pg' + (o.n === 12 ? ' n12' : '') + '"><div class="nm"><b>' + esc(st.name) + '</b>' + (st.period ? '<small>' + (L === 'es' ? 'Período ' : 'Period ') + esc(st.period) + '</small>' : '') + (s ? '' : '<small>' + (L === 'es' ? 'Fecha' : 'Date') + '</small> <span></span>') + '</div>' +
        '<div class="gp" style="--c:2">' + probs.slice(s * per, s * per + per).map(function (p, i) { return cell(p, s * per + i, L); }).join('') + '</div>' +
        '<div class="ft"><span>Algebra 3/4</span><span>' + (L === 'es' ? 'Versión ' : 'Version ') + esc(o.seed) + '</span></div></section>';
    }
    return out;
  }
  function key(all, o) {
    return '<div class="ks"><h1>Answer Key · Version ' + esc(o.seed) + '</h1>' + all.map(function (a) {
      return '<div class="kst"><h2>' + esc(a.st.name) + '</h2><div class="kg" style="--c:4">' + a.p.map(function (p, i) { return '<div><b class="n">' + (i + 1) + '.</b>' + p.x.a + (p.x.afig || '') + '</div>'; }).join('') + '</div></div>';
    }).join('') + '</div>';
  }
  /* list: [{ id, name, period, scores, easy, lang }] → a full printable page */
  function make(list, o) {
    var all = list.map(function (st) { return { st: st, p: plan(st, o) }; });
    return IVT.doc('Personalized worksheets', CSS + '<div class="ws">' + (o.only === 'key' ? '' : all.map(function (a) { return sheet(a.st, a.p, o); }).join('')) + (o.only === 'sheets' ? '' : key(all, o)) + '</div>');
  }
  window.WS = { plan: plan, make: make, next: next, objs: function () { return IV.groups.filter(function (g) { return g.slo; }).map(function (g) { return g.id; }); }, pre: function () { return IV.skills.filter(function (k) { return k.slo.length; }); } };
})();
