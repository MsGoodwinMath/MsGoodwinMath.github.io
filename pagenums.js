/* Notebook page numbers after the unit dividers were added (Dec 30, 2026).
   The Unit 2 divider took pages 40-41 and the Unit 4 divider took 94-95, so notes from 2.1 on moved:
     old 40-91  -> +2   (2.1 starts on 42, 3.1 on 58)
     old 92-111 -> +4   (4.1 starts on 96)
   Spread IDs (like "56-57" in links, file names and saved ink) keep the OLD numbers forever, so links in
   Canvas and ink keep working. Only what people see is changed, here. Pages 1-39 and 160+ did not move.
   Database lessons: pv:2 = "pages" already uses the new numbers; nv:2 = the lesson file itself does. */
(function () {
  'use strict';
  var A = /^(\d{1,3})(?:\s*[–—-]\s*(\d{1,3}))?$/;
  function shift(n) { n = +n; return n >= 40 && n <= 91 ? n + 2 : n >= 92 && n <= 111 ? n + 4 : n; }
  function back(n) { n = +n; return n === 40 || n === 41 || n === 94 || n === 95 ? null : n >= 42 && n <= 93 ? n - 2 : n >= 96 && n <= 115 ? n - 4 : n; }
  /* "56–57" -> "58–59"; anything that isn't just page numbers comes back unchanged */
  function range(s) { var m = String(s == null ? '' : s).trim().match(A); return m ? shift(m[1]) + (m[2] ? '–' + shift(m[2]) : '') : s; }
  /* page mentions inside text: "p. 56", "pp. 56–57", "pages 56-70", "pages 68 and 69" */
  function text(s) {
    return String(s == null ? '' : s).replace(/\b(pp?\.|pages?)((?:\s|&nbsp;)*)(\d{1,3})(?:(\s*(?:[–—-]|&ndash;|and|or|to|through)\s*)(\d{1,3}))?(?![\d%])/gi, function (m, w, sp, a, mid, b) {
      return w + sp + shift(a) + (b ? mid + shift(b) : '');
    });
  }
  /* the numbers to show for a spread ID, and the ID for the numbers printed on a page (null = a divider) */
  function label(id) { return A.test(String(id)) ? range(id) : null; }
  function idFor(pages) {
    var m = String(pages).trim().match(A); if (!m) return String(pages);
    var a = back(m[1]), b = m[2] ? back(m[2]) : 0;
    return a === null || b === null ? null : a + (m[2] ? '-' + b : '');
  }
  function spreads(c) {
    ((c && c.spreads) || []).forEach(function (s) {
      var l = label(s.id), m = String(s.id).match(A); if (!l) return;
      s.label = l;
      // video buttons named for an old page of this spread ("p. 43")
      if (Array.isArray(s.videos) && shift(m[1]) !== +m[1]) s.videos = s.videos.map(function (v) {
        var n = String((v && v.label) || '').match(/\d{1,3}/);
        if (!n || +n[0] < +m[1] || +n[0] > +(m[2] || m[1])) return v;
        var o = {}; Object.keys(v).forEach(function (k) { o[k] = v[k]; }); o.label = text(v.label); return o;
      });
    });
    return c;
  }
  function pages(e) { return e && e.pv === 2 ? e.pages : range(e && e.pages); }
  /* one plan row of the pacing guide */
  function row(r) { if (r) ['plan', 'note'].forEach(function (k) { if (r[k]) r[k] = text(r[k]); }); return r; }
  window.NBPages = { shift: shift, range: range, text: text, label: label, idFor: idFor, spreads: spreads, pages: pages, row: row };
})();
