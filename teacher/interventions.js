/* Teacher hub → Interventions tab. Prints small-group pages, answer keys and binder pages.
   Skills live in interventions-skills.js. Nothing typed here is saved or sent anywhere. */
(function () {
  'use strict';
  var IV = window.IV;
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function newSeed() { var a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', s = ''; for (var i = 0; i < 4; i++) s += a[Math.floor(Math.random() * a.length)]; return s; }
  function by(id) { return IV.skills.filter(function (k) { return k.id === id; })[0]; }
  var T = {
    en: { name: 'Name', per: 'Period', date: 'Date', steps: 'Steps', ex: 'Example', fill: 'Fill In the Steps', prac: 'Practice', check: 'Check', ans: 'Answer', ver: 'Version', skill: 'Skill', score: 'Score', lvl: 'Level', lvls: 'Levels' },
    es: { name: 'Nombre', per: 'Período', date: 'Fecha', steps: 'Pasos', ex: 'Ejemplo', fill: 'Completa los pasos', prac: 'Práctica', check: 'Comprueba', ans: 'Respuesta', ver: 'Versión', skill: 'Destreza', score: 'Puntaje', lvl: 'Nivel', lvls: 'Niveles' }
  };

  /* ================= printed pages ================= */
  var PCSS = '*{box-sizing:border-box}body{margin:0;background:#e9ecf2;color:#000;font:15px/1.4 Lexend,Arial,sans-serif}' +
    '.bar{position:sticky;top:0;z-index:2;background:#fff;border-bottom:1px solid #d9dee8;padding:10px 16px;display:flex;gap:12px;align-items:center;font-size:13px}.bar button{font:inherit;font-weight:600;background:#2f5d9e;color:#fff;border:0;border-radius:9px;padding:9px 18px;cursor:pointer}' +
    '.pg{background:#fff;width:7.5in;height:9.95in;margin:16px auto;padding:0;display:flex;flex-direction:column;overflow:hidden;outline:.5in solid #fff;outline-offset:0;break-after:page;page-break-after:always;margin-top:.75in;margin-bottom:1.25in}' +
    '.pg.land{width:10in;height:7.45in;page:land}' +
    '.tt{border:1.6px solid #000;border-radius:7px;text-align:center;padding:6px 10px}.tt h1{font:700 23px/1.15 "League Spartan",Lexend,sans-serif;margin:0}.tt p{margin:2px 0 0;font-size:12px}' +
    '.nm{display:flex;gap:14px;font-size:13px;margin:11px 0 8px}.nm span{border-bottom:1px solid #000;flex:1}.nm span.s{flex:0 0 1.1in}' +
    '.bx{border:1.1px solid #000;border-radius:6px;margin:0 0 9px}.bx>b{display:block;border-bottom:.8px solid #000;padding:3px 10px;font-size:13px}.bx ol,.bx ul{margin:5px 0 6px;padding:0 12px 0 30px;font-size:13.5px}' +
    '.part{font-size:16px;font-weight:600;border-bottom:1.2px solid #000;margin:4px 0 7px;display:flex;justify-content:space-between;align-items:baseline}.part small{font-weight:400;font-size:12px}' +
    '.dir{font-size:13.5px;margin:0 0 6px}.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}.one{display:grid;gap:10px}' +
    '.exb{border:3px double #000;border-radius:6px;padding:7px 11px}.gdb{border:1.1px solid #000;border-radius:6px;padding:7px 11px}.exb>b,.gdb>b{font-size:12.5px}' +
    '.q{font-size:19px;margin:4px 0 9px}.st{display:grid;grid-template-columns:auto 1fr;gap:9px 12px;align-items:center}.st div{font-size:16.5px;white-space:nowrap}.st small{font-size:11.5px;line-height:1.25}.gdb .st{gap:15px 12px}.key.st{gap:5px 12px!important}' +
    '.bl{display:inline-block;border-bottom:1.3px solid #000;min-width:.5in;height:1.15em;vertical-align:-3px}sup .bl{min-width:.24in}.fr .bl{min-width:.42in;border-bottom:0;height:1.12em}.bl.sm{min-width:.3in}' +
    '.gp{display:grid;grid-template-columns:repeat(var(--c),1fr);flex:1;grid-auto-rows:1fr;border-top:.8px solid #000;border-left:.8px solid #000;min-height:0}.pr{border-right:.8px solid #000;border-bottom:.8px solid #000;padding:7px 10px;display:flex;flex-direction:column;min-height:0;min-width:0}.pr .q{font-size:17px;margin:0 0 3px}.pr .q b.n{font-size:13.5px;margin-right:4px}.pr .an{margin-top:auto;font-size:12.5px;display:flex;gap:6px}.pr .an i{flex:1;border-bottom:1px solid #000}' +
    '.ckb{border:1.4px solid #000;border-radius:7px;margin-top:10px;display:flex;flex-direction:column}.ckb .part{margin:0;padding:3px 10px}.ckb .gp{border:0}.ckb .pr{border:0;border-right:.8px dashed #000}.ckb .pr:last-child{border-right:0}' +
    '.gr{display:block;width:100%;max-width:1.95in;max-height:1.95in;margin:2px auto}.gr .ha{paint-order:stroke;stroke:#fff;stroke-width:2px}.exb .gr,.gdb .gr{max-width:1.9in}.nl{display:block;width:100%;margin:4px 0}.exb .nl,.gdb .nl{max-width:3.5in}.gfx .gr{margin:0}.nl text{font-family:Lexend,Arial,sans-serif}.gfx{display:flex;gap:14px;align-items:center}.gfx>.gr{flex:0 0 1.8in}' +
    '.fr{display:inline-flex;flex-direction:column;text-align:center;vertical-align:middle;line-height:1.2;margin:0 2px;font-size:.9em}.fr>span:first-child{border-bottom:1.3px solid currentColor;padding:0 4px 1px}.fr>span:last-child{padding:1px 4px 0}.rt{white-space:nowrap}.rt>span{border-top:1.3px solid currentColor;padding:0 2px;margin-left:-1px}.sy{display:inline-flex;flex-direction:column;gap:1px;border-left:1.6px solid #000;border-radius:7px 0 0 7px;padding:1px 0 1px 8px;vertical-align:middle;font-size:.94em}.sy>span{white-space:nowrap}.tb{border-collapse:collapse;margin:4px 0;font-size:13px}.tb th,.tb td{border:.9px solid #000;padding:3px 7px;min-width:.33in;text-align:center;font-weight:400}.fx{display:flex;gap:10px;flex:1;align-items:center;min-height:0}.fx>.gr{flex:0 0 1.85in;margin:0}.fx .fl{flex:1;font-size:12px;display:flex;flex-direction:column;gap:13px;min-width:0}.fx .fl div{display:flex;flex-wrap:wrap;gap:0 5px}.fx .fl i{flex:1 1 .8in;border-bottom:1px solid #000;height:1.35em}.ckb .fx .fl{gap:7px}.ckb .gr{max-width:1.72in}.ckb .tb+.gr{max-width:1.42in}.pr:has(.sy) .gr{max-width:1.75in}.ckb .pr:has(.sy) .gr{max-width:1.45in}.mp text{font-family:Lexend,Arial,sans-serif}.k small,.kg small{font-size:12px}.wp{font-size:14.5px;line-height:1.4}.pr .q .wp{font-size:13.5px}.xm{display:block;width:1.15in;margin:4px 0 2px}.xm text{font-family:Lexend,Arial,sans-serif}.kg .xm{width:.85in}i{font-family:Georgia,"Times New Roman",serif}sup{font-size:.68em;line-height:0}' +
    '.ft{margin-top:auto;padding-top:5px;font-size:10.5px;display:flex;justify-content:space-between}.k td,.k th{border:.8px solid #000;padding:5px 8px;font-size:14px;text-align:left;vertical-align:middle}.k{border-collapse:collapse;width:100%;margin-bottom:9px}.k th{font-size:12px}.k .fr{font-size:.82em}.k .gr{width:1.15in;margin:2px 0}.k .nl{width:2.3in;margin:2px 0}.bk{text-decoration:underline;font-weight:600}' +
    '.kg{display:grid;grid-template-columns:repeat(var(--c),1fr);border-top:.8px solid #000;border-left:.8px solid #000;margin-bottom:9px;font-size:14px}.kg>div{border-right:.8px solid #000;border-bottom:.8px solid #000;padding:4px 8px}.kg b.n{font-size:12px;margin-right:5px}.kg .gr{width:1.05in}.kg .kf{display:flex;gap:10px;align-items:center;font-size:12px;line-height:1.35}.kg .kf .gr{flex:0 0 1.06in;margin:2px 0}.kg .tb{font-size:11px;margin:2px 0}.kg .tb th,.kg .tb td{padding:1px 5px;min-width:.26in}.st.tight{gap:5px 12px!important}' +
    '.cv{flex:1;border:2.5px solid #000;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:.5in}.cv h1{font:700 56px/1.05 "League Spartan",Lexend,sans-serif;margin:0 0 14px}.cv h2{font:700 38px/1.1 "League Spartan",Lexend,sans-serif;margin:0 0 20px}.cv p{font-size:18px;margin:0}.cv ul{list-style:none;padding:0;margin:0;text-align:left;font-size:17px;line-height:1.9}.big{font:700 120px/1 "League Spartan",Lexend,sans-serif}' +
    '.log{border-collapse:collapse;width:100%;table-layout:fixed}.log th{font-size:11.5px;text-align:left;border:.9px solid #000;padding:4px 6px}.log td{border:.8px solid #000;padding:2px 6px;font-size:12px}.log .c{text-align:center;padding:3px 0;font-size:10.5px}.toc{columns:2;column-gap:.35in;font-size:13px}.toc h3{font-size:14px;margin:0 0 3px;border-bottom:1px solid #000;break-after:avoid}.toc div{break-inside:avoid;margin-bottom:12px}.toc p{margin:0;display:flex;gap:8px;padding:2px 0}.toc p b{flex:0 0 .6in}.lbs{display:grid;grid-template-columns:1fr 1fr;border-top:.8px solid #000;border-left:.8px solid #000}.lbs>div{height:.61in;border-right:.8px solid #000;border-bottom:.8px solid #000;display:flex;align-items:center;gap:12px;padding:0 12px;font-size:14px;line-height:1.15}.lbs b{font:700 21px "League Spartan",Lexend,sans-serif;white-space:nowrap}.stp{border:1.3px solid #000;border-radius:6px;margin:0 0 9px;display:flex;flex-direction:column;min-height:0;overflow:hidden}.stp.ex{border:3px double #000}.bq{display:flex;align-items:center;gap:16px;padding:3px 12px;border-bottom:1.3px solid #000;min-height:.36in}.bq>b{font-size:13px;white-space:nowrap}.bq .q{font-size:22px;margin:0}.bq .wp{font-size:15px;line-height:1.35;display:block}.bs{flex:1;display:flex;flex-direction:column;min-width:0;min-height:0}.br{flex:1 1 auto;display:flex;align-items:stretch;border-bottom:.9px solid #000;min-height:.36in}.br:last-child{border-bottom:0}.br>b{flex:0 0 .4in;display:flex;align-items:center;justify-content:center;font-size:17px;border-right:.9px solid #000}.br>span{flex:0 0 1.75in;display:flex;align-items:center;padding:2px 9px;font-size:13px;font-weight:600;line-height:1.2;border-right:.9px solid #000}.br .mt{flex:1;display:flex;align-items:center;justify-content:center;padding:2px 10px;font-size:22px;min-width:0}.mt{white-space:nowrap}.mt>*{margin:0}.mt .fr,.bq .fr{font-size:.76em;line-height:1.12}.stp .bl{min-width:.75in;height:1.05em}.stp sup .bl{min-width:.3in}.stp .fr .bl{min-width:.5in}.mt>div{text-align:center}.stp .bl.lg{min-width:2.4in}.bg .bl.lg{min-width:1.7in}.stp.lg .mt{font-size:25px}.stp.lg .br>span{font-size:14.5px}.stp.sm .mt{font-size:19px}.stp.sm .br{min-height:.3in}.stp.sm .br>span{font-size:12px;line-height:1.12;padding:1px 9px}.stp.sm .ck{font-size:14.5px;line-height:1.3}.ck{font-size:17px;text-align:center;line-height:1.45}.ck .fr{font-size:.92em}.ck .bl{min-width:.42in!important}.bg{flex:1;display:flex;min-height:0}.bf{flex:0 0 2.15in;border-left:.9px solid #000;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px}.bf .gr{width:1.95in;margin:0}.bf .tb{font-size:11px;margin:0 0 4px}.bf .tb th,.bf .tb td{padding:2px 4px;min-width:.25in}.bf .xm{width:1.6in}.bg .br>span{flex-basis:1.5in}.bn{border-top:.9px solid #000;padding:2px 60px}.sp{border:1.2px solid #000;display:flex;align-items:center;justify-content:center;font:700 26px "League Spartan",Lexend,sans-serif;height:1.3in;margin-bottom:.25in}[contenteditable]:focus{outline:2px solid #f2c94c}' +
    '@page{size:letter;margin:.5in}@page land{size:letter landscape;margin:.5in}@media print{body{background:#fff}.bar{display:none}.pg{margin:0;outline:0}.pg:last-child{break-after:auto;page-break-after:auto}}';

  function blanks(h, show) {
    return h.replace(/\{\{([\s\S]*?)\}\}(?!\})/g, function (_, v) { return show === 'key' ? '<span class="bk">' + v + '</span>' : show ? v : '<span class="bl"></span>'; });
  }
  function qOf(x, L) { return L === 'es' && x.qes ? x.qes : x.q; }
  function aOf(x, L) { return L === 'es' && x.aes ? x.aes : x.a; }
  function tr(h, L) { return L === 'es' ? h.replace('Restricted?', '¿Restringida?').replace('no solution', 'sin solución').replace('infinitely many', 'infinitas').replace(/ and /g, ' y ').replace(/ or /g, ' o ').replace('no real solutions', 'sin soluciones reales').replace('width', 'ancho').replace('length', 'largo').replace('GCF', 'MCD').replace(/^rise/, 'subida').replace(/^run/, 'avance').replace(/^LCD/, 'Denominador').replace(', not ', ', no ') : h; }
  function lvl(k, L) { return k.lv ? ' · ' + (/–/.test(k.lv) ? T[L].lvls : T[L].lvl) + ' ' + k.lv : ''; }
  function head(k, L, o, sub) { return '<div class="tt"><h1>' + k.t[L === 'es' ? 1 : 0] + '</h1><p>' + T[L].skill + ' ' + k.id.replace(/-L.*/, '') + lvl(k, L) + (sub ? ' · ' + sub : '') + '</p></div>'; }
  function foot(k, L, o, side) { return '<div class="ft"><span>Algebra 3/4 · ' + k.id + (side ? ' · ' + side : '') + '</span><span>' + T[L].ver + ' ' + o.seed + (o.easy ? '-S' : '') + '</span></div>'; }
  function isGrid(k) { return k.fig && (k.cols === 3 || k.gr); }

  /* last row of the big steps on equation pages: plug the answer back in */
  var CHECKS = /^(E[1-4]|1\.1-L(1[abc]|3a)|1\.4-L[123]|1\.5-L[1-4])$/, IX = /<i>x<\/i>/g;
  function sideVal(h, v) {
    var e = h.replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, '(($1)/($2))').replace(/<span class="rt">√<span>(.*?)<\/span><\/span>/g, 'S($1)').replace(IX, '(' + v + ')').replace(/−/g, '-').replace(/ · /g, '*').replace(/\s/g, '').replace(/(\d|\))(?=\(|S)/g, '$1*');
    return /^[\dS().+*\/-]+$/.test(e) ? Function('S', 'return ' + e.replace(/--/g, '- -'))(Math.sqrt) : NaN;
  }
  function checkRow(k, x) {
    if (!CHECKS.test(k.id)) return null;
    var v = x.c[0] === 'sol' ? x.c[2] : x.c[1].length === 1 ? x.c[1][0] : null, q = x.q.split(' = ');
    if (typeof v !== 'number' || q.length !== 2) return null;
    if (/^1\.5-L[234]$/.test(k.id)) return ['Restricted? {{No}}', 'Check the restriction.', 'Revisa la restricción.'];
    var l = sideVal(q[0], v), r = sideVal(q[1], v), m = function (z) { return String(z).replace('-', '−'); };
    if (!(Math.abs(l - r) < 1e-9)) return null;
    var whole = Math.abs(l - Math.round(l)) < 1e-9;
    return ['<span class="ck">' + x.q.replace(IX, function (_, at) { return v < 0 || /[\d)]$/.test(x.q.slice(0, at)) ? '({{' + m(v) + '}})' : '{{' + m(v) + '}}'; }) + (whole ? '<br>{{' + m(Math.round(l)) + '}} = {{' + m(Math.round(r)) + '}}' : '') + ' ✓</span>', 'Check your answer.', 'Comprueba tu respuesta.'];
  }
  function rowsOf(k, x) { var c = checkRow(k, x); return c ? x.w.concat([c]) : x.w; }
  function units(k, x) { var n = rowsOf(k, x).length + 1 + (/class="fr"/.test(x.q) ? .4 : 0) + (checkRow(k, x) ? .5 : 0); return isGrid(k) ? Math.max(n, 5) : n + (x.fig && !/class="xm"/.test(x.fig) ? 1 : 0) + (/class="(wp|sy|tb)"/.test(x.q) ? .6 : 0); }
  /* one worked example and one to fill in, then as many more as fit with big rows */
  function shown(k, b) {
    var ex = [b.ex[0]], gd = [b.gd[0]], used = units(k, b.ex[0]) + units(k, b.gd[0]), room = 13.5 - (k.tool || k.ref ? 1.2 : 0) - Math.max(0, k.s[0].length - 3) * .4;
    [[gd, b.gd[1]], [ex, b.ex[1]], [gd, b.gd[2]], [gd, b.gd[3]]].forEach(function (z) { if (z[1] && used + units(k, z[1]) <= room) { z[0].push(z[1]); used += units(k, z[1]); } });
    return { ex: ex, gd: gd };
  }
  function big(k, x, L, label, show) {
    var g = isGrid(k), f = x.fig ? (show && x.afig ? x.afig : x.fig) : '', xm = /class="xm"/.test(f);
    var rows = rowsOf(k, x).map(function (s, i) { return '<div class="br"><b>' + (i + 1) + '</b><span>' + (L === 'es' ? s[2] : s[1]) + '</span><div class="mt"><div>' + blanks(tr(show ? s[0] : s[0].replace(' ✓', ''), L), show).replace(/^<span class="bl"><\/span>$/, '<span class="bl lg"></span>') + '</div></div></div>'; }).join('');
    return '<div class="stp' + (show ? ' ex' : '') + (rows.split('class="br"').length > 7 ? ' sm' : rows.split('class="br"').length < 6 ? ' lg' : '') + '" style="flex:' + units(k, x) + ' 1 0"><div class="bq"><b>' + label + '</b><div class="q">' + qOf(x, L) + '</div></div>' +
      (g || xm ? '<div class="bg"><div class="bs">' + rows + '</div><div class="bf">' + (x.tb ? (show ? x.tbA : x.tb) : '') + f + '</div></div>' : '<div class="bs">' + rows + '</div>' + (f ? '<div class="bn">' + f + '</div>' : '')) + '</div>';
  }
  function prob(k, x, L, i) {
    var q = '<div class="pr"><div class="q"><b class="n">' + (i + 1) + '.</b>' + qOf(x, L) + '</div>';
    if (x.fl) return q + '<div class="fx">' + (x.fig || '') + '<div class="fl">' + x.fl[L === 'es' ? 1 : 0].map(function (t) { return '<div>' + t + ' <i></i></div>'; }).join('') + '</div></div></div>';
    if (x.tb) return q + x.tb + x.fig + '</div>';
    return q + (x.fig || '') + (x.noline ? '' : '<div class="an" style="margin-top:auto">' + T[L].ans + ': <i></i></div>') + '</div>';
  }

  function sheet(k, o, L) {
    var b = IV.build(k, o.seed, o.easy), v = shown(k, b), t = T[L], es = L === 'es' ? 1 : 0, wide = k.g === '1.2' || k.fig || k.id === 'D4' || k.slo.length === 0;
    var tool = k.tool === 'nl' ? IV.numline(o.easy ? {} : { lo: -20, hi: 20 }) : k.ref ? '<div class="bx"><b>' + k.refT[es] + '</b><div style="padding:5px 12px;font-size:16px">' + (es && k.refES ? k.refES : k.ref) + '</div></div>' : '';
    var cols = k.cols || 2, ckn = b.ck.length;
    return '<section class="pg">' + head(k, L, o) +
      '<div class="nm">' + t.name + ' <span></span>' + t.per + ' <span class="s"></span>' + t.date + ' <span class="s"></span></div>' +
      '<div class="bx"><b>' + t.steps + '</b><ol>' + k.s[es].map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol></div>' + tool +
      v.ex.map(function (x, i) { return big(k, x, L, t.ex + ' ' + (i + 1), true); }).join('') +
      '<div class="part" style="margin-top:2px">' + t.fill + '</div>' + v.gd.map(function (x, i) { return big(k, x, L, t.ex + ' ' + (v.ex.length + i + 1), false); }).join('') + foot(k, L, o, '') + '</section>' +
      '<section class="pg"><div class="part">' + t.prac + '<small>' + k.t[es] + '</small></div><p class="dir">' + k.d[es] + '</p>' + (k.tool === 'nl' ? IV.numline(o.easy ? {} : { lo: -20, hi: 20 }) : '') +
      '<div class="gp" style="--c:' + cols + '">' + b.pr.map(function (x, i) { return prob(k, x, L, i); }).join('') + '</div>' +
      '<div class="ckb" style="height:' + (isGrid(k) ? 2.95 : wide ? 2.1 : 1.9) + 'in"><div class="part">' + t.check + '<small>' + t.score + ': ____ / ' + ckn + '</small></div><div class="gp" style="--c:' + ckn + '">' + b.ck.map(function (x, i) { return prob(k, x, L, i); }).join('') + '</div></div>' + foot(k, L, o, '') + '</section>';
  }
  function key(k, o) {
    var b = IV.build(k, o.seed, o.easy), v = shown(k, b), c = k.gr ? 2 : isGrid(k) ? 3 : k.fig ? 2 : 4; if (k.id === 'D4' || k.id === 'F4' || /^(1.1-L4[cd]|3.1-L[34]|3.3|2.3-L4|1.4|2.2)/.test(k.id)) c = 2; else if ((k.slo.length === 0 && !k.fig)) c = 3;
    var ans = function (l) { return '<div class="kg" style="--c:' + c + '">' + l.map(function (x, i) { return '<div><b class="n">' + (i + 1) + '.</b>' + (x.fl && x.afig ? '<div class="kf">' + x.afig + '<div>' + x.a + '</div></div>' : x.tb ? '<div class="kf">' + x.afig + x.a + '</div>' : x.a + (x.afig || '')) + '</div>'; }).join('') + '</div>'; };
    return '<section class="pg">' + head(k, 'en', o, 'Tutor page and answer key') + '<div style="height:10px"></div>' +
      '<div class="two"><div class="bx"><b>Ask</b><ul>' + k.ask.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div><div class="bx"><b>Watch for</b><ul>' + k.watch.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div></div>' +
      '<div class="part">Fill In the Steps</div><div class="' + (v.gd.length > 1 ? 'two' : 'one') + '" style="margin-bottom:9px">' + v.gd.map(function (x, i) { return '<div class="gdb"><b>Example ' + (v.ex.length + i + 1) + '</b><div class="q">' + x.q + '</div>' + '<div class="st key">' + rowsOf(k, x).map(function (s) { return '<div>' + blanks(s[0], 'key') + '</div><small>' + s[1] + '</small>'; }).join('') + '</div></div>'; }).join('') + '</div>' +
      '<div class="part">Practice</div>' + ans(b.pr) + '<div class="part">Check</div>' + ans(b.ck) +
      '<p class="dir">' + (b.ck.length > 2 ? (b.ck.length - 1) + ' or more correct: move on. ' : 'Both correct: move on. ') + 'Fewer: print a new version and try again another day.</p>' + foot(k, 'en', o, 'Key') + '</section>';
  }

  /* quick check: 2 problems per skill, to see which pages a student needs */
  function chunk(l, n) { var out = []; for (var i = 0; i < l.length; i += n) out.push(l.slice(i, i + n)); return out; }
  function quick(ids, o, L) {
    var es = L === 'es' ? 1 : 0, t = T[L];
    return IV.groups.map(function (g) {
      var ks = ids.map(by).filter(function (k) { return k.g === g.id; }); if (!ks.length) return '';
      return chunk(ks, ks.some(isGrid) ? 3 : 4).map(function (part) {
        return '<section class="pg"><div class="tt"><h1>' + (es ? 'Revisión rápida: ' : 'Quick Check: ') + g.t[es] + '</h1></div><div class="nm">' + t.name + ' <span></span>' + t.per + ' <span class="s"></span>' + t.date + ' <span class="s"></span></div>' +
          part.map(function (k) { var b = IV.build(k, o.seed + 'Q', o.easy); return '<div style="flex:' + (isGrid(k) ? '0 0 2.86in' : 1) + ';display:flex;flex-direction:column;margin-bottom:10px;min-height:0"><p class="dir" style="margin:0 0 4px"><b>' + k.id + '</b> &nbsp;' + k.d[es] + '</p><div class="gp" style="--c:2">' + b.sc.map(function (x, i) { return prob(k, x, L, i); }).join('') + '</div></div>'; }).join('') +
          '<div class="ft"><span>Algebra 3/4 · Quick Check</span><span>' + t.ver + ' ' + o.seed + (o.easy ? '-S' : '') + '</span></div></section>';
      }).join('');
    }).join('');
  }
  function quickKey(ids, o) {
    return chunk(ids.map(by), 11).map(function (l) {
      return '<section class="pg"><div class="tt"><h1>Quick Check Key</h1><p>Missed one or both? Use that skill’s page.</p></div><div style="height:10px"></div><table class="k"><tr><th style="width:.75in">Skill</th><th>Page to use</th><th>1</th><th>2</th></tr>' +
        l.map(function (k) { var b = IV.build(k, o.seed + 'Q', o.easy); return '<tr><td><b>' + k.id + '</b></td><td>' + k.t[0] + '</td>' + b.sc.map(function (x) { return '<td>' + x.a + '</td>'; }).join('') + '</tr>'; }).join('') + '</table><div class="ft"><span>Algebra 3/4 · Quick Check Key</span><span>Version ' + o.seed + (o.easy ? '-S' : '') + '</span></div></section>';
    }).join('');
  }

  /* binder pages */
  function rows(n, c, h) { var s = ''; for (var i = 0; i < n; i++) { s += '<tr style="height:' + h + 'in">'; for (var j = 0; j < c; j++) s += '<td></td>'; s += '</tr>'; } return s; }
  function PARTS() { return [['Prerequisites', IV.groups.filter(function (g) { return !g.slo; })]].concat(['1', '2', '3', '4'].map(function (u) { return ['Unit ' + u, IV.groups.filter(function (g) { return g.slo && g.id[0] === u; })]; })); }
  var EXTRA = [['', 'Quick Checks'], ['', 'Group Plans & Logs']];
  function labels(l) {
    return chunk(l, 30).map(function (q) { return '<section class="pg"><p class="dir">Cut on the lines and tape to the folder tabs.</p><div class="lbs">' + q.map(function (x) { return '<div>' + (x[0] ? '<b>' + x[0] + '</b>' : '') + '<span>' + x[1].replace(/&(?!amp;)/g, '&amp;') + '</span></div>'; }).join('') + '</div></section>'; }).join('');
  }
  function skillLabels(slo) { return IV.skills.filter(function (k) { return /^\d/.test(k.g) === slo; }).map(function (k) { return [k.id.replace('-', ' '), k.t[0]]; }); }
  var BINDER = {
    cover: ['Cover and spines', function () {
      return '<section class="pg"><div class="cv"><h1>Math Intervention Binder</h1><p style="font-size:24px">Algebra 3/4</p><p style="margin-top:14px">Ms. Goodwin</p></div></section>' +
        '<section class="pg"><p class="dir">Cut out the one that fits your binder’s spine.</p>' + [1.6, 1.1, .7].map(function (h) { return '<div class="sp" style="height:' + h + 'in">Math Intervention · Algebra 3/4</div>'; }).join('') + '</section>'; }],
    toc: ['Contents and how to use it', function () {
      return PARTS().map(function (z) { return '<section class="pg"><div class="tt"><h1>Contents: ' + z[0] + '</h1></div><div style="height:14px"></div><div class="toc">' + z[1].map(function (g) { return '<div><h3>' + (g.slo ? '' : g.id + '. ') + g.t[0] + '</h3>' + IV.skills.filter(function (k) { return k.g === g.id; }).map(function (k) { return '<p><b>' + (k.lv ? k.id.split('-')[1] : k.id) + '</b><span>' + k.t[0] + (/–/.test(k.lv) ? ' <small>(Levels ' + k.lv + ')</small>' : '') + '</span></p>'; }).join('') + '</div>'; }).join('') + '</div></section>'; }).join('') +
        '<section class="pg"><div class="tt"><h1>How to Run a Small Group</h1><p>About 15–20 minutes, 2–5 students</p></div><div style="height:12px"></div>' +
        [['Before', ['Give the Quick Check for the unit. The key says which page goes with each missed skill.', 'Group students who missed the same skill.', 'Print the skill page front and back, plus its tutor page.', 'Reusing pages? Put them in sheet protectors and use dry erase markers.']],
         ['During', ['Read the steps and the first examples together.', 'Fill In the Steps: students write, you ask. Use the questions on the tutor page.', 'Practice: each student works alone. Start with two problems, then check them.', 'If most of the group is stuck on the same step, go back to an example.']],
         ['Last 3 minutes', ['Students do the Check without help.', 'Write the score and next step on the log.', 'If they need more, print a new version for next time.']]].map(function (x) { return '<div class="bx"><b>' + x[0] + '</b><ul style="font-size:15px;line-height:1.55">' + x[1].map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</section>'; }],
    tabs: ['Section dividers', function () { return IV.groups.map(function (g) { return '<section class="pg"><div class="cv">' + '<div class="big">' + g.id + '</div><h2 style="margin-top:16px">' + (g.slo ? g.t[0].replace(/^\S+ /, '') : g.t[0]) + '</h2><ul>' + IV.skills.filter(function (k) { return k.g === g.id; }).map(function (k) { return '<li><b>' + (k.lv ? (/–/.test(k.lv) ? 'Levels ' : 'Level ') + k.lv : k.id) + '</b> &nbsp;' + k.t[0] + '</li>'; }).join('') + '</ul></div></section>'; }).join(''); }],
    lab1: ['Folder labels: prerequisites', function () { return labels(skillLabels(false).concat(EXTRA)); }],
    lab2: ['Folder labels: objectives', function () { return labels(skillLabels(true)); }],
    lab3: ['Folder labels: one per section', function () { return labels(IV.groups.map(function (g) { return [g.id, g.slo ? g.t[0].replace(/^\S+ /, '') : g.t[0]]; }).concat(EXTRA)); }],
    box: ['Box label', function () { return '<section class="pg"><div class="cv" style="flex:0 0 4.6in"><h1>Math Interventions</h1><p style="font-size:24px">Algebra 3/4</p><p style="margin-top:14px">Ms. Goodwin</p></div></section>'; }],
    plan: ['Small-group plan and sign-in', function () { return '<section class="pg"><div class="tt"><h1>Small-Group Plan</h1></div><div class="nm">Date <span></span>Period <span class="s"></span>Tutor <span></span></div><div class="nm">Skill <span></span>Version <span class="s"></span></div><table class="log"><tr><th style="width:34%">Student</th><th style="width:16%">Check score</th><th>Got stuck on</th><th style="width:22%">Next step</th></tr>' + rows(8, 4, .76) + '</table><div class="bx" style="height:1.7in;margin-top:12px"><b>Notes</b></div></section>'; }],
    log: ['Student intervention log', function () { return '<section class="pg"><div class="tt"><h1>Student Intervention Log</h1></div><div class="nm">Student <span></span>Period <span class="s"></span></div><div class="nm">Working on <span></span></div><table class="log"><tr><th style="width:12%">Date</th><th style="width:11%">Skill</th><th style="width:14%">Tutor</th><th>What we did</th><th style="width:11%">Check</th><th style="width:24%">Next step</th></tr>' + rows(17, 6, .46) + '</table><p class="dir" style="margin-top:8px">Next step: R = reteach · P = more practice · M = move on</p></section>'; }],
    grid: ['Class skill checklist', function () {
      return PARTS().map(function (z) {
        var gs = z[1].map(function (g) { return g.id; }), un = z[0] !== 'Prerequisites', ks = IV.skills.filter(function (k) { return gs.indexOf(k.g) > -1; });
        return '<section class="pg land"><div class="tt"><h1>Class Skill Checklist: ' + z[0] + '</h1></div><div class="nm" style="margin:7px 0 6px">Period <span class="s"></span>Dates <span class="s"></span><small style="margin-left:auto">/ = needs work &nbsp; X = passed the Check</small></div><table class="log"><tr><th style="width:1.75in">Student</th>' + ks.map(function (k) { return '<th class="c">' + k.id.replace('-', '<br>') + '</th>'; }).join('') + '</tr>' + rows(25, ks.length + 1, un ? .225 : .232) + '</table>' + (un ? '<p class="dir" style="margin:5px 0 0;font-size:11px">L = level. The Contents page lists what each code covers.</p>' : '') + '</section>';
      }).join(''); }]
  };

  function doc(title, body, bar) {
    return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=860"><title>' + esc(title) + '</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@700&family=Lexend:wght@400;600&display=swap"><style>' + PCSS + '</style></head><body>' +
      (bar ? '<div class="bar"><button onclick="window.print()">Print</button><span>' + bar + '</span></div>' : '') + '<div' + (bar ? ' contenteditable="true" spellcheck="false"' : '') + '>' + body + '</div></body></html>';
  }
  function openDoc(title, body) {
    var w = window.open('', '_blank');
    if (!w) { alert('Your browser blocked the new tab. Allow pop-ups for this site and try again.'); return; }
    var n = (body.match(/<section class="pg/g) || []).length;
    w.document.open(); w.document.write(doc(title, body, n + (n === 1 ? ' page' : ' pages') + '. Click any text to change it before printing. Changes here aren\'t saved.')); w.document.close();
  }

  /* ================= the tab ================= */
  var CSS = 'body:has(#ivt) main{max-width:none;padding-left:24px;padding-right:24px}#ivt{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:18px;align-items:start}#ivt>div{min-width:0}#ivt .card{margin:0 0 18px}' +
    '#ivt .opts{display:flex;flex-wrap:wrap;gap:12px 16px;align-items:flex-end}#ivt .opts label{font-size:13px;font-weight:600}#ivt .opts select{display:block;width:auto;margin-top:4px;font-weight:400}#ivt .chk{display:flex;gap:8px;align-items:center;padding:6px 0;font-weight:400!important;font-size:14px!important}#ivt input[type=checkbox]{width:18px;height:18px;flex:none;accent-color:var(--accent)}' +
    '#ivt .gs{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:18px 26px}#ivt .gh{display:flex;gap:8px;align-items:center;font-weight:600;border-bottom:2px solid var(--line);padding-bottom:6px;margin-bottom:4px}#ivt .sk{display:flex;align-items:center;gap:10px;border-radius:8px;padding:0 6px}#ivt .sk.on{background:var(--chip)}#ivt .sk button{font:inherit;font-size:14px;text-align:left;background:none;border:0;padding:8px 0;color:var(--ink);cursor:pointer;flex:1}#ivt .sk button:hover{text-decoration:underline}#ivt .sk button b{display:inline-block;min-width:44px;color:var(--accent)}#ivt button:focus-visible{outline:3px solid #f2c94c;outline-offset:1px}' +
    '#ivt .pv{position:sticky;top:12px}#ivt .pvw{position:relative;overflow:hidden;border:1px solid var(--line);border-radius:10px;background:#e9ecf2}#ivt iframe{border:0;width:860px;height:1200px;transform-origin:0 0;display:block}#ivt .bd{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:0 18px}@media(max-width:900px){#ivt{grid-template-columns:minmax(0,1fr)}body:has(#ivt) main{padding-left:14px;padding-right:14px}#ivt .pv{position:static}}';

  window.InterventionsTab = function (el) {
    if (!document.getElementById('ivcss')) { var st = document.createElement('style'); st.id = 'ivcss'; st.textContent = CSS; document.head.appendChild(st); }
    var o = { seed: newSeed(), easy: false, lang: 'en', key: true }, sel = {}, cur = '1.2-L1', side = 'student', slo = '';
    var SLOS = ['1.1', '1.2', '1.3', '1.4', '1.5', '2.1', '2.2', '2.3', '2.4', '3.1', '3.2', '3.3', '3.4', '4.1', '4.2'];
    var ids = function () { return IV.skills.filter(function (k) { return sel[k.id]; }).map(function (k) { return k.id; }); };
    var langs = function () { return o.lang === 'both' ? ['en', 'es'] : [o.lang]; };
    el.innerHTML = '<div id="ivt"><div>' +
      '<section class="card"><h2>Skill pages</h2><p class="muted">Check the skills your group needs. Each one prints front and back. Click a name to preview it.</p><div class="opts">' +
      '<label>Check skills students need for<select id="ivslo"><option value="">Choose an objective</option>' + SLOS.map(function (s) { return '<option>' + s + '</option>'; }).join('') + '</select></label>' +
      '<label>Numbers<select id="iveasy"><option value="">Regular</option><option value="1">Simpler</option></select></label>' +
      '<label>Language<select id="ivlang"><option value="en">English</option><option value="es">Spanish</option><option value="both">One of each</option></select></label>' +
      '<button class="btn" id="ivnew">New version</button><span class="muted">Version <b id="ivseed"></b></span></div>' +
      '<label class="chk"><input type="checkbox" id="ivkey" checked>Include tutor pages with answer keys</label>' +
      '<div class="actions" style="margin-top:6px"><button class="btn primary" id="ivprint">Print skill pages</button><button class="btn" id="ivquick">Print Quick Check</button><button class="btn small" id="ivall">Check all</button><button class="btn small" id="ivnone">Clear</button></div><div id="ivmsg" role="status"></div></section>' +
      '<section class="card"><h2>Personalized worksheets</h2><p class="muted">Prints a different sheet for every student, based on their quiz scores. Opens in your tracker, where the scores are.</p><div class="actions"><a class="btn primary" id="ivws" href="/go/tracker/" target="_blank" rel="noopener">Open the worksheet maker</a></div></section>' +
      '<section class="card"><div class="gs">' + IV.groups.map(function (g) {
        return '<div><label class="gh"><input type="checkbox" data-g="' + g.id + '">' + (g.slo ? '' : g.id + '. ') + g.t[0].replace(/&/g, '&amp;') + '</label>' + IV.skills.filter(function (k) { return k.g === g.id; }).map(function (k) {
          return '<div class="sk" data-row="' + k.id + '"><input type="checkbox" data-k="' + k.id + '" aria-label="' + esc(k.t[0]) + '"><button data-v="' + k.id + '"><b>' + (k.lv ? 'L' + k.lv : k.id) + '</b> ' + k.t[0].replace(/&/g, '&amp;') + '</button></div>'; }).join('') + '</div>'; }).join('') + '</div></section>' +
      '<section class="card"><h2>Binder pages</h2><p class="muted">These print blank. You can type names in before printing, but they won\'t be saved.</p><div class="bd">' + Object.keys(BINDER).map(function (b) { return '<label class="chk"><input type="checkbox" data-b="' + b + '">' + BINDER[b][0] + '</label>'; }).join('') + '</div><div class="actions"><button class="btn primary" id="ivbind">Print binder pages</button></div><div id="ivbmsg" role="status"></div></section></div>' +
      '<div class="pv"><section class="card"><div class="actions" style="margin:0 0 10px;justify-content:space-between"><h2 id="ivpt" style="margin:0"></h2><span><button class="btn small" data-side="student">Student page</button> <button class="btn small" data-side="key">Tutor page</button></span></div><div class="pvw"><iframe title="Page preview" id="ivf" tabindex="-1"></iframe></div></section></div></div>';
    var q = function (s) { return el.querySelector(s); }, all = function (s) { return Array.prototype.slice.call(el.querySelectorAll(s)); };
    function msg(id, t) { q(id).innerHTML = t ? '<div class="msg info">' + t + '</div>' : ''; }
    function fit() { var f = q('#ivf'); if (!f) return; var w = f.parentNode.clientWidth, z = w / 860; f.style.transform = 'scale(' + z + ')'; f.style.height = (side === 'key' ? 1130 : 2230) + 'px'; f.parentNode.style.height = (side === 'key' ? 1130 : 2230) * z + 'px'; }
    function preview() { var k = by(cur); q('#ivpt').textContent = (k.lv ? k.g + ' L' + k.lv : k.id) + ' ' + k.t[0]; q('#ivf').srcdoc = doc('Preview', side === 'key' ? key(k, o) : sheet(k, o, o.lang === 'es' ? 'es' : 'en')); all('[data-side]').forEach(function (b) { b.classList.toggle('primary', b.dataset.side === side); b.setAttribute('aria-pressed', b.dataset.side === side); }); fit(); }
    function sync() {
      all('[data-k]').forEach(function (c) { c.checked = !!sel[c.dataset.k]; }); all('[data-row]').forEach(function (r) { r.classList.toggle('on', r.dataset.row === cur); });
      all('[data-g]').forEach(function (c) { var ks = IV.skills.filter(function (k) { return k.g === c.dataset.g; }), n = ks.filter(function (k) { return sel[k.id]; }).length; c.checked = n === ks.length; c.indeterminate = n > 0 && n < ks.length; });
      var n = ids().length; q('#ivprint').textContent = n ? 'Print ' + n + (n === 1 ? ' skill' : ' skills') : 'Print skill pages'; q('#ivseed').textContent = o.seed + (o.easy ? '-S' : '');
    }
    el.onchange = function (e) {
      var t = e.target; msg('#ivmsg', ''); msg('#ivbmsg', '');
      if (t.dataset.k) sel[t.dataset.k] = t.checked;
      else if (t.dataset.g) IV.skills.forEach(function (k) { if (k.g === t.dataset.g) sel[k.id] = t.checked; });
      else if (t.id === 'ivslo') { if (!t.value) return; sel = {}; IV.skills.forEach(function (k) { if (k.slo.indexOf(t.value) > -1) sel[k.id] = true; }); }
      else if (t.id === 'iveasy') { o.easy = !!t.value; preview(); } else if (t.id === 'ivlang') { o.lang = t.value; preview(); } else if (t.id === 'ivkey') o.key = t.checked;
      sync();
    };
    el.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return; msg('#ivmsg', ''); msg('#ivbmsg', '');
      if (b.dataset.v) { cur = b.dataset.v; sync(); preview(); if (window.innerWidth <= 900) q('.pv').scrollIntoView({ behavior: 'smooth' }); }
      else if (b.dataset.side) { side = b.dataset.side; preview(); }
      else if (b.id === 'ivnew') { o.seed = newSeed(); sync(); preview(); }
      else if (b.id === 'ivall') { IV.skills.forEach(function (k) { sel[k.id] = true; }); sync(); }
      else if (b.id === 'ivnone') { sel = {}; q('#ivslo').value = ''; sync(); }
      else if (b.id === 'ivprint' || b.id === 'ivquick') {
        var l = ids(); if (!l.length) return msg('#ivmsg', 'Check at least one skill first.');
        if (b.id === 'ivquick') openDoc('Quick Check ' + o.seed, langs().map(function (L) { return quick(l, o, L); }).join('') + (o.key ? quickKey(l, o) : ''));
        else openDoc('Intervention pages ' + o.seed, l.map(function (id) { var k = by(id); return langs().map(function (L) { return sheet(k, o, L); }).join(''); }).join('') + (o.key ? l.map(function (id) { return key(by(id), o); }).join('') : ''));
      }
      else if (b.id === 'ivbind') { var bs = all('[data-b]').filter(function (c) { return c.checked; }); if (!bs.length) return msg('#ivbmsg', 'Check at least one page first.'); openDoc('Binder pages', bs.map(function (c) { return BINDER[c.dataset.b][1](); }).join('')); }
    };
    fetch('/go/links.json').then(function (r) { return r.json(); }).then(function (d) { var u = (d.tracker || d.checklist || {}).url; if (u && q('#ivws')) q('#ivws').href = u + '?tab=worksheets'; }).catch(function () {});
    window.addEventListener('resize', fit); sync(); preview();
    return { destroy: function () { window.removeEventListener('resize', fit); el.onchange = el.onclick = null; } };
  };
  window.IVT = { prob: prob, sheet: sheet, key: key, quick: quick, quickKey: quickKey, BINDER: BINDER, doc: doc };
})();
