/* Pixel icons for the command center and start page.
   Each icon is a grid of letters; each letter is a color below ("." = empty).
   To add an icon, add a grid to ICONS and use its name in a tile. */
(function () {
  'use strict';

  var C = {
    k: '#4a4f6a', // soft outline
    w: '#ffffff',
    s: '#e3e6ee', S: '#a9afc2',
    b: '#a9cdf5', B: '#6f9fe0',
    p: '#f8b9cf', P: '#e58bab',
    y: '#ffe596', Y: '#f2bf5a',
    g: '#b5e3a8', G: '#6dbb72',
    m: '#ade6d8', M: '#58bba5',
    u: '#d3c1f5', U: '#a088e0',
    o: '#ffcb9c', O: '#ec9b5e',
    r: '#f6a3a3', R: '#e07272',
    t: '#ecc394', T: '#c99260',
    n: '#9a6b47', e: '#2c2f3d'
  };

  var ICONS = {
    notebook: [
      '..kkkkkkkk..',
      '.kkBBBBBBBk.',
      'kwkBbbbbbBk.',
      '.kkBbwwwbBk.',
      'kwkBbbbbbBk.',
      '.kkBbwwbbBk.',
      'kwkBbbbbbBk.',
      '.kkBbbbbbBk.',
      'kwkBbbbbbBk.',
      '.kkBBBBBBBk.',
      '..kkkkkkkk..'
    ],
    clapper: [
      'kkkkkkkkkkkk',
      'kwkkwkkwkkwk',
      'kkkkkkkkkkkk',
      'kppppppppppk',
      'kppppwpppppk',
      'kppppwwppppk',
      'kppppwwwpppk',
      'kppppwwppppk',
      'kppppwpppppk',
      'kPPPPPPPPPPk',
      '.kkkkkkkkkk.'
    ],
    checklist: [
      '....kkkk....',
      '..kkkYYkkk..',
      '.kwwwwwwwwk.',
      '.kwwwMwwwwk.',
      '.kwMMwSSSwk.',
      '.kwwwwwwwwk.',
      '.kwwwMwwwwk.',
      '.kwMMwSSSwk.',
      '.kwwwwwwwwk.',
      '.kwwwwSSSwk.',
      '.kkkkkkkkkk.'
    ],
    scroll: [
      '.kkkkkkkkk..',
      'kttkyyyyyyk.',
      'kTtkySSSyyk.',
      '.kkkyyyyyyk.',
      '...kySSSSyk.',
      '...kyyyyyyk.',
      '...kySSSyyk.',
      '...kyyyyyyk.',
      '..kkkkkkkkkk',
      '..kyyyyyyTtk',
      '..kkkkkkkkk.'
    ],
    target: [
      '...kkkkkk...',
      '..kRRRRRRk..',
      '.kRRwwwwRRk.',
      'kRRwrrrrwRRk',
      'kRwrrkkrrwRk',
      'kRwrkyykrwRk',
      'kRwrkyykrwRk',
      'kRwrrkkrrwRk',
      'kRRwrrrrwRRk',
      '.kRRwwwwRRk.',
      '..kRRRRRRk..',
      '...kkkkkk...'
    ],
    bell: [
      '.....kk.....',
      '....kyyk....',
      '...kyyyyk...',
      '..kyywyyyk..',
      '..kyywyyyk..',
      '..kyyyyyyk..',
      '.kyyyyyyyyk.',
      'kYYYYYYYYYYk',
      '.kkkkkkkkkk.',
      '.....kk.....',
      '....kYYk....',
      '.....kk.....'
    ],
    note: [
      '....kk......',
      '....kUk.....',
      '....kUUk....',
      '....kUkUk...',
      '....kUk.k...',
      '....kUk.....',
      '..kkkUk.....',
      '.kuuuUk.....',
      '.kuuuuk.....',
      '..kkkk......'
    ],
    chat: [
      '.kkkkkkkkkk.',
      'kmmmmmmmmmmk',
      'kmwwwwwwwwmk',
      'kmmmmmmmmmmk',
      'kmwwwwwwmmmk',
      'kmmmmmmmmmmk',
      '.kkkMkkkkkk.',
      '...kMk......',
      '...kk.......'
    ],
    house: [
      '.....kk.....',
      '....kOOk....',
      '...kOOOOk...',
      '..kOOOOOOk..',
      '.kOOOOOOOOk.',
      'kkkkkkkkkkkk',
      '.kttttttttk.',
      '.ktbbttnntk.',
      '.ktbbttnntk.',
      '.kttttttntk.',
      '.kkkkkkkkkk.'
    ],
    calendar: [
      '...k....k...',
      '.kkkkkkkkkk.',
      '.kRRRRRRRRk.',
      '.kkkkkkkkkk.',
      '.kwSwSwSwSk.',
      '.kwwwwwwwwk.',
      '.kwSwSwSwwk.',
      '.kwwwwwwwwk.',
      '.kwSwSwMMwk.',
      '.kwwwwwMMwk.',
      '.kkkkkkkkkk.'
    ],
    mic: [
      '....kkkk....',
      '...kpppPk...',
      '...kpwpPk...',
      '...kpppPk...',
      '...kpppPk...',
      '..k.kkkk.k..',
      '..kk....kk..',
      '...kk..kk...',
      '.....kk.....',
      '.....kk.....',
      '...kkkkkk...'
    ],
    link: [
      '.kkkk..kkkk.',
      'kmmmmkkmmmmk',
      'kmk.kMMk.kmk',
      'kmmmmkkmmmmk',
      '.kkkk..kkkk.'
    ],
    printer: [
      '...kkkkkk...',
      '...kwwwwk...',
      '...kwSSwk...',
      '.kkkkkkkkkk.',
      'kssssssssssk',
      'kssssssssGsk',
      'kSSSSSSSSSSk',
      'kSkwwwwwwkSk',
      '.kkwSSSSwkk.',
      '...kwwwwk...',
      '...kkkkkk...'
    ],
    bulb: [
      '...kkkkk...',
      '..kyyyyyk..',
      '.kyywyyyyk.',
      '.kywyyyyyk.',
      '.kyyyyyyyk.',
      '..kyyyyyk..',
      '...kyyyk...',
      '...kSSSk...',
      '...kSSSk...',
      '....kkk....'
    ],
    star: [
      '.....kk.....',
      '....kyyk....',
      '....kyyk....',
      'kkkkkyykkkkk',
      'kyyyyyyyyyyk',
      '.kyyyyyyyyk.',
      '..kyyyyyyk..',
      '..kyykkyyk..',
      '.kyyk..kyyk.',
      '.kkk....kkk.'
    ],
    page: [
      '.kkkkkkkkkk.',
      'kwwwwwwwwwwk',
      'kBbbbbbbbbwk',
      'kwwwwwwwwwwk',
      'kwSSSSSSSwwk',
      'kwSSSSSwwwwk',
      'kwwwwwwwwwwk',
      'kwYyyyyyyywk',
      'kwYyyyyyyywk',
      'kwwwwwwwwwwk',
      '.kkkkkkkkkk.'
    ],
    pencil: [
      '........kkk.',
      '.......kppk.',
      '......kyykk.',
      '.....kyyyk..',
      '....kyyyk...',
      '...kyyyk....',
      '..kyyyk.....',
      '.ktyyk......',
      '.kttk.......',
      '.kkk........'
    ],
    gear: [
      '....kkkk....',
      '.kk.kSSk.kk.',
      '.kSkkSSkkSk.',
      '..kSSSSSSk..',
      'kkkSSkkSSkkk',
      'kSSSk..kSSSk',
      'kSSSk..kSSSk',
      'kkkSSkkSSkkk',
      '..kSSSSSSk..',
      '.kSkkSSkkSk.',
      '.kk.kSSk.kk.',
      '....kkkk....'
    ],
    video: [
      '.kkkkkkkkkk.',
      'kRRRRRRRRRRk',
      'kRRRRwRRRRRk',
      'kRRRRwwRRRRk',
      'kRRRRwwwRRRk',
      'kRRRRwwRRRRk',
      'kRRRRwRRRRRk',
      'kRRRRRRRRRRk',
      '.kkkkkkkkkk.'
    ],
    code: [
      '.kkkkkkkkkk.',
      'kSSSSSSSSSSk',
      'kSRSYSGSSSSk',
      'kkkkkkkkkkkk',
      'kwwwwwwwwwwk',
      'kwwkwwwwkwwk',
      'kwkwwwwwwkwk',
      'kwwkwwwwkwwk',
      'kwwwwwwwwwwk',
      '.kkkkkkkkkk.'
    ],
    bars: [
      '........kkk.',
      '........kMk.',
      '....kkk.kMk.',
      '....kBk.kMk.',
      'kkk.kBk.kMk.',
      'kPk.kBk.kMk.',
      'kPk.kBk.kMk.',
      'kkkkkkkkkkkk'
    ],
    mail: [
      '.kkkkkkkkkk.',
      'kkwwwwwwwwkk',
      'kwkwwwwwwkwk',
      'kwwkwwwwkwwk',
      'kwwwkkkkwwwk',
      'kwwwwwwwwwwk',
      '.kkkkkkkkkk.'
    ],
    calc: [
      '.kkkkkkkk.',
      'kmmmmmmmmk',
      'kmwwwwwwmk',
      'kmmmmmmmmk',
      'kmSmSmSmmk',
      'kmmmmmmmmk',
      'kmSmSmSmmk',
      'kmmmmmmmmk',
      'kmSmSmPPmk',
      '.kkkkkkkk.'
    ],
    monitor: [
      '.kkkkkkkkkk.',
      'kbbbbbbbbbbk',
      'kbwwbbbbbbbk',
      'kbwbbbbbbbbk',
      'kbbbbbbbbbbk',
      'kbbbbbbbbbbk',
      '.kkkkkkkkkk.',
      '.....kk.....',
      '...kkkkkk...'
    ],
    palette: [
      '...kkkkkk...',
      '.kkttttttkk.',
      'kttRRttBBttk',
      'kttRRttBBttk',
      'kttttttttttk',
      'kGGttkkkttk.',
      'kGGtk...kk..',
      '.kkk........'
    ],
    folder: [
      '.kkkk.......',
      'kYYYYk......',
      'kYYYYkkkkkk.',
      'kyyyyyyyyyyk',
      'kyyyyyyyyyyk',
      'kyyyyyyyyyyk',
      'kyyyyyyyyyyk',
      'kYYYYYYYYYYk',
      '.kkkkkkkkkk.'
    ],
    plus: [
      '....kkkk....',
      '....kGGk....',
      '....kGGk....',
      'kkkkkGGkkkkk',
      'kGGGGGGGGGGk',
      'kGGGGGGGGGGk',
      'kkkkkGGkkkkk',
      '....kGGk....',
      '....kGGk....',
      '....kkkk....'
    ],
    heart: [
      '.kkk..kkk.',
      'kppPkkpppk',
      'kpwppppppk',
      'kppppppppk',
      '.kppppppk.',
      '..kppppk..',
      '...kppk...',
      '....kk....'
    ],
    globe: [
      '...kkkkk...',
      '..kbbGbbk..',
      '.kbGGGbbbk.',
      'kbbGGbbGbbk',
      'kbbbbbGGGbk',
      'kbbbbbbGbbk',
      '.kbGbbbbbk.',
      '..kbbbbbk..',
      '...kkkkk...'
    ],
    /* Mojo: small tan dog, tall ears, dark eyes, black muzzle, white chest */
    mojo: [
      '..kk........kk..',
      '.kTtk......ktTk.',
      '.kTptk....ktpTk.',
      '.kTpptkkkktppTk.',
      '.kTttttttttttTk.',
      'kTttttttttttttTk',
      'ktteetttttteettk',
      'kttwettttttwettk',
      'ktttttttttttttTk',
      'kTtttttkkttttttk',
      '.ktttwTkkTwtttk.',
      '.kttwwwTTwwwttk.',
      '..kkwwwwwwwwkk..',
      '....kwwwwwwk....',
      '....kwwkkwwk....',
      '....kkk..kkk....'
    ]
  };

  function svg(name, opts) {
    opts = opts || {};
    var g = ICONS[name] || ICONS.star;
    var h = g.length, w = 0, i, x, out = '';
    for (i = 0; i < h; i++) w = Math.max(w, g[i].length);
    for (i = 0; i < h; i++) {
      var row = g[i];
      x = 0;
      while (x < row.length) {
        var ch = row[x];
        if (ch === '.' || !C[ch]) { x++; continue; }
        var start = x;
        while (x < row.length && row[x] === ch) x++;
        out += '<rect x="' + start + '" y="' + i + '" width="' + (x - start) + '" height="1" fill="' + C[ch] + '"/>';
      }
    }
    var size = Math.max(w, h);
    var ox = (size - w) / 2, oy = (size - h) / 2;
    return '<svg class="' + (opts.cls || 'px') + '" viewBox="' + (-ox) + ' ' + (-oy) + ' ' + size + ' ' + size +
      '" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' + out + '</svg>';
  }

  window.PixelIcons = { svg: svg, names: Object.keys(ICONS), colors: C };
})();
