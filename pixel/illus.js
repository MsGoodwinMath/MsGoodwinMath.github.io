/* Soft flat illustrations for the command center, start page, and resource hub.
   Same names as pixel/icons.js, so a tile's icon name works with either set.
   Illus.svg(name) returns an <svg>. To add one, add a function to ART that returns SVG shapes
   drawn on a 64 x 64 canvas. */
(function () {
  'use strict';

  var K = '#5a6080'; // soft outline
  function shadow(rx) { return '<ellipse cx="32" cy="58.5" rx="' + (rx || 20) + '" ry="3" fill="#2c2f3d" opacity=".09" stroke="none"/>'; }
  function spark(x, y, s, c) {
    s = s || 3;
    return '<path d="M' + x + ' ' + (y - s) + 'Q' + x + ' ' + y + ' ' + (x + s) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + s) +
      'Q' + x + ' ' + y + ' ' + (x - s) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - s) + 'Z" fill="' + (c || '#f2bf5a') + '" stroke="none"/>';
  }

  var ART = {
    notebook: function () {
      return shadow(19) +
        '<rect x="15" y="8" width="34" height="46" rx="5" fill="#8fb8ec"/>' +
        '<rect x="15" y="8" width="9" height="46" rx="4" fill="#6f9fe0"/>' +
        '<rect x="28" y="16" width="16" height="9" rx="2.5" fill="#fff"/>' +
        '<path d="M31 19.5h10M31 22h7" stroke-width="1.5"/>' +
        '<path d="M28 33h15M28 38h15M28 43h10" stroke="#fff" stroke-width="2"/>' +
        '<path d="M12 14h7M12 22h7M12 30h7M12 38h7M12 46h7" stroke-width="2.5"/>' +
        '<path d="M44 10v10l3-2 3 2V8" fill="#f6a3a3" stroke-width="1.5"/>';
    },
    clapper: function () {
      return shadow(21) +
        '<rect x="11" y="24" width="42" height="30" rx="4" fill="#f8b9cf"/>' +
        '<path d="M11 24h42v7H11z" fill="#4a4f6a"/>' +
        '<path d="M18 24l-5 7M28 24l-5 7M38 24l-5 7M48 24l-5 7" stroke="#fff" stroke-width="2.5"/>' +
        '<g transform="rotate(-14 11 21)"><rect x="11" y="14" width="42" height="7" rx="2" fill="#4a4f6a"/>' +
        '<path d="M18 14l-4 7M28 14l-4 7M38 14l-4 7M48 14l-4 7" stroke="#fff" stroke-width="2.5"/></g>' +
        '<path d="M28 37v11l9-5.5z" fill="#fff"/>';
    },
    checklist: function () {
      return shadow(18) +
        '<rect x="14" y="10" width="36" height="45" rx="5" fill="#c99260"/>' +
        '<rect x="18" y="15" width="28" height="36" rx="3" fill="#fff"/>' +
        '<rect x="24" y="7" width="16" height="8" rx="3" fill="#ffe596"/>' +
        '<path d="M21.5 24l2.5 2.5 4-4.5M21.5 33l2.5 2.5 4-4.5" stroke="#58bba5" stroke-width="2.5"/>' +
        '<rect x="21.5" y="40" width="6" height="6" rx="1.5" fill="#fff" stroke-width="1.5"/>' +
        '<path d="M31 25h11M31 34h11M31 43h8" stroke="#c4cad8" stroke-width="2.5"/>';
    },
    bell: function () {
      return shadow(16) +
        '<path d="M32 10c-9 0-14 7-14 16v10l-5 8h38l-5-8V26c0-9-5-16-14-16z" fill="#ffd97a"/>' +
        '<path d="M24 24c0-5 3-8 7-9" stroke="#fff" stroke-width="2.5" fill="none"/>' +
        '<rect x="12" y="43" width="40" height="5" rx="2.5" fill="#f2bf5a"/>' +
        '<circle cx="32" cy="52" r="4" fill="#f2bf5a"/>' +
        '<circle cx="32" cy="9" r="2.5" fill="#f2bf5a"/>' +
        '<path d="M8 22c-2 4-2 8 0 12M56 22c2 4 2 8 0 12" stroke="#ec9b5e" stroke-width="2" fill="none"/>';
    },
    scroll: function () {
      return shadow(19) +
        '<path d="M18 12h28v36a6 6 0 0 1-6 6H18z" fill="#fff4d6"/>' +
        '<rect x="12" y="8" width="38" height="8" rx="4" fill="#ecc394"/>' +
        '<rect x="12" y="46" width="34" height="8" rx="4" fill="#ecc394"/>' +
        '<path d="M24 23h16M24 29h16M24 35h12" stroke="#c99260" stroke-width="2"/>' +
        '<circle cx="42" cy="41" r="4" fill="#f6a3a3"/>';
    },
    target: function () {
      return shadow(18) +
        '<circle cx="30" cy="34" r="20" fill="#fff"/>' +
        '<circle cx="30" cy="34" r="15" fill="#f6a3a3"/>' +
        '<circle cx="30" cy="34" r="10" fill="#fff"/>' +
        '<circle cx="30" cy="34" r="5" fill="#e07272"/>' +
        '<path d="M30 34L49 15" stroke-width="2.5"/>' +
        '<path d="M49 15l1-7 4 4zM49 15l7-1-4-4z" fill="#a088e0" stroke-width="1.5"/>';
    },
    globe: function () {
      return shadow(15) +
        '<path d="M14 30a18 18 0 0 0 36 0" fill="none" stroke-width="2.5"/>' +
        '<circle cx="32" cy="29" r="15" fill="#a9cdf5"/>' +
        '<path d="M22 20c4-1 6 2 5 5s3 4 2 7-5 2-7 0-3-6-2-9z" fill="#9fd78f"/>' +
        '<path d="M36 17c3 0 6 2 6 5s-3 3-4 6 2 6-1 8-4-2-4-5 0-5-1-8 2-6 4-6z" fill="#9fd78f"/>' +
        '<path d="M32 47v6M24 54h16" stroke-width="2.5"/>' +
        '<path d="M26 20a10 10 0 0 1 6-3" stroke="#fff" stroke-width="2" fill="none"/>';
    },
    note: function () {
      return shadow(16) +
        '<path d="M26 44V16l22-5v28" fill="none" stroke-width="3"/>' +
        '<path d="M26 16l22-5v7l-22 5z" fill="#a088e0"/>' +
        '<ellipse cx="20.5" cy="45" rx="6.5" ry="5" fill="#d3c1f5"/>' +
        '<ellipse cx="42.5" cy="40" rx="6.5" ry="5" fill="#d3c1f5"/>' +
        spark(12, 22, 3.5, '#f8b9cf') + spark(54, 50, 3, '#ffd97a');
    },
    chat: function () {
      return shadow(19) +
        '<path d="M8 14h30a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5H20l-7 6v-6H8a5 5 0 0 1-5-5V19a5 5 0 0 1 5-5z" fill="#ade6d8" transform="translate(2 0)"/>' +
        '<path d="M30 28h22a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5h-2v6l-7-6H30a5 5 0 0 1-5-5V33a5 5 0 0 1 5-5z" fill="#f8b9cf"/>' +
        '<circle cx="17" cy="25.5" r="2" fill="#5a6080" stroke="none"/><circle cx="24" cy="25.5" r="2" fill="#5a6080" stroke="none"/><circle cx="31" cy="25.5" r="2" fill="#5a6080" stroke="none"/>' +
        '<path d="M34 37c2 3 7 3 9 0" fill="none" stroke-width="2"/>';
    },
    house: function () {
      return shadow(20) +
        '<rect x="40" y="11" width="6" height="12" fill="#e07272"/>' +
        '<path d="M15 30v24h34V30" fill="#fff4d6"/>' +
        '<path d="M9 32L32 12l23 20" fill="#f6a3a3"/>' +
        '<path d="M9 32L32 12l23 20" fill="none" stroke-width="2.5"/>' +
        '<rect x="27" y="39" width="10" height="15" rx="2" fill="#c99260"/>' +
        '<circle cx="34.5" cy="47" r="1" fill="#5a6080" stroke="none"/>' +
        '<rect x="18" y="36" width="7" height="7" rx="1.5" fill="#a9cdf5"/>' +
        '<rect x="40" y="36" width="7" height="7" rx="1.5" fill="#a9cdf5"/>' +
        '<path d="M52 54c0-4 4-4 4-8 0 4 4 4 4 8" fill="#9fd78f" stroke-width="1.5"/>';
    },
    calendar: function () {
      return shadow(19) +
        '<rect x="11" y="13" width="42" height="41" rx="6" fill="#fff"/>' +
        '<path d="M11 19a6 6 0 0 1 6-6h30a6 6 0 0 1 6 6v6H11z" fill="#ec9b5e"/>' +
        '<path d="M21 9v8M43 9v8" stroke-width="3"/>' +
        '<g fill="#e3e6ee" stroke="none"><rect x="16" y="30" width="6" height="5" rx="1.5"/><rect x="25" y="30" width="6" height="5" rx="1.5"/><rect x="43" y="30" width="6" height="5" rx="1.5"/>' +
        '<rect x="16" y="39" width="6" height="5" rx="1.5"/><rect x="25" y="39" width="6" height="5" rx="1.5"/><rect x="34" y="39" width="6" height="5" rx="1.5"/><rect x="43" y="39" width="6" height="5" rx="1.5"/>' +
        '<rect x="16" y="47" width="6" height="4" rx="1.5"/><rect x="25" y="47" width="6" height="4" rx="1.5"/></g>' +
        '<rect x="33" y="29" width="8" height="7" rx="2" fill="#f8b9cf"/>';
    },
    bars: function () {
      return shadow(20) +
        '<rect x="10" y="10" width="44" height="44" rx="6" fill="#fff"/>' +
        '<rect x="17" y="34" width="7" height="14" rx="2" fill="#a9cdf5"/>' +
        '<rect x="28.5" y="24" width="7" height="24" rx="2" fill="#ade6d8"/>' +
        '<rect x="40" y="16" width="7" height="32" rx="2" fill="#f8b9cf"/>' +
        '<path d="M15 48h34" stroke-width="2"/>';
    },
    mic: function () {
      return shadow(14) +
        '<rect x="24" y="8" width="16" height="28" rx="8" fill="#d3c1f5"/>' +
        '<path d="M24 18h6M24 24h6M34 18h6M34 24h6" stroke="#a088e0" stroke-width="2"/>' +
        '<path d="M18 28a14 14 0 0 0 28 0" fill="none" stroke-width="2.5"/>' +
        '<path d="M32 42v10M24 53h16" stroke-width="2.5"/>' +
        '<path d="M27 13a5 5 0 0 1 3-2" stroke="#fff" stroke-width="2" fill="none"/>';
    },
    link: function () {
      return shadow(19) +
        '<rect x="7" y="25" width="28" height="14" rx="7" fill="none" stroke="#6f9fe0" stroke-width="7" transform="rotate(-30 21 32)"/>' +
        '<rect x="29" y="25" width="28" height="14" rx="7" fill="none" stroke="#58bba5" stroke-width="7" transform="rotate(-30 43 32)"/>' +
        '<rect x="7" y="25" width="28" height="14" rx="7" fill="none" stroke="#a9cdf5" stroke-width="3.5" transform="rotate(-30 21 32)"/>' +
        '<rect x="29" y="25" width="28" height="14" rx="7" fill="none" stroke="#ade6d8" stroke-width="3.5" transform="rotate(-30 43 32)"/>';
    },
    printer: function () {
      return shadow(21) +
        '<rect x="19" y="8" width="26" height="16" rx="2" fill="#fff"/>' +
        '<rect x="9" y="22" width="46" height="22" rx="6" fill="#c4cad8"/>' +
        '<circle cx="47" cy="29" r="2" fill="#6dbb72" stroke="none"/>' +
        '<rect x="17" y="36" width="30" height="5" rx="2" fill="#5a6080"/>' +
        '<path d="M19 38h26v16H19z" fill="#fff"/>' +
        '<path d="M24 44h16M24 49h11" stroke="#a9cdf5" stroke-width="2"/>';
    },
    bulb: function () {
      return shadow(12) +
        '<circle cx="32" cy="25" r="17" fill="#fff4c2" stroke="none"/>' +
        '<path d="M32 11a13 13 0 0 0-8 23c2 2 3 4 3 7h10c0-3 1-5 3-7a13 13 0 0 0-8-23z" fill="#ffe596"/>' +
        '<path d="M29 41v-8l3 3 3-3v8" fill="none" stroke="#ec9b5e" stroke-width="1.75"/>' +
        '<rect x="26.5" y="41" width="11" height="9" rx="2.5" fill="#c4cad8"/>' +
        '<path d="M26.5 45.5h11" stroke-width="1.5"/>' +
        '<path d="M26 18a7 7 0 0 1 5-3" stroke="#fff" stroke-width="2.5" fill="none"/>' +
        '<path d="M32 3v3M12 12l2 2M52 12l-2 2M6 27h3M55 27h3" stroke="#f2bf5a" stroke-width="2.5"/>';
    },
    star: function () {
      return shadow(17) +
        '<path d="M32 7l7 15 16 2-12 11 3 16-14-8-14 8 3-16L9 24l16-2z" fill="#ffd97a"/>' +
        '<circle cx="27" cy="30" r="1.8" fill="#5a6080" stroke="none"/><circle cx="37" cy="30" r="1.8" fill="#5a6080" stroke="none"/>' +
        '<path d="M29 35c2 2 4 2 6 0" fill="none" stroke-width="1.75"/>' +
        '<circle cx="23.5" cy="34" r="2" fill="#f8b9cf" stroke="none"/><circle cx="40.5" cy="34" r="2" fill="#f8b9cf" stroke="none"/>' +
        spark(54, 10, 3.5, '#a9cdf5') + spark(10, 48, 3, '#f8b9cf');
    },
    page: function () {
      return shadow(21) +
        '<rect x="8" y="11" width="48" height="40" rx="6" fill="#fff"/>' +
        '<path d="M8 17a6 6 0 0 1 6-6h36a6 6 0 0 1 6 6v3H8z" fill="#d3c1f5"/>' +
        '<circle cx="14" cy="16" r="1.6" fill="#e07272" stroke="none"/><circle cx="19" cy="16" r="1.6" fill="#f2bf5a" stroke="none"/><circle cx="24" cy="16" r="1.6" fill="#6dbb72" stroke="none"/>' +
        '<rect x="13" y="25" width="38" height="8" rx="2" fill="#a9cdf5" stroke="none"/>' +
        '<rect x="13" y="25" width="3" height="8" fill="#6f9fe0" stroke="none"/>' +
        '<path d="M14 39h22M14 44h16" stroke="#c4cad8" stroke-width="2.5"/>' +
        '<rect x="40" y="38" width="11" height="8" rx="2" fill="#ffe596"/>';
    },
    pencil: function () {
      return shadow(18) +
        '<g transform="rotate(45 32 32)">' +
        '<rect x="26" y="4" width="12" height="9" rx="3" fill="#f8b9cf"/>' +
        '<rect x="26" y="12" width="12" height="5" fill="#c4cad8"/>' +
        '<path d="M26 17h12v26H26z" fill="#ffd97a"/>' +
        '<path d="M30 17v26M34 17v26" stroke="#f2bf5a" stroke-width="1.5"/>' +
        '<path d="M26 43h12l-6 12z" fill="#ecc394"/>' +
        '<path d="M30 51h4l-2 4z" fill="#5a6080"/></g>' +
        '<path d="M8 52c4-3 7 2 11-1" fill="none" stroke="#a9cdf5" stroke-width="2"/>';
    },
    gear: function () {
      function cog(cx, cy, r, teeth, fill) {
        var d = '', i, n = teeth * 2, a;
        for (i = 0; i < n; i++) {
          var rr = i % 2 ? r * 0.78 : r;
          a = (i / n) * Math.PI * 2;
          var a2 = ((i + 1) / n) * Math.PI * 2;
          d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1) +
            'L' + (cx + rr * Math.cos(a2 - 0.08)).toFixed(1) + ' ' + (cy + rr * Math.sin(a2 - 0.08)).toFixed(1);
        }
        return '<path d="' + d + 'Z" fill="' + fill + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.32).toFixed(1) + '" fill="#fff"/>';
      }
      return shadow(20) + cog(24, 28, 16, 8, '#c4cad8') + cog(44, 44, 11, 7, '#ade6d8');
    },
    video: function () {
      return shadow(19) +
        '<rect x="9" y="13" width="46" height="32" rx="8" fill="#f6a3a3"/>' +
        '<rect x="14" y="18" width="36" height="22" rx="4" fill="#fff4f6"/>' +
        '<path d="M28 23v12l10-6z" fill="#e07272"/>' +
        '<path d="M24 51h16M32 45v6" stroke-width="2.5"/>';
    },
    code: function () {
      return shadow(21) +
        '<rect x="8" y="11" width="48" height="40" rx="6" fill="#4a4f6a"/>' +
        '<circle cx="14" cy="17" r="1.6" fill="#f6a3a3" stroke="none"/><circle cx="19" cy="17" r="1.6" fill="#ffe596" stroke="none"/><circle cx="24" cy="17" r="1.6" fill="#b5e3a8" stroke="none"/>' +
        '<path d="M22 29l-6 5 6 5M42 29l6 5-6 5" fill="none" stroke="#ade6d8" stroke-width="3"/>' +
        '<path d="M35 26l-6 16" stroke="#f8b9cf" stroke-width="3"/>';
    },
    calc: function () {
      return shadow(16) +
        '<rect x="15" y="7" width="34" height="48" rx="6" fill="#ade6d8"/>' +
        '<rect x="20" y="12" width="24" height="10" rx="2" fill="#f4fffb"/>' +
        '<path d="M34 17h6" stroke-width="2"/>' +
        '<g stroke="none"><rect x="20" y="27" width="6" height="5" rx="1.5" fill="#fff"/><rect x="29" y="27" width="6" height="5" rx="1.5" fill="#fff"/><rect x="38" y="27" width="6" height="5" rx="1.5" fill="#f8b9cf"/>' +
        '<rect x="20" y="35" width="6" height="5" rx="1.5" fill="#fff"/><rect x="29" y="35" width="6" height="5" rx="1.5" fill="#fff"/><rect x="38" y="35" width="6" height="5" rx="1.5" fill="#f8b9cf"/>' +
        '<rect x="20" y="43" width="6" height="5" rx="1.5" fill="#fff"/><rect x="29" y="43" width="6" height="5" rx="1.5" fill="#fff"/><rect x="38" y="43" width="6" height="5" rx="1.5" fill="#ffd97a"/></g>';
    },
    monitor: function () {
      return shadow(19) +
        '<rect x="7" y="10" width="50" height="34" rx="5" fill="#c4cad8"/>' +
        '<rect x="11" y="14" width="42" height="26" rx="2.5" fill="#dcecfb"/>' +
        '<path d="M11 33l10-8 8 6 9-9 15 11v4a2.5 2.5 0 0 1-2.5 2.5h-37A2.5 2.5 0 0 1 11 37z" fill="#b5e3a8" stroke="none"/>' +
        '<circle cx="44" cy="20" r="3" fill="#ffd97a" stroke="none"/>' +
        '<path d="M28 44l-2 8h12l-2-8" fill="#c4cad8"/><path d="M21 53h22" stroke-width="2.5"/>';
    },
    palette: function () {
      return shadow(20) +
        '<path d="M32 9c13 0 23 9 23 20 0 7-5 9-10 8-4-1-6 2-5 6 2 6-3 10-9 10-12 0-21-10-21-22S19 9 32 9z" fill="#fff4d6"/>' +
        '<circle cx="21" cy="26" r="4" fill="#f6a3a3"/><circle cx="29" cy="18" r="4" fill="#ffd97a"/>' +
        '<circle cx="40" cy="18" r="4" fill="#a9cdf5"/><circle cx="20" cy="37" r="4" fill="#b5e3a8"/>' +
        '<path d="M58 8L42 30" stroke="#c99260" stroke-width="3.5"/><path d="M44 27l-4 7 6-4z" fill="#d3c1f5"/>';
    },
    folder: function () {
      return shadow(21) +
        '<path d="M8 17a4 4 0 0 1 4-4h12l5 5h23a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#f2bf5a"/>' +
        '<rect x="14" y="20" width="34" height="14" rx="2" fill="#fff"/>' +
        '<path d="M8 28a4 4 0 0 1 4-4h40a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#ffd97a"/>';
    },
    heart: function () {
      return shadow(16) +
        '<path d="M32 52S9 38 9 23c0-7 5-12 11-12 5 0 9 3 12 7 3-4 7-7 12-7 6 0 11 5 11 12 0 15-23 29-23 29z" fill="#f8b9cf"/>' +
        '<path d="M17 21a5 5 0 0 1 5-4" stroke="#fff" stroke-width="3" fill="none"/>' +
        spark(54, 46, 3.5, '#ffd97a');
    },
    plus: function () {
      return shadow(15) +
        '<circle cx="32" cy="31" r="20" fill="#fff4d6" stroke-dasharray="4 4"/>' +
        '<path d="M32 22v18M23 31h18" stroke="#ec9b5e" stroke-width="4"/>';
    },
    mail: function () {
      return shadow(21) +
        '<rect x="8" y="16" width="48" height="34" rx="5" fill="#fff"/>' +
        '<path d="M9 19l23 17 23-17" fill="none" stroke-width="2.5"/>' +
        '<path d="M44 12l4 4 6-7" fill="none" stroke="#6dbb72" stroke-width="2.5"/>' +
        '<path d="M32 36c-3-3-7-2-7 1s7 7 7 7 7-4 7-7-4-4-7-1z" fill="#f6a3a3" stroke-width="1.5"/>';
    }
  };

  function svg(name, opts) {
    opts = opts || {};
    var f = ART[name] || ART.star;
    return '<svg class="' + (opts.cls || 'ill') + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
      '<g stroke="' + K + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' + f() + '</g></svg>';
  }

  window.Illus = { svg: svg, names: Object.keys(ART) };
})();
