/* Intervention binder: the skills. Each skill makes its own problems, so "New version" gives new numbers.
   gen(r, easy, i) returns { q: problem, a: answer, w: worked steps [math, English, Spanish], fig, afig, c: check data }.
   {{…}} in a worked step is a blank on "Fill in the steps" and is filled in on the example and the key. */
(function () {
  'use strict';
  function n(v) { return String(v).replace(/-/g, '−'); }
  function p(v) { return v < 0 ? '(' + n(v) + ')' : n(v); }
  function b(v) { return '{{' + n(v) + '}}'; }
  function F(a, c) { return '<span class="fr"><span>' + a + '</span><span>' + c + '</span></span>'; }
  function E(x, k) { return x + '<sup>' + k + '</sup>'; }
  function R(x) { return '<span class="rt">√<span>' + x + '</span></span>'; }
  function V(s) { return '<i>' + s + '</i>'; }
  var X = V('x'), Y = V('y');
  function gcd(a, c) { a = Math.abs(a); c = Math.abs(c); while (c) { var t = a % c; a = c; c = t; } return a; }
  function lcm(a, c) { return a / gcd(a, c) * c; }
  function co(a, v) { return (a === 1 ? '' : a === -1 ? '−' : n(a)) + v; }                 // coefficient: x, −x, 3x
  function pl(v) { return v < 0 ? ' − ' + (-v) : ' + ' + v; }                               // " + 3" / " − 3"
  function pt(a, v) { return (a < 0 ? ' − ' : ' + ') + (Math.abs(a) === 1 ? '' : Math.abs(a)) + v; }
  function lin(a, v, k) { return (a ? co(a, v) : '') + (k ? (a ? pl(k) : n(k)) : (a ? '' : '0')); }
  function frac(a, c) { if (c < 0) { a = -a; c = -c; } var g = gcd(a, c) || 1; a /= g; c /= g; return c === 1 ? n(a) : (a < 0 ? '−' : '') + F(Math.abs(a), c); }
  function rat(a, c) { return '(' + a + ')/(' + c + ')'; }
  function pc(v) { return '(' + v + ')'; }

  /* ---- pictures (black and white) ---- */
  function numline(o) {
    o = o || {}; var lo = o.lo == null ? -10 : o.lo, hi = o.hi == null ? 10 : o.hi, W = o.w || 640, H = o.h || 46, m = 18, y = o.y || 18;
    var x = function (v) { return m + (v - lo) / (hi - lo) * (W - 2 * m); }, s = '';
    for (var v = lo; v <= hi; v++) s += '<line x1="' + x(v) + '" x2="' + x(v) + '" y1="' + (y - 5) + '" y2="' + (y + 5) + '" stroke="#000"/>' + (hi - lo > 24 && v % 2 ? '' : '<text x="' + x(v) + '" y="' + (y + 20) + '" font-size="' + (o.fs || 12) + '" text-anchor="middle">' + n(v) + '</text>');
    (o.rays || []).forEach(function (r) {
      var a = r[0] == null ? 2 : x(r[0]), z = r[1] == null ? W - 2 : x(r[1]);
      s += '<line x1="' + a + '" x2="' + z + '" y1="' + y + '" y2="' + y + '" stroke="#000" stroke-width="5"/>';
    });
    (o.dots || []).forEach(function (d) { s += '<circle cx="' + x(d[0]) + '" cy="' + y + '" r="6" stroke="#000" stroke-width="2" fill="' + (d[1] ? '#000' : '#fff') + '"/>'; });
    return '<svg class="nl" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Number line from ' + n(lo) + ' to ' + n(hi) + '"><line x1="2" x2="' + (W - 2) + '" y1="' + y + '" y2="' + y + '" stroke="#000" stroke-width="1.5"/><path d="M9 ' + (y - 5) + 'L1 ' + y + 'L9 ' + (y + 5) + 'M' + (W - 9) + ' ' + (y - 5) + 'L' + (W - 1) + ' ' + y + 'L' + (W - 9) + ' ' + (y + 5) + '" fill="none" stroke="#000" stroke-width="1.5"/>' + s + '</svg>';
  }
  function grid(o) {
    var K = 6, u = 14, S = 2 * K * u + 12, c = S / 2, s = '';
    var x = function (v) { return c + v * u; }, y = function (v) { return c - v * u; };
    for (var i = -K; i <= K; i++) if (i) s += '<path d="M' + x(i) + ' ' + y(-K) + 'V' + y(K) + 'M' + x(-K) + ' ' + y(i) + 'H' + x(K) + '" stroke="#aaa" stroke-width=".6"/>';
    s += '<path d="M' + c + ' 1V' + (S - 1) + 'M1 ' + c + 'H' + (S - 1) + '" stroke="#000" stroke-width="1.6"/>';
    [-4, -2, 2, 4].forEach(function (v) { s += '<text x="' + x(v) + '" y="' + (c + 10) + '" font-size="8" text-anchor="middle" class="ha">' + n(v) + '</text><text x="' + (c - 3) + '" y="' + (y(v) + 3) + '" font-size="8" text-anchor="end" class="ha">' + n(v) + '</text>'; });
    if (o.line) {
      var A = o.line[0], Bp = o.line[1], m = (Bp[1] - A[1]) / (Bp[0] - A[0]), k = A[1] - m * A[0], P = [];
      if (Math.abs(-K * m + k) <= K) P.push([-K, -K * m + k]);
      if (Math.abs(K * m + k) <= K) P.push([K, K * m + k]);
      if (m) [K, -K].forEach(function (yy) { var xx = (yy - k) / m; if (Math.abs(xx) < K) P.push([xx, yy]); });
      s += '<line x1="' + x(P[0][0]) + '" y1="' + y(P[0][1]) + '" x2="' + x(P[1][0]) + '" y2="' + y(P[1][1]) + '" stroke="#000" stroke-width="2.2"/>';
    }
    (o.pts || []).forEach(function (q) { s += '<circle cx="' + x(q[0]) + '" cy="' + y(q[1]) + '" r="4.2" fill="#000"/>'; });
    return '<svg class="gr" viewBox="0 0 ' + S + ' ' + S + '" role="img" aria-label="Coordinate grid from −6 to 6">' + s + '</svg>';
  }

  /* ---- inequality helpers ---- */
  var SY = { '<': '&lt;', '>': '&gt;', '<=': '≤', '>=': '≥' }, FL = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' };
  function closed(o) { return o.length > 1; }
  function isG(o) { return o[0] === '>'; }
  function iv(o, k) { return isG(o) ? (closed(o) ? '[' : '(') + n(k) + ', ∞)' : '(−∞, ' + n(k) + (closed(o) ? ']' : ')'); }
  function ray(o, k) { return isG(o) ? [k, null] : [null, k]; }
  var NL = { w: 300, h: 42, fs: 8, y: 15 };
  function nl(x) { return numline(Object.assign({}, NL, x || {})); }
  var OPS = ['<', '>=', '>', '<='];

  var G = [
    { id: 'A', t: ['Integers & Order of Operations', 'Enteros y orden de las operaciones'] },
    { id: 'B', t: ['Fractions', 'Fracciones'] },
    { id: 'C', t: ['Exponents & Roots', 'Exponentes y raíces'] },
    { id: 'D', t: ['Expressions & Polynomials', 'Expresiones y polinomios'] },
    { id: 'E', t: ['Solving Equations', 'Resolver ecuaciones'] },
    { id: 'F', t: ['Coordinate Plane & Number Lines', 'Plano de coordenadas y rectas numéricas'] },
    { id: '1.2', slo: true, t: ['1.2 Linear Inequalities', '1.2 Desigualdades lineales'] }
  ];
  var K = [];
  function skill(o) { K.push(o); }

  /* ================= A: integers ================= */
  skill({ id: 'A1', g: 'A', slo: ['1.1', '1.2', '1.3', '1.4', '1.5', '2.1', '2.2', '2.3', '3.1', '4.2'], tool: 'nl',
    t: ['Adding Integers', 'Sumar números enteros'], d: ['Find each sum.', 'Encuentra cada suma.'],
    s: [['Same signs: add the numbers and keep the sign.', 'Different signs: subtract the smaller number from the larger number (ignore the signs).', 'Then use the sign of the number that is farther from 0.'],
        ['Signos iguales: suma los números y conserva el signo.', 'Signos diferentes: resta el número menor del mayor (sin los signos).', 'Luego usa el signo del número que está más lejos de 0.']],
    ask: ['Are the signs the same or different?', 'Which number is farther from 0?'], watch: ['Adding when the signs are different: −8 + 3 = −11', 'Always making the answer negative when there is a negative number'],
    gen: function (r, e, i) {
      var M = e ? 9 : 19, a, c, t = i % 4;
      if (t === 0) { a = -r.i(2, M); c = -r.i(2, M); } else { do { a = r.i(2, M); c = r.i(2, M); } while (a === c); var big = Math.max(a, c), sm = Math.min(a, c); if (t === 1) { a = -big; c = sm; } else if (t === 2) { a = big; c = -sm; } else { a = sm; c = -big; } }
      var s = a + c, A = Math.abs(a), C = Math.abs(c);
      return { q: n(a) + ' + ' + p(c), a: n(s), c: ['val', a + '+' + pc(c), s], w: t === 0
        ? [[A + ' + ' + C + ' = ' + b(A + C), 'Same signs: add.', 'Signos iguales: suma.'], [b(s), 'Keep the sign.', 'Conserva el signo.']]
        : [[Math.max(A, C) + ' − ' + Math.min(A, C) + ' = ' + b(Math.abs(s)), 'Different signs: subtract.', 'Signos diferentes: resta.'], [b(s), 'Use the sign of ' + n(A > C ? a : c) + ' (farther from 0).', 'Usa el signo de ' + n(A > C ? a : c) + ' (más lejos de 0).']] };
    } });
  skill({ id: 'A2', g: 'A', slo: ['1.1', '1.2', '1.3', '1.5', '2.1', '2.2', '2.3', '3.1', '3.3', '4.2'], tool: 'nl',
    t: ['Subtracting Integers', 'Restar números enteros'], d: ['Find each difference.', 'Encuentra cada diferencia.'],
    s: [['Keep the first number.', 'Change subtraction to addition.', 'Change the second number to its opposite. Then add.'], ['Conserva el primer número.', 'Cambia la resta a suma.', 'Cambia el segundo número a su opuesto. Luego suma.']],
    ask: ['What is the opposite of the second number?', 'Which sign belongs to the number, and which one means subtract?'], watch: ['Changing the sign of the first number too', 'Reading −5 − 3 as “two negatives make a positive”'],
    gen: function (r, e, i) {
      var M = e ? 9 : 14, a = r.i(2, M), c = r.i(2, M), t = i % 4; if (t === 0) { c = a + r.i(1, 6); } if (t === 1) a = -a; if (t === 2) c = -c; if (t === 3) { a = -a; c = -c; }
      var s = a - c;
      return { q: n(a) + ' − ' + p(c), a: n(s), c: ['val', a + '-' + pc(c), s], w: [[n(a) + ' + ' + '{{' + p(-c) + '}}', 'Add the opposite.', 'Suma el opuesto.'], [b(s), 'Add.', 'Suma.']] };
    } });
  skill({ id: 'A3', g: 'A', slo: ['1.1', '1.2', '1.3', '1.5', '2.2', '2.3', '3.1', '3.3', '4.2'],
    t: ['Multiplying & Dividing Integers', 'Multiplicar y dividir números enteros'], d: ['Multiply or divide.', 'Multiplica o divide.'],
    s: [['Multiply or divide the numbers without the signs.', 'Same signs: the answer is positive.', 'Different signs: the answer is negative.'], ['Multiplica o divide los números sin los signos.', 'Signos iguales: la respuesta es positiva.', 'Signos diferentes: la respuesta es negativa.']],
    ask: ['Are the signs the same or different? So what sign is the answer?'], watch: ['Using the multiplication sign rule for adding: −3 + (−4) = 7'],
    gen: function (r, e, i) {
      var M = e ? 6 : 12, a = r.i(2, M), c = r.i(2, M), t = i % 4, sa = t === 0 || t === 2 ? -1 : (t === 3 ? -1 : 1), sc = t === 0 || t === 3 ? -1 : (t === 1 ? -1 : 1), dv = t >= 2, q, s;
      if (dv) { q = F(n(sa * a * c), n(sc * c)); s = sa * sc * a; } else { q = p(sa * a) + ' · ' + p(sc * c); s = sa * sc * a * c; }
      return { q: q, a: n(s), c: ['val', dv ? rat(sa * a * c, sc * c) : pc(sa * a) + '*' + pc(sc * c), s], w: [[(dv ? a * c + ' ÷ ' + c : a + ' · ' + c) + ' = ' + b(Math.abs(s)), 'Ignore the signs first.', 'Primero ignora los signos.'], [b(s), sa === sc ? 'Same signs: positive.' : 'Different signs: negative.', sa === sc ? 'Signos iguales: positivo.' : 'Signos diferentes: negativo.']] };
    } });
  skill({ id: 'A4', g: 'A', slo: ['1.1', '3.3', '4.2'],
    t: ['Order of Operations', 'Orden de las operaciones'], d: ['Simplify. Show one step at a time.', 'Simplifica. Muestra un paso a la vez.'],
    s: [['Parentheses first.', 'Exponents.', 'Multiply and divide from left to right.', 'Add and subtract from left to right.'], ['Primero los paréntesis.', 'Exponentes.', 'Multiplica y divide de izquierda a derecha.', 'Suma y resta de izquierda a derecha.']],
    ask: ['What do you do first? How do you know?', 'What stays the same while you do that step?'], watch: ['Working straight from left to right: 3 + 2 · 5 = 25', 'Subtracting before multiplying: 10 − 2(4) = 32'],
    gen: function (r, e, i) {
      var a = r.i(2, e ? 5 : 9), c = r.i(2, e ? 4 : 7), d = r.i(2, e ? 4 : 6), t = i % 4, q, w, s, x;
      if (t === 0) { s = a + c * d; q = a + ' + ' + c + ' · ' + d; x = a + '+' + c + '*' + d; w = [[a + ' + ' + b(c * d), 'Multiply.', 'Multiplica.'], [b(s), 'Add.', 'Suma.']]; }
      if (t === 1) { s = c * (a + d) - a; q = c + '(' + a + ' + ' + d + ') − ' + a; x = c + '*(' + a + '+' + d + ')-' + a; w = [[c + '(' + b(a + d) + ') − ' + a, 'Parentheses.', 'Paréntesis.'], [b(c * (a + d)) + ' − ' + a, 'Multiply.', 'Multiplica.'], [b(s), 'Subtract.', 'Resta.']]; }
      if (t === 2) { s = a * a - c * d; if (e && s < 0) { a = 5; s = 25 - c * d; } q = E(a, 2) + ' − ' + c + ' · ' + d; x = a + '**2-' + c + '*' + d; w = [[b(a * a) + ' − ' + c + ' · ' + d, 'Exponent.', 'Exponente.'], [a * a + ' − ' + b(c * d), 'Multiply.', 'Multiplica.'], [b(s), 'Subtract.', 'Resta.']]; }
      if (t === 3) { var k = e ? a + c * d + r.i(1, 5) : r.i(5, 15); s = k - c * (d + 1); q = k + ' − ' + c + '(' + d + ' + 1)'; x = k + '-' + c + '*(' + d + '+1)'; w = [[k + ' − ' + c + '(' + b(d + 1) + ')', 'Parentheses.', 'Paréntesis.'], [k + ' − ' + b(c * (d + 1)), 'Multiply.', 'Multiplica.'], [b(s), 'Subtract.', 'Resta.']]; }
      return { q: q, a: n(s), w: w, c: ['val', x, s] };
    } });
  skill({ id: 'A5', g: 'A', slo: ['1.3'], tool: 'nl',
    t: ['Absolute Value', 'Valor absoluto'], d: ['Find each value.', 'Encuentra cada valor.'],
    s: [['Simplify inside the bars first.', 'Absolute value is the distance from 0, so |number| is never negative.', 'Then do anything outside the bars.'], ['Primero simplifica dentro de las barras.', 'El valor absoluto es la distancia a 0, así que |número| nunca es negativo.', 'Luego haz lo que está fuera de las barras.']],
    ask: ['How far is that number from 0?', 'Is the negative sign inside or outside of the bars?'], watch: ['Changing every sign inside: |4 − 9| = 4 + 9', 'Making −|6| positive'],
    gen: function (r, e, i) {
      var a = r.i(2, e ? 9 : 14), c = r.i(1, 9), k = r.i(2, 4), t = i % 4;
      if (t === 0) return { q: '|' + n(-a) + '| + ' + c, a: n(a + c), c: ['val', 'Abs(-' + a + ')+' + c, a + c], w: [[b(a) + ' + ' + c, 'Distance from 0.', 'Distancia a 0.'], [b(a + c), 'Add.', 'Suma.']] };
      if (t === 1) { var z = a + r.i(1, 8); return { q: '|' + a + ' − ' + z + '|', a: n(z - a), c: ['val', 'Abs(' + a + '-' + z + ')', z - a], w: [['|' + b(a - z) + '|', 'Simplify inside.', 'Simplifica adentro.'], [b(z - a), 'Distance from 0.', 'Distancia a 0.']] }; }
      if (t === 2) return { q: k + '|' + n(-c) + '|', a: n(k * c), c: ['val', k + '*Abs(-' + c + ')', k * c], w: [[k + ' · ' + b(c), 'Distance from 0.', 'Distancia a 0.'], [b(k * c), 'Multiply.', 'Multiplica.']] };
      return { q: '−|' + (c % 2 ? n(-a) : a) + '|', a: n(-a), c: ['val', '-Abs(' + a + ')', -a], w: [['−(' + b(a) + ')', 'Distance from 0.', 'Distancia a 0.'], [b(-a), 'Keep the outside negative.', 'Conserva el negativo de afuera.']] };
    } });

  /* ================= B: fractions ================= */
  function red(r, e) { var d = r.i(2, e ? 5 : 9), a; do { a = r.i(1, d - 1); } while (gcd(a, d) > 1); return [a, d]; }
  skill({ id: 'B1', g: 'B', slo: ['1.5', '2.1', '2.2'],
    t: ['Simplifying Fractions', 'Simplificar fracciones'], d: ['Write each fraction in simplest form.', 'Escribe cada fracción en su forma más simple.'],
    s: [['Find a number that divides evenly into the top and the bottom.', 'Divide both by that number.', 'Repeat until no number except 1 works.'], ['Encuentra un número que divida exactamente al de arriba y al de abajo.', 'Divide los dos entre ese número.', 'Repite hasta que solo funcione el 1.']],
    ask: ['What number goes into both?', 'Can you divide again?'], watch: ['Dividing only the top or only the bottom', 'Stopping too early: 12/18 = 6/9'],
    gen: function (r, e, i) { var f = red(r, e), k = r.i(2, e ? 5 : 8), g = i % 3 === 2 && !e ? -1 : 1, A = f[0] * k, D = f[1] * k;
      return { q: (g < 0 ? '−' : '') + F(A, D), a: frac(g * f[0], f[1]), c: ['val', rat(g * A, D), rat(g * f[0], f[1])], w: [[(g < 0 ? '−' : '') + F(A + ' ÷ ' + b(k), D + ' ÷ ' + b(k)), 'Divide both by ' + (e ? k : 'the same number') + '.', 'Divide los dos entre ' + (e ? k : 'el mismo número') + '.'], [(g < 0 ? '−' : '') + F(b(f[0]), b(f[1])), 'Simplest form.', 'Forma más simple.']] }; } });
  skill({ id: 'B2', g: 'B', slo: ['1.5', '2.1', '2.2'],
    t: ['Multiplying Fractions', 'Multiplicar fracciones'], d: ['Multiply. Simplify your answer.', 'Multiplica. Simplifica tu respuesta.'],
    s: [['Write a whole number over 1.', 'Multiply the tops. Multiply the bottoms.', 'Simplify.'], ['Escribe el número entero sobre 1.', 'Multiplica los de arriba. Multiplica los de abajo.', 'Simplifica.']],
    ask: ['How can you write the whole number as a fraction?'], watch: ['Finding a common denominator (only needed to add or subtract)', 'Multiplying the whole number by the top and the bottom'],
    gen: function (r, e, i) { var f = red(r, e), g, wh = i % 2 === 0; if (wh) g = [r.i(2, e ? 6 : 12) * (i % 4 === 2 && !e ? -1 : 1), 1]; else g = red(r, e);
      var A = f[0] * g[0], D = f[1] * g[1], k = gcd(A, D), w = [];
      w.push([F(f[0], f[1]) + ' · ' + F(wh ? b(g[0]) : n(g[0]), wh ? b(1) : g[1]), wh ? 'Whole number over 1.' : 'Line up the fractions.', wh ? 'Número entero sobre 1.' : 'Coloca las fracciones.']);
      w.push([F(b(A), b(D)), 'Multiply across.', 'Multiplica en línea.']); if (k > 1) w.push(['{{' + frac(A, D) + '}}', 'Simplify.', 'Simplifica.']);
      if (!wh) w.shift();
      return { q: F(f[0], f[1]) + ' · ' + (wh ? p(g[0]) : F(g[0], g[1])), a: frac(A, D), w: w, c: ['val', rat(f[0], f[1]) + '*' + rat(g[0], g[1]), rat(A, D)] }; } });
  skill({ id: 'B3', g: 'B', slo: ['1.5'],
    t: ['Least Common Denominator (LCD)', 'Mínimo común denominador'], d: ['Find the LCD of the fractions.', 'Encuentra el mínimo común denominador.'],
    s: [['List the multiples of the larger denominator.', 'Stop at the first one that the smaller denominator also divides evenly.', 'That number is the LCD.'], ['Escribe los múltiplos del denominador mayor.', 'Detente en el primero que también se pueda dividir exactamente entre el menor.', 'Ese número es el mínimo común denominador.']],
    ask: ['What are the multiples of the bigger number?', 'Does the smaller number go into that one?'], watch: ['Always multiplying the denominators: LCD of 4 and 6 is 24', 'Finding a common factor instead of a common multiple'],
    gen: function (r, e) { var c, d; do { c = r.i(2, e ? 10 : 12); d = r.i(2, e ? 10 : 12); } while (c >= d || lcm(c, d) > (e ? 30 : 60) || lcm(c, d) / d > 4); var L = lcm(c, d), m = []; for (var k = 1; k * d <= L; k++) m.push(k === 1 ? d : b(k * d));
      return { q: F(1, c) + ' &nbsp;' + 'and' + '&nbsp; ' + F(1, d), qes: F(1, c) + ' &nbsp;y&nbsp; ' + F(1, d), a: n(L), c: ['val', 'lcm(' + c + ',' + d + ')', L], w: [[d + ': ' + m.join(', '), 'Multiples of ' + d + '.', 'Múltiplos de ' + d + '.'], ['LCD = ' + b(L), c + ' divides evenly into ' + (e ? L : 'it') + '.', 'Se divide exactamente entre ' + c + '.']] }; } });
  skill({ id: 'B4', g: 'B', slo: ['1.5'],
    t: ['Adding & Subtracting Fractions', 'Sumar y restar fracciones'], d: ['Add or subtract. Simplify your answer.', 'Suma o resta. Simplifica tu respuesta.'],
    s: [['Find the LCD.', 'Rewrite each fraction with the LCD: multiply the top and bottom by the same number.', 'Add or subtract the tops. Keep the bottom.', 'Simplify.'], ['Encuentra el mínimo común denominador.', 'Reescribe cada fracción con ese denominador: multiplica arriba y abajo por el mismo número.', 'Suma o resta los de arriba. Conserva el de abajo.', 'Simplifica.']],
    ask: ['Are the bottoms the same yet?', 'What did you multiply the bottom by? So what happens to the top?'], watch: ['Adding the bottoms: 1/3 + 1/4 = 2/7', 'Changing the bottom but not the top'],
    gen: function (r, e, i) { var f, g, L; do { f = red(r, e); g = red(r, e); L = lcm(f[1], g[1]); } while (f[1] === g[1] || L > (e ? 20 : 36)); var s = i % 2 ? -1 : 1; if (s < 0 && f[0] / f[1] < g[0] / g[1]) { var t = f; f = g; g = t; }
      var A = f[0] * L / f[1], C = g[0] * L / g[1], T = A + s * C, o = s > 0 ? ' + ' : ' − ', w = [[F(b(A), L) + o + F(b(C), L), 'Rewrite with the LCD, ' + L + '.', 'Reescribe con el denominador ' + L + '.'], [F(b(T), b(L)), s > 0 ? 'Add the tops.' : 'Subtract the tops.', s > 0 ? 'Suma los de arriba.' : 'Resta los de arriba.']];
      if (gcd(T, L) > 1) w.push(['{{' + frac(T, L) + '}}', 'Simplify.', 'Simplifica.']);
      return { q: F(f[0], f[1]) + o + F(g[0], g[1]), a: frac(T, L), w: w, c: ['val', rat(f[0], f[1]) + (s > 0 ? '+' : '-') + rat(g[0], g[1]), rat(T, L)] }; } });

  /* ================= C: exponents & roots ================= */
  skill({ id: 'C1', g: 'C', slo: ['1.4', '3.1', '3.2', '3.3'],
    t: ['Squares & Square Roots', 'Cuadrados y raíces cuadradas'], d: ['Find each value.', 'Encuentra cada valor.'],
    s: [['To square a number, multiply it by itself.', 'A square root asks: what number times itself makes this?', '(−3)² means (−3)(−3). −3² means −(3 · 3).'], ['Para elevar un número al cuadrado, multiplícalo por sí mismo.', 'La raíz cuadrada pregunta: ¿qué número por sí mismo da este número?', '(−3)² significa (−3)(−3). −3² significa −(3 · 3).']],
    ask: ['What number times itself gives you that?', 'Is the negative inside the parentheses?'], watch: ['Doubling instead of squaring: 6² = 12', 'Dividing by 2 for a square root: √36 = 18'],
    gen: function (r, e, i) { var a = r.i(2, e ? 9 : 14), t = i % 4;
      if (t === 0) return { q: E(a, 2), a: n(a * a), c: ['val', a + '**2', a * a], w: [[a + ' · ' + b(a), 'Times itself.', 'Por sí mismo.'], [b(a * a), 'Multiply.', 'Multiplica.']] };
      if (t === 1) return { q: R(a * a), a: n(a), c: ['val', 'sqrt(' + a * a + ')', a], w: [[b(a) + ' · ' + b(a) + ' = ' + a * a, 'What number times itself?', '¿Qué número por sí mismo?'], [R(a * a) + ' = ' + b(a), 'Square root.', 'Raíz cuadrada.']] };
      if (t === 2) return { q: E('(' + n(-a) + ')', 2), a: n(a * a), c: ['val', '(-' + a + ')**2', a * a], w: [['(' + n(-a) + ')(' + b(-a) + ')', 'Times itself.', 'Por sí mismo.'], [b(a * a), 'Same signs: positive.', 'Signos iguales: positivo.']] };
      return { q: '−' + R(a * a), a: n(-a), c: ['val', '-sqrt(' + a * a + ')', -a], w: [['−(' + b(a) + ')', 'Square root first.', 'Primero la raíz cuadrada.'], [b(-a), 'Keep the outside negative.', 'Conserva el negativo de afuera.']] }; } });
  skill({ id: 'C2', g: 'C', slo: ['1.4', '3.2', '3.3'], ref: '4 &nbsp; 9 &nbsp; 16 &nbsp; 25 &nbsp; 36 &nbsp; 49 &nbsp; 64 &nbsp; 81 &nbsp; 100', refT: ['Perfect squares', 'Cuadrados perfectos'],
    t: ['Simplifying Square Roots', 'Simplificar raíces cuadradas'], d: ['Simplify each square root.', 'Simplifica cada raíz cuadrada.'],
    s: [['Find the largest perfect square that divides evenly into the number.', 'Rewrite the number as perfect square · other number.', 'Take the square root of the perfect square and write it in front.'], ['Encuentra el cuadrado perfecto más grande que divida exactamente al número.', 'Reescribe el número como cuadrado perfecto · otro número.', 'Saca la raíz del cuadrado perfecto y escríbela al frente.']],
    ask: ['Which perfect squares go into it? Is there a bigger one?'], watch: ['Putting the perfect square in front instead of its root: √50 = 25√2', 'Stopping early: √48 = 2√12'],
    gen: function (r, e) { var k, m; do { k = r.i(2, e ? 7 : 8); m = r.pick(e ? [2, 3, 5, 7] : [2, 3, 5, 6, 7, 10]); } while (k * k * m > 200); return { q: R(k * k * m), a: k + R(m), c: ['val', 'sqrt(' + k * k * m + ')', k + '*sqrt(' + m + ')'], w: [[R(b(k * k) + ' · ' + b(m)), 'Perfect square · other number.', 'Cuadrado perfecto · otro número.'], [b(k) + R(b(m)), 'Root goes in front.', 'La raíz va al frente.']] }; } });
  skill({ id: 'C3', g: 'C', slo: ['3.1', '3.2'],
    t: ['Exponent Rules', 'Reglas de los exponentes'], d: ['Simplify.', 'Simplifica.'],
    s: [['Multiplying, same base: add the exponents.', 'Dividing, same base: subtract the exponents.', 'Any number or variable (not 0) to the 0 power is 1.', 'Multiply or divide the numbers in front like normal.'], ['Al multiplicar con la misma base: suma los exponentes.', 'Al dividir con la misma base: resta los exponentes.', 'Cualquier número o variable (que no sea 0) a la potencia 0 es 1.', 'Multiplica o divide los números de enfrente como siempre.']],
    ask: ['If you wrote out all of the x’s, how many would there be?', 'What exponent does plain x have?'], watch: ['Multiplying exponents: x² · x³ = x⁶', 'Saying x⁰ = 0', 'Adding the numbers in front'],
    gen: function (r, e, i) { var a = r.i(2, 5), c = r.i(2, 6), h = r.i(2, 6), k = r.i(2, 6), t = i % 4, z;
      if (t === 0) return { q: E(X, h) + ' · ' + E(X, k), a: E(X, h + k), c: ['val', 'x**' + h + '*x**' + k, 'x**' + (h + k)], w: [[X + '<sup>' + h + ' + ' + b(k) + '</sup>', 'Add the exponents.', 'Suma los exponentes.'], [X + '<sup>' + b(h + k) + '</sup>', 'Simplify.', 'Simplifica.']] };
      if (t === 1) return { q: a + E(X, h) + ' · ' + c + E(X, k), a: a * c + E(X, h + k), c: ['val', a + '*x**' + h + '*' + c + '*x**' + k, a * c + '*x**' + (h + k)], w: [[a + ' · ' + c + ' = ' + b(a * c), 'Multiply the numbers.', 'Multiplica los números.'], [b(a * c) + X + '<sup>' + b(h + k) + '</sup>', 'Add the exponents.', 'Suma los exponentes.']] };
      if (t === 2) { z = h + k; return { q: F(a * c + E(X, z), c + E(X, k)), a: a + E(X, h), c: ['val', '(' + a * c + '*x**' + z + ')/(' + c + '*x**' + k + ')', a + '*x**' + h], w: [[a * c + ' ÷ ' + c + ' = ' + b(a), 'Divide the numbers.', 'Divide los números.'], [b(a) + X + '<sup>' + b(h) + '</sup>', 'Subtract the exponents.', 'Resta los exponentes.']] }; }
      return { q: a + E(X, 0) + ' + ' + c, a: n(a + c), c: ['val', a + '*1+' + c, a + c], w: [[a + ' · ' + b(1) + ' + ' + c, 'The 0 power is 1.', 'La potencia 0 es 1.'], [b(a + c), 'Simplify.', 'Simplifica.']] }; } });

  /* ================= D: expressions ================= */
  skill({ id: 'D1', g: 'D', slo: ['4.2', '3.3', '2.3'],
    t: ['Evaluating Expressions', 'Evaluar expresiones'], d: ['Find the value for the given ' + 'x' + '.', 'Encuentra el valor con la x dada.'],
    s: [['Replace the variable with the number. Use parentheses.', 'Exponents first, then multiply.', 'Add or subtract.'], ['Reemplaza la variable con el número. Usa paréntesis.', 'Primero los exponentes, luego multiplica.', 'Suma o resta.']],
    ask: ['Where does the number go?', 'What does 3x mean: add, or multiply?'], watch: ['Writing 3x with x = 4 as 34', 'Losing the negative: (−3)² = −9'],
    gen: function (r, e, i) { var a = r.i(2, e ? 4 : 6) * (i % 4 === 3 && !e ? -1 : 1), v = r.i(2, 5) * (i % 2 && !e ? -1 : 1), k = r.nz(-9, 9); if (e) k = Math.abs(k); var sq = i % 4 >= 2 && i % 4 !== 3, s, w;
      if (sq) { s = v * v + k; return { q: E(X, 2) + pl(k) + ', &nbsp;' + X + ' = ' + n(v), a: n(s), c: ['val', pc(v) + '**2+' + pc(k), s], w: [[E('(' + b(v) + ')', 2) + pl(k), 'Replace x.', 'Reemplaza x.'], [b(v * v) + pl(k), 'Exponent.', 'Exponente.'], [b(s), 'Add or subtract.', 'Suma o resta.']] }; }
      s = a * v + k; return { q: lin(a, X, k) + ', &nbsp;' + X + ' = ' + n(v), a: n(s), c: ['val', pc(a) + '*' + pc(v) + '+' + pc(k), s], w: [[n(a) + '(' + b(v) + ')' + pl(k), 'Replace x.', 'Reemplaza x.'], [b(a * v) + pl(k), 'Multiply.', 'Multiplica.'], [b(s), 'Add or subtract.', 'Suma o resta.']] }; } });
  skill({ id: 'D2', g: 'D', slo: ['1.1', '1.2', '1.5', '2.3', '3.3'],
    t: ['Combining Like Terms', 'Combinar términos semejantes'], d: ['Combine like terms.', 'Combina los términos semejantes.'],
    s: [['Circle the x terms and box the plain numbers. Include the sign in front.', 'Combine the x terms.', 'Combine the plain numbers.'], ['Encierra en un círculo los términos con x y en un cuadro los números solos. Incluye el signo de enfrente.', 'Combina los términos con x.', 'Combina los números solos.']],
    ask: ['Which terms are alike?', 'What sign goes with that term?'], watch: ['Combining unlike terms: 3x + 4 = 7x', 'Dropping the sign in front', 'Forgetting that x means 1x'],
    gen: function (r, e, i) { var a = r.i(2, 9), c, k, m; do { c = e ? r.i(1, 7) : r.nz(-9, 9); k = e ? r.i(1, 9) : r.nz(-9, 9); m = e ? r.i(1, 9) : r.nz(-9, 9); } while (a + c === 0 || k + m === 0);
      return { q: co(a, X) + pl(k) + pt(c, X) + pl(m), a: lin(a + c, X, k + m), c: ['val', a + '*x+' + pc(k) + '+' + pc(c) + '*x+' + pc(m), pc(a + c) + '*x+' + pc(k + m)], w: [[co(a, X) + pt(c, X) + ' = {{' + co(a + c, X) + '}}', 'Combine the x terms.', 'Combina los términos con x.'], [n(k) + pl(m) + ' = ' + b(k + m), 'Combine the numbers.', 'Combina los números.'], ['{{' + lin(a + c, X, k + m) + '}}', 'Write them together.', 'Escríbelos juntos.']] }; } });
  skill({ id: 'D3', g: 'D', slo: ['1.1', '1.2', '1.5', '2.2', '2.3', '3.1'],
    t: ['Distributive Property', 'Propiedad distributiva'], d: ['Distribute.', 'Distribuye.'],
    s: [['Multiply the outside number by the first term inside.', 'Multiply the outside number by the second term inside. Watch the signs.', 'Write both parts together.'], ['Multiplica el número de afuera por el primer término de adentro.', 'Multiplica el número de afuera por el segundo término de adentro. Cuidado con los signos.', 'Escribe las dos partes juntas.']],
    ask: ['What gets multiplied by the outside number?', 'What sign does the second part have?'], watch: ['Only multiplying the first term: 3(x + 4) = 3x + 4', 'Sign errors with a negative outside: −2(x − 5) = −2x − 10'],
    gen: function (r, e, i) { var a = r.i(2, e ? 5 : 9), c = i % 2 ? r.i(2, e ? 4 : 6) : 1, k = r.i(1, 9); if (i % 4 === 1 || i % 4 === 2) k = -k; if (!e && i % 4 >= 2) a = -a;
      return { q: n(a) + '(' + lin(c, X, k) + ')', a: lin(a * c, X, a * k), c: ['val', pc(a) + '*(' + c + '*x+' + pc(k) + ')', pc(a * c) + '*x+' + pc(a * k)], w: [[n(a) + ' · ' + co(c, X) + ' = {{' + co(a * c, X) + '}}', 'First term.', 'Primer término.'], [n(a) + ' · ' + p(k) + ' = ' + b(a * k), 'Second term.', 'Segundo término.'], ['{{' + lin(a * c, X, a * k) + '}}', 'Write them together.', 'Escríbelos juntos.']] }; } });
  function quad(a, c, k, v) { return (a ? co(a, E(v || X, 2)) : '') + (c ? (a ? pt(c, v || X) : co(c, v || X)) : '') + (k ? pl(k) : ''); }
  function qx(a, c, k) { return pc(a) + '*x**2+' + pc(c) + '*x+' + pc(k); }
  skill({ id: 'D4', g: 'D', slo: ['3.1'],
    t: ['Adding & Subtracting Polynomials', 'Sumar y restar polinomios'], d: ['Add or subtract.', 'Suma o resta.'],
    s: [['Drop the parentheses. If you are subtracting, change every sign in the second group.', 'Group terms with the same variable and exponent.', 'Add the numbers in front. The exponents stay the same.'], ['Quita los paréntesis. Si estás restando, cambia todos los signos del segundo grupo.', 'Agrupa los términos con la misma variable y el mismo exponente.', 'Suma los números de enfrente. Los exponentes no cambian.']],
    ask: ['What happens to each sign after the minus?', 'Which terms have the same exponent?'], watch: ['Changing only the first sign when subtracting', 'Adding exponents: 2x² + 3x² = 5x⁴'],
    gen: function (r, e, i) { var s = i % 2 ? -1 : 1, a, A; do { a = [r.i(2, 6), r.nz(-7, 7), r.nz(-9, 9)]; A = [r.i(1, 5), r.nz(-7, 7), r.nz(-9, 9)]; if (e) { a = a.map(Math.abs); A = A.map(Math.abs); } } while ([0, 1, 2].some(function (j) { return a[j] + s * A[j] === 0; }));
      var T = a.map(function (v, j) { return v + s * A[j]; }), B2 = A.map(function (v) { return s * v; });
      return { q: '(' + quad.apply(0, a) + ')' + (s > 0 ? ' + ' : ' − ') + '(' + quad.apply(0, A) + ')', a: quad.apply(0, T), c: ['val', '(' + qx.apply(0, a) + ')' + (s > 0 ? '+' : '-') + '(' + qx.apply(0, A) + ')', qx.apply(0, T)],
        w: [[quad.apply(0, a) + ' ' + (s > 0 ? pt(B2[0], E(X, 2)) + pt(B2[1], X) + pl(B2[2]) : '{{' + pt(B2[0], E(X, 2)).trim() + '}} {{' + pt(B2[1], X).trim() + '}} {{' + pl(B2[2]).trim() + '}}'), s > 0 ? 'Drop the parentheses.' : 'Change every sign in the second group.', s > 0 ? 'Quita los paréntesis.' : 'Cambia todos los signos del segundo grupo.'],
            ['{{' + co(T[0], E(X, 2)) + '}} {{' + pt(T[1], X).trim() + '}} {{' + pl(T[2]).trim() + '}}', 'Combine like terms.', 'Combina términos semejantes.']] }; } });
  skill({ id: 'D5', g: 'D', slo: ['3.1', '3.3'],
    t: ['Multiplying Binomials', 'Multiplicar binomios'], d: ['Multiply.', 'Multiplica.'],
    s: [['Multiply each term in the first group by each term in the second group. You should have 4 products.', 'Combine the two middle terms.', 'Write the answer with the x² term first.'], ['Multiplica cada término del primer grupo por cada término del segundo. Debes tener 4 productos.', 'Combina los dos términos de en medio.', 'Escribe primero el término con x².']],
    ask: ['Which 4 products do you need?', 'Which two terms can you combine?'], watch: ['Only multiplying first and last: (x + 3)(x + 5) = x² + 15', 'Sign errors in the last term'],
    gen: function (r, e, i) { var a, c, k = !e && i % 4 === 3 ? r.i(2, 3) : 1; do { a = r.i(1, e ? 6 : 9) * (!e && i % 2 ? -1 : 1); c = r.i(1, e ? 6 : 9) * (!e && i % 4 >= 2 ? -1 : 1); } while (k * c + a === 0);
      return { q: '(' + lin(k, X, a) + ')(' + lin(1, X, c) + ')', a: quad(k, k * c + a, a * c), c: ['val', '(' + k + '*x+' + pc(a) + ')*(x+' + pc(c) + ')', qx(k, k * c + a, a * c)], w: [[co(k, E(X, 2)) + ' {{' + pt(k * c, X).trim() + '}} {{' + pt(a, X).trim() + '}} {{' + pl(a * c).trim() + '}}', '4 products.', '4 productos.'], [co(k, E(X, 2)) + ' {{' + pt(k * c + a, X).trim() + '}}' + pl(a * c), 'Combine the middle.', 'Combina los de en medio.']] }; } });
  skill({ id: 'D6', g: 'D', slo: ['3.1', '3.2'],
    t: ['Finding Factor Pairs', 'Encontrar pares de factores'], d: ['Find the two numbers.', 'Encuentra los dos números.'],
    s: [['List pairs of numbers that multiply to the first number.', 'Product is positive: both signs are the same. Product is negative: the signs are different.', 'Pick the pair that adds to the second number.'], ['Haz una lista de pares de números que multiplicados den el primer número.', 'Producto positivo: los dos signos son iguales. Producto negativo: los signos son diferentes.', 'Elige el par que sumado da el segundo número.']],
    ask: ['Did you start with 1 and go in order?', 'Same signs or different signs? How do you know?'], watch: ['Stopping when the pair multiplies correctly but doesn’t add correctly', 'Putting the negative on the wrong number'],
    gen: function (r, e, i) { var a, c; do { a = r.i(1, 9); c = r.i(2, e ? 8 : 9); if (!e) { if (i % 4 === 1) { a = -a; c = -c; } if (i % 4 === 2) a = -a; if (i % 4 === 3) c = -c; } } while (a + c === 0 || a === c);
      var P = a * c, S = a + c; return { q: 'Multiply to <b>' + n(P) + '</b>, add to <b>' + n(S) + '</b>', qes: 'Multiplicados dan <b>' + n(P) + '</b>, sumados dan <b>' + n(S) + '</b>', a: n(Math.min(a, c)) + ', ' + n(Math.max(a, c)), c: ['pair', P, S, a, c],
        w: [[n(a) + ' · {{' + p(c) + '}} = ' + n(P), 'Multiplies correctly.', 'La multiplicación es correcta.'], [n(a) + ' + ' + '{{' + p(c) + '}}' + ' = ' + n(S), 'Adds correctly.', 'La suma es correcta.']] }; } });

  /* ================= E: equations ================= */
  var SV = ['Solve each equation.', 'Resuelve cada ecuación.'];
  skill({ id: 'E1', g: 'E', slo: ['1.1', '1.2', '1.3', '1.4'],
    t: ['One-Step Equations', 'Ecuaciones de un paso'], d: SV,
    s: [['Find what is being done to x.', 'Do the opposite (inverse) operation on both sides.', 'Check: put your answer back in for x.'], ['Encuentra qué operación tiene la x.', 'Haz la operación opuesta (inversa) en los dos lados.', 'Comprueba: pon tu respuesta en lugar de x.']],
    ask: ['What is happening to x?', 'What undoes that?'], watch: ['Using the same operation instead of the opposite', 'Changing only one side'],
    gen: function (r, e, i) { var x = e ? r.i(2, 9) : r.nz(-9, 9), k = r.i(2, 9), t = i % 4;
      if (t === 0) return { q: X + ' + ' + k + ' = ' + n(x + k), a: X + ' = ' + n(x), c: ['sol', 'x+' + k + '-' + pc(x + k), x], w: [[X + ' + ' + k + ' − ' + b(k) + ' = ' + n(x + k) + ' − ' + b(k), 'Subtract from both sides.', 'Resta en los dos lados.'], [X + ' = ' + b(x), 'Simplify.', 'Simplifica.']] };
      if (t === 1) { var a = k * (!e && r.i(0, 1) ? -1 : 1); return { q: co(a, X) + ' = ' + n(a * x), a: X + ' = ' + n(x), c: ['sol', pc(a) + '*x-' + pc(a * x), x], w: [[F(co(a, X), b(a)) + ' = ' + F(n(a * x), b(a)), 'Divide both sides.', 'Divide los dos lados.'], [X + ' = ' + b(x), 'Simplify.', 'Simplifica.']] }; }
      if (t === 2) return { q: X + ' − ' + k + ' = ' + n(x - k), a: X + ' = ' + n(x), c: ['sol', 'x-' + k + '-' + pc(x - k), x], w: [[X + ' − ' + k + ' + ' + b(k) + ' = ' + n(x - k) + ' + ' + b(k), 'Add to both sides.', 'Suma en los dos lados.'], [X + ' = ' + b(x), 'Simplify.', 'Simplifica.']] };
      return { q: F(X, k) + ' = ' + n(x), a: X + ' = ' + n(x * k), c: ['sol', 'x/' + k + '-' + pc(x), x * k], w: [[b(k) + ' · ' + F(X, k) + ' = ' + n(x) + ' · ' + b(k), 'Multiply both sides.', 'Multiplica los dos lados.'], [X + ' = ' + b(x * k), 'Simplify.', 'Simplifica.']] }; } });
  skill({ id: 'E2', g: 'E', slo: ['1.1', '1.2', '1.3', '1.4', '3.1', '3.2'],
    t: ['Two-Step Equations', 'Ecuaciones de dos pasos'], d: SV,
    s: [['Undo the adding or subtracting first.', 'Then undo the multiplying or dividing.', 'Check: put your answer back in for x.'], ['Primero deshaz la suma o la resta.', 'Luego deshaz la multiplicación o la división.', 'Comprueba: pon tu respuesta en lugar de x.']],
    ask: ['Which number is not attached to x?', 'What undoes that?'], watch: ['Dividing first but only dividing part of the side', 'Losing a negative in front of x'],
    gen: function (r, e, i) { var x = e ? r.i(2, 8) : r.nz(-9, 9), k = r.i(1, 12) * (i % 2 ? -1 : 1), a = r.i(2, e ? 5 : 9), dv = i % 4 === 3, op = k > 0 ? ' − ' : ' + ', K2 = Math.abs(k), en = k > 0 ? 'Subtract from both sides.' : 'Add to both sides.', es = k > 0 ? 'Resta en los dos lados.' : 'Suma en los dos lados.';
      if (dv) { a = Math.min(a, 6); return { q: F(X, a) + pl(k) + ' = ' + n(x + k), a: X + ' = ' + n(a * x), c: ['sol', 'x/' + a + '+' + pc(k) + '-' + pc(x + k), a * x], w: [[F(X, a) + ' = ' + n(x + k) + op + b(K2), en, es], [F(X, a) + ' = ' + b(x), 'Simplify.', 'Simplifica.'], [X + ' = ' + b(a * x), 'Multiply both sides by ' + a + '.', 'Multiplica los dos lados por ' + a + '.']] }; }
      if (!e && i % 4 === 2) a = -a; var T = a * x + k;
      return { q: lin(a, X, k) + ' = ' + n(T), a: X + ' = ' + n(x), c: ['sol', pc(a) + '*x+' + pc(k) + '-' + pc(T), x], w: [[co(a, X) + ' = ' + n(T) + op + b(K2), en, es], [co(a, X) + ' = ' + b(a * x), 'Simplify.', 'Simplifica.'], [X + ' = ' + b(x), 'Divide both sides by ' + n(a) + '.', 'Divide los dos lados entre ' + n(a) + '.']] }; } });
  skill({ id: 'E3', g: 'E', slo: ['1.2', '1.5', '2.3'],
    t: ['Variables on Both Sides', 'Variables en los dos lados'], d: SV,
    s: [['Move the smaller x term by doing the opposite on both sides.', 'Move the plain number to the other side.', 'Divide by the number in front of x.'], ['Mueve el término con x menor haciendo lo opuesto en los dos lados.', 'Mueve el número solo al otro lado.', 'Divide entre el número que está frente a x.']],
    ask: ['Which x term will you move? How?', 'Do you have x on only one side now?'], watch: ['Combining x terms across the equal sign without using the opposite', 'Dividing before the numbers are moved'],
    gen: function (r, e, i) { var x = e ? r.i(1, 7) : r.nz(-8, 8), c = r.i(2, 5), d = r.i(2, e ? 4 : 6), a = c + d, k = r.i(1, 9) * (i % 2 ? -1 : 1), m = d * x + k; if (m === 0) { k += k > 0 ? 1 : -1; m = d * x + k; }
      return { q: lin(a, X, k) + ' = ' + lin(c, X, m), a: X + ' = ' + n(x), c: ['sol', a + '*x+' + pc(k) + '-(' + c + '*x+' + pc(m) + ')', x], w: [['{{' + co(d, X) + '}}' + pl(k) + ' = ' + n(m), 'Subtract ' + c + 'x from both sides.', 'Resta ' + c + 'x en los dos lados.'], [co(d, X) + ' = ' + b(m - k), (k > 0 ? 'Subtract ' : 'Add ') + Math.abs(k) + (k > 0 ? ' from' : ' to') + ' both sides.', (k > 0 ? 'Resta ' : 'Suma ') + Math.abs(k) + ' en los dos lados.'], [X + ' = ' + b(x), 'Divide both sides by ' + d + '.', 'Divide los dos lados entre ' + d + '.']] }; } });
  skill({ id: 'E4', g: 'E', slo: ['1.5', '2.1'],
    t: ['Solving Proportions', 'Resolver proporciones'], d: ['Solve each proportion.', 'Resuelve cada proporción.'],
    s: [['Multiply across the diagonals (cross multiply).', 'Set the two products equal.', 'Divide by the number in front of x.'], ['Multiplica en diagonal (productos cruzados).', 'Iguala los dos productos.', 'Divide entre el número que está frente a x.']],
    ask: ['Which numbers are across from each other?', 'What number is with x?'], watch: ['Multiplying straight across instead of diagonally', 'Cross multiplying when there is more than one fraction on a side'],
    gen: function (r, e, i) { var f = red(r, e), k = r.i(2, e ? 5 : 8), top = i % 2 === 0, A = f[0] * k, D = f[1] * k; return top
      ? { q: F(X, D) + ' = ' + F(f[0], f[1]), a: X + ' = ' + A, c: ['sol', 'x/' + D + '-' + rat(f[0], f[1]), A], w: [[f[1] + X + ' = ' + D + ' · ' + b(f[0]), 'Cross multiply.', 'Productos cruzados.'], [f[1] + X + ' = ' + b(D * f[0]), 'Simplify.', 'Simplifica.'], [X + ' = ' + b(A), 'Divide both sides by ' + f[1] + '.', 'Divide los dos lados entre ' + f[1] + '.']] }
      : { q: F(A, X) + ' = ' + F(f[0], f[1]), a: X + ' = ' + D, c: ['sol', A + '/x-' + rat(f[0], f[1]), D], w: [[co(f[0], X) + ' = ' + A + ' · ' + b(f[1]), 'Cross multiply.', 'Productos cruzados.'], [co(f[0], X) + ' = ' + b(A * f[1]), 'Simplify.', 'Simplifica.']].concat(f[0] > 1 ? [[X + ' = ' + b(D), 'Divide both sides by ' + f[0] + '.', 'Divide los dos lados entre ' + f[0] + '.']] : []) }; } });
  skill({ id: 'E5', g: 'E', slo: ['2.1', '2.2', '2.3', '2.4'],
    t: ['Solving for y', 'Despejar la y'], d: ['Solve each equation for y.', 'Despeja la y en cada ecuación.'],
    s: [['Move the x term to the other side by doing the opposite.', 'Write the x term first, then the number.', 'Divide every term by the number in front of y.'], ['Mueve el término con x al otro lado haciendo lo opuesto.', 'Escribe primero el término con x y luego el número.', 'Divide cada término entre el número que está frente a y.']],
    ask: ['What do you need to move to get y alone?', 'Did you divide every term?'], watch: ['Dividing only one term', 'Combining the x term with the plain number: 12 − 4x = 8x'],
    gen: function (r, e, i) { var B0 = r.i(2, e ? 4 : 6) * (!e && i % 2 ? -1 : 1), m = r.i(1, e ? 4 : 5) * (e || i % 4 < 2 ? -1 : 1), k = r.nz(-6, 6); if (e) k = Math.abs(k); var A = -m * B0, C = k * B0; if (A < 0 && !e && i % 4 === 0) { A = -A; m = -m; }
      return { q: co(A, X) + pt(B0, Y) + ' = ' + n(C), a: Y + ' = ' + lin(m, X, k), c: ['sol', 'y|' + pc(A) + '*x+' + pc(B0) + '*y-' + pc(C), pc(m) + '*x+' + pc(k)], w: [[co(B0, Y) + ' = {{' + co(-A, X) + '}}' + pl(C), (A > 0 ? 'Subtract ' : 'Add ') + co(Math.abs(A), 'x') + (A > 0 ? ' from' : ' to') + ' both sides.', (A > 0 ? 'Resta ' : 'Suma ') + co(Math.abs(A), 'x') + ' en los dos lados.'], [Y + ' = {{' + co(m, X) + '}} {{' + pl(k).trim() + '}}', 'Divide every term by ' + n(B0) + '.', 'Divide cada término entre ' + n(B0) + '.']] }; } });

  /* ================= F: coordinate plane ================= */
  skill({ id: 'F1', g: 'F', slo: ['2.1', '2.2', '2.4', '4.1', '3.4'], cnt: [1, 1, 6, 3], cols: 3, fig: true,
    t: ['Ordered Pairs', 'Pares ordenados'], d: ['Write the ordered pair, or plot the point.', 'Escribe el par ordenado o marca el punto.'],
    s: [['Start at the center, (0, 0).', 'x comes first: go right (+) or left (−).', 'y comes second: go up (+) or down (−).'], ['Empieza en el centro, (0, 0).', 'x va primero: ve a la derecha (+) o a la izquierda (−).', 'y va después: ve hacia arriba (+) o hacia abajo (−).']],
    ask: ['Which way does the first number move you?', 'Which way does the second number move you?'], watch: ['Switching x and y', 'Confusion when one number is 0'],
    gen: function (r, e, i, sec) { var x, y; do { x = r.i(-5, 5); y = r.i(-5, 5); } while (x === y || (e && i % 3 === 0 && (x < 0 || y < 0))); if (i % 5 === 4) y = 0; if (!x && !y) x = 3; if (x === y) x = -4; var nm = sec === 'ex' || sec === 'gd' || i % 2 === 0, P = '(' + n(x) + ', ' + n(y) + ')', g = grid({ pts: [[x, y]] });
      return { q: nm ? 'Name the point.' : 'Plot ' + P + '.', qes: nm ? 'Nombra el punto.' : 'Marca ' + P + '.', fig: nm ? g : grid({}), afig: nm ? '' : g, noline: !nm, a: P, uid: P, c: ['val', '0', 0], w: [[X + ' = ' + b(x), x < 0 ? 'Left ' + -x + '.' : x ? 'Right ' + x + '.' : 'No move left or right.', x < 0 ? -x + ' a la izquierda.' : x ? x + ' a la derecha.' : 'Sin mover a los lados.'], [Y + ' = ' + b(y), y < 0 ? 'Down ' + -y + '.' : y ? 'Up ' + y + '.' : 'No move up or down.', y < 0 ? -y + ' hacia abajo.' : y ? y + ' hacia arriba.' : 'Sin mover arriba ni abajo.'], ['(' + b(x) + ', ' + b(y) + ')', 'x first, then y.', 'Primero x, luego y.']] }; } });
  skill({ id: 'F2', g: 'F', slo: ['2.1', '2.2', '2.4'], cnt: [1, 1, 6, 3], cols: 3, fig: true,
    t: ['Slope From a Graph', 'Pendiente en una gráfica'], d: ['Find the slope of each line.', 'Encuentra la pendiente de cada recta.'],
    s: [['Find two points where the line crosses the corners of the grid.', 'Start at the left point. Count the rise: up is +, down is −.', 'Count the run to the right.', 'Slope = rise over run. Simplify.'], ['Encuentra dos puntos donde la recta cruza las esquinas de la cuadrícula.', 'Empieza en el punto de la izquierda. Cuenta cuánto sube (+) o baja (−).', 'Cuenta cuánto avanza a la derecha.', 'Pendiente = subida sobre avance. Simplifica.']],
    ask: ['Is the line going uphill or downhill from left to right?', 'How far up or down? How far right?'], watch: ['Writing run over rise', 'Missing the negative on a downhill line'],
    gen: function (r, e, i) { var u, v, x, y; do { v = r.i(1, 4); u = r.i(1, 4) * (i % 2 ? -1 : 1); x = r.i(-4, 0); y = r.i(-4, 4); } while (gcd(u, v) > 1 || Math.abs(y + u) > 5); return { q: '', fig: grid({ line: [[x, y], [x + v, y + u]], pts: [[x, y], [x + v, y + u]] }), a: frac(u, v), uid: u + '/' + v + '/' + x + '/' + y, c: ['val', rat(y + u + '-' + pc(y), x + v + '-' + pc(x)), rat(u, v)], w: [['rise = ' + b(u), u < 0 ? 'Down ' + -u + '.' : 'Up ' + u + '.', u < 0 ? 'Baja ' + -u + '.' : 'Sube ' + u + '.'], ['run = ' + b(v), 'Right ' + v + '.', v + ' a la derecha.'], [V('m') + ' = {{' + frac(u, v) + '}}', 'Rise over run.', 'Subida sobre avance.']] }; } });
  skill({ id: 'F3', g: 'F', slo: ['2.2'],
    t: ['Slope From Two Points', 'Pendiente con dos puntos'], d: ['Find the slope of the line through the points.', 'Encuentra la pendiente de la recta que pasa por los puntos.'],
    s: [['Label the points (x₁, y₁) and (x₂, y₂).', 'Put the numbers into the slope formula: (y₂ − y₁) over (x₂ − x₁).', 'Subtract on top. Subtract on the bottom.', 'Simplify.'], ['Marca los puntos como (x₁, y₁) y (x₂, y₂).', 'Pon los números en la fórmula: (y₂ − y₁) sobre (x₂ − x₁).', 'Resta arriba. Resta abajo.', 'Simplifica.']],
    ask: ['Which numbers are the y’s?', 'Did you start with the same point on top and bottom?'], watch: ['Putting x on top', 'Subtracting a negative incorrectly', 'Switching the order on the bottom only'],
    gen: function (r, e, i) { var a, c, x, y; do { a = r.nz(-6, 6); c = r.i(1, e ? 4 : 6); x = r.i(e ? 0 : -5, 4); y = r.i(e ? 0 : -6, 6); if (e) a = Math.abs(a) * (i % 2 ? -1 : 1); } while (e && y + a < 0); var X2 = x + c, Y2 = y + a, w = [[V('m') + ' = ' + F(b(Y2) + ' − ' + '{{' + p(y) + '}}', b(X2) + ' − ' + '{{' + p(x) + '}}'), 'Use the formula.', 'Usa la fórmula.'], [V('m') + ' = ' + F(b(a), b(c)), 'Subtract.', 'Resta.']]; if (gcd(a, c) > 1 || c === 1) w.push([V('m') + ' = {{' + frac(a, c) + '}}', 'Simplify.', 'Simplifica.']);
      return { q: '(' + n(x) + ', ' + n(y) + ') &nbsp;&amp;&nbsp; (' + n(X2) + ', ' + n(Y2) + ')', a: frac(a, c), w: w, c: ['val', rat(Y2 + '-' + pc(y), X2 + '-' + pc(x)), rat(a, c)] }; } });
  skill({ id: 'F4', g: 'F', slo: ['2.1', '2.2', '2.4'],
    t: ['Slope & y-Intercept From an Equation', 'Pendiente e intersección con y en una ecuación'], d: ['Find the slope (m) and the y-intercept (b).', 'Encuentra la pendiente (m) y la intersección con y (b).'],
    s: [['Match the equation to y = mx + b.', 'm is the number in front of x. If there is no number, it is 1 or −1.', 'b is the plain number, with its sign. If there isn’t one, it is 0.'], ['Compara la ecuación con y = mx + b.', 'm es el número frente a x. Si no hay número, es 1 o −1.', 'b es el número solo, con su signo. Si no hay, es 0.']],
    ask: ['What number is with x?', 'What sign goes with b?'], watch: ['Including x in the slope: m = 3x', 'Dropping the sign on b'],
    gen: function (r, e, i) { var f = i % 3 === 1 ? red(r, true) : [r.pick([1, 2, 3, 4, 5]), 1], s = r.i(0, 1) ? -1 : 1, k = i % 7 === 6 ? 0 : r.nz(-9, 9), ms = frac(s * f[0], f[1]), mx = f[1] === 1 ? co(s * f[0], X) : ms + X; return { q: Y + ' = ' + mx + (k ? pl(k) : ''), a: V('m') + ' = ' + ms + ', &nbsp;' + V('b') + ' = ' + n(k), c: ['val', rat(s * f[0], f[1]), rat(s * f[0], f[1])], w: [[V('m') + ' = {{' + ms + '}}', 'Number in front of x.', 'Número frente a x.'], [V('b') + ' = ' + b(k), 'Plain number with its sign.', 'Número solo con su signo.']] }; } });
  skill({ id: 'F5', g: 'F', slo: ['1.2', '2.4', '4.1'], cnt: [2, 2, 6, 2], fig: true,
    t: ['Number Lines & Interval Notation', 'Rectas numéricas y notación de intervalo'], d: ['Graph each inequality. Write it in interval notation.', 'Grafica cada desigualdad. Escríbela en notación de intervalo.'],
    s: [['Circle: open for < or >, closed for ≤ or ≥.', 'Shade left for less than. Shade right for greater than (when x is on the left).', 'Interval: write the smaller end first. Use ( ) for open and [ ] for closed. ∞ always gets ( ).'], ['Círculo: abierto para < o >, cerrado para ≤ o ≥.', 'Sombrea a la izquierda para menor que. Sombrea a la derecha para mayor que (cuando x está a la izquierda).', 'Intervalo: escribe primero el extremo menor. Usa ( ) para abierto y [ ] para cerrado. ∞ siempre lleva ( ).']],
    ask: ['Is the number itself a solution?', 'Try 0: does it work? So which way do you shade?'], watch: ['Shading the wrong way when x is on the right: 3 < x', 'Writing [−∞ or ∞]', 'Writing the bigger number first'],
    gen: function (r, e, i) { var o = OPS[i % 4], k = r.i(-7, 7), fl = !e && i % 4 === 3, A = nl({ rays: [ray(o, k)], dots: [[k, closed(o)]] }); return { q: fl ? n(k) + ' ' + SY[FL[o]] + ' ' + X : X + ' ' + SY[o] + ' ' + n(k), fig: nl(), afig: A, a: iv(o, k), c: ['ineq', 'x' + o + k, iv(o, k)], w: [['{{' + (closed(o) ? '●' : '○') + '}} ' + n(k), closed(o) ? 'Closed circle.' : 'Open circle.', closed(o) ? 'Círculo cerrado.' : 'Círculo abierto.'], ['{{' + (isG(o) ? '→' : '←') + '}}', isG(o) ? 'Shade right.' : 'Shade left.', isG(o) ? 'Sombrea a la derecha.' : 'Sombrea a la izquierda.'], ['{{' + iv(o, k) + '}}', 'Smaller end first.', 'Primero el extremo menor.']] }; } });

  /* ================= 1.2 ================= */
  function ineq(r, e, i) {   // multi-step; returns q, final op + number, worked steps
    var o = r.pick(OPS), x = e ? r.i(1, 7) : r.i(-7, 7), t = i % 4, L, k, q, w = [], a, m, c, f = o;
    if (t === 0 || (e && t === 3)) { a = -r.i(2, 6); k = r.nz(-9, 9); m = a * x + k; f = FL[o]; q = lin(a, X, k) + ' ' + SY[o] + ' ' + n(m); L = pc(a) + '*x+' + pc(k) + o + pc(m);
      w = [[co(a, X) + ' ' + SY[o] + ' ' + b(m - k), (k > 0 ? 'Subtract ' : 'Add ') + Math.abs(k) + '.', (k > 0 ? 'Resta ' : 'Suma ') + Math.abs(k) + '.'], [X + ' {{' + SY[f] + '}} ' + b(x), 'Divide by ' + n(a) + '. Flip the sign.', 'Divide entre ' + n(a) + '. Voltea el signo.']]; }
    else if (t === 1) { c = r.i(2, 4); a = c + r.i(2, 4); k = r.nz(-9, 9); m = (a - c) * x + k; if (!m) { k++; if (!k) k = 1; m = (a - c) * x + k; } q = lin(a, X, k) + ' ' + SY[o] + ' ' + lin(c, X, m); L = a + '*x+' + pc(k) + o + c + '*x+' + pc(m);
      w = [['{{' + co(a - c, X) + '}}' + pl(k) + ' ' + SY[o] + ' ' + n(m), 'Subtract ' + c + 'x.', 'Resta ' + c + 'x.'], [co(a - c, X) + ' ' + SY[o] + ' ' + b(m - k), (k > 0 ? 'Subtract ' : 'Add ') + Math.abs(k) + '.', (k > 0 ? 'Resta ' : 'Suma ') + Math.abs(k) + '.'], [X + ' ' + SY[o] + ' ' + b(x), 'Divide by ' + (a - c) + '.', 'Divide entre ' + (a - c) + '.']]; }
    else if (t === 2) { a = r.i(2, 5); k = r.nz(-6, 6); m = a * (x + k); q = a + '(' + lin(1, X, k) + ') ' + SY[o] + ' ' + n(m); L = a + '*(x+' + pc(k) + ')' + o + pc(m);
      w = [['{{' + lin(a, X, a * k) + '}} ' + SY[o] + ' ' + n(m), 'Distribute.', 'Distribuye.'], [co(a, X) + ' ' + SY[o] + ' ' + b(a * x), (k > 0 ? 'Subtract ' : 'Add ') + Math.abs(a * k) + '.', (k > 0 ? 'Resta ' : 'Suma ') + Math.abs(a * k) + '.'], [X + ' ' + SY[o] + ' ' + b(x), 'Divide by ' + a + '.', 'Divide entre ' + a + '.']]; }
    else { a = r.i(2, 4); c = a + r.i(2, 3); k = r.nz(-5, 5); m = (a - c) * x + a * k; f = FL[o]; q = a + '(' + lin(1, X, k) + ') ' + SY[o] + ' ' + lin(c, X, m); L = a + '*(x+' + pc(k) + ')' + o + c + '*x+' + pc(m);
      w = [['{{' + lin(a, X, a * k) + '}} ' + SY[o] + ' ' + lin(c, X, m), 'Distribute.', 'Distribuye.'], [co(a - c, X) + ' ' + SY[o] + ' ' + b((a - c) * x), 'Get x terms on the left, numbers on the right.', 'Pon las x a la izquierda y los números a la derecha.'], [X + ' {{' + SY[f] + '}} ' + b(x), 'Divide by ' + n(a - c) + '. Flip the sign.', 'Divide entre ' + n(a - c) + '. Voltea el signo.']]; }
    return { q: q, o: f, x: x, w: w, L: L };
  }
  var FLIP = ['Solve like an equation.', 'If you multiply or divide both sides by a negative number, flip the inequality sign.', 'Resuelve como una ecuación.', 'Si multiplicas o divides los dos lados por un número negativo, voltea el signo de desigualdad.'];
  skill({ id: '1.2-L1', g: '1.2', slo: [], lv: 1, t: ['Solving Inequalities', 'Resolver desigualdades'], d: ['Solve each inequality.', 'Resuelve cada desigualdad.'],
    s: [[FLIP[0], FLIP[1], 'Check with a number from your answer.'], [FLIP[2], FLIP[3], 'Comprueba con un número de tu respuesta.']],
    ask: ['What would you do if this were an equation?', 'Did you divide by a negative?'], watch: ['Flipping because the answer is negative, not because of dividing by a negative', 'Forgetting to flip'],
    gen: function (r, e, i) { var z = ineq(r, e, i); return { q: z.q, a: X + ' ' + SY[z.o] + ' ' + n(z.x), w: z.w, c: ['ineq', z.L, iv(z.o, z.x)] }; } });
  skill({ id: '1.2-L2', g: '1.2', slo: [], lv: 2, cnt: [2, 2, 6, 2], fig: true, t: ['Solve, Graph & Write the Interval', 'Resolver, graficar y escribir el intervalo'], d: ['Solve. Graph the solution. Write it in interval notation.', 'Resuelve. Grafica la solución. Escríbela en notación de intervalo.'],
    s: [[FLIP[0] + ' ' + FLIP[1], 'Graph: open circle for < or >, closed circle for ≤ or ≥. Shade the solutions.', 'Interval: smaller end first. ( ) for open or ∞, [ ] for closed.'], [FLIP[2] + ' ' + FLIP[3], 'Grafica: círculo abierto para < o >, cerrado para ≤ o ≥. Sombrea las soluciones.', 'Intervalo: primero el extremo menor. ( ) para abierto o ∞, [ ] para cerrado.']],
    ask: ['Which way does your shading go? Pick a number there and test it.', 'Bracket or parenthesis? Why?'], watch: ['Graph and interval that don’t match', 'Using a bracket with ∞'],
    gen: function (r, e, i) { var z = ineq(r, e, i), I = iv(z.o, z.x); return { q: z.q, fig: nl(), afig: nl({ rays: [ray(z.o, z.x)], dots: [[z.x, closed(z.o)]] }), a: X + ' ' + SY[z.o] + ' ' + n(z.x) + ', &nbsp;' + I, w: z.w.concat([['{{' + I + '}}', 'Interval notation.', 'Notación de intervalo.']]), c: ['ineq', z.L, I] }; } });
  function part(r, a, x, o, k) { return { q: lin(a, X, k) + ' ' + SY[o] + ' ' + n(a * x + k), L: a + '*x+' + pc(k) + o + pc(a * x + k) }; }
  var GI = ['Solve. Graph the solution. Write it in interval notation.', 'Resuelve. Grafica la solución. Escríbela en notación de intervalo.'];
  skill({ id: '1.2-L3a', g: '1.2', slo: [], lv: 3, cnt: [1, 2, 6, 2], fig: true, t: ['“And” Compound Inequalities', 'Desigualdades compuestas con “y”'], d: GI,
    s: [['Get x alone in the middle. Do the same thing to all 3 parts.', 'If you divide by a negative, flip both signs.', 'Graph: shade between the two numbers.', 'Interval: smaller number, larger number.'], ['Deja la x sola en medio. Haz lo mismo en las 3 partes.', 'Si divides entre un negativo, voltea los dos signos.', 'Grafica: sombrea entre los dos números.', 'Intervalo: número menor, número mayor.']],
    ask: ['Did you do it to all 3 parts?', 'What numbers make both sides true?'], watch: ['Only changing 2 of the 3 parts', 'Leaving the answer with the larger number first after flipping'],
    gen: function (r, e, i) { var a = r.i(2, 5), k = r.nz(-9, 9), x = r.i(-6, 2), z = x + r.i(2, 5), o1 = r.pick(['<', '<=']), o2 = r.pick(['<', '<=']), ng = !e && i % 3 === 2, w, q, L, l, h, I = (closed(o1) ? '[' : '(') + n(x) + ', ' + n(z) + (closed(o2) ? ']' : ')'), op = [(k > 0 ? 'Subtract ' : 'Add ') + Math.abs(k) + (k > 0 ? ' from' : ' to') + ' all 3 parts.', (k > 0 ? 'Resta ' : 'Suma ') + Math.abs(k) + ' en las 3 partes.'];
      if (!ng) { l = a * x + k; h = a * z + k; q = n(l) + ' ' + SY[o1] + ' ' + lin(a, X, k) + ' ' + SY[o2] + ' ' + n(h); L = l + o1 + a + '*x+' + pc(k) + '&' + a + '*x+' + pc(k) + o2 + h; w = [[b(a * x) + ' ' + SY[o1] + ' ' + co(a, X) + ' ' + SY[o2] + ' ' + b(a * z), op[0], op[1]], [b(x) + ' ' + SY[o1] + ' ' + X + ' ' + SY[o2] + ' ' + b(z), 'Divide all 3 parts by ' + a + '.', 'Divide las 3 partes entre ' + a + '.']]; }
      else { l = -a * z + k; h = -a * x + k; q = n(l) + ' ' + SY[o2] + ' ' + lin(-a, X, k) + ' ' + SY[o1] + ' ' + n(h); L = l + o2 + '-' + a + '*x+' + pc(k) + '&-' + a + '*x+' + pc(k) + o1 + h; w = [[b(-a * z) + ' ' + SY[o2] + ' ' + co(-a, X) + ' ' + SY[o1] + ' ' + b(-a * x), op[0], op[1]], [b(z) + ' {{' + SY[FL[o2]] + '}} ' + X + ' {{' + SY[FL[o1]] + '}} ' + b(x), 'Divide by ' + n(-a) + '. Flip both signs.', 'Divide entre ' + n(-a) + '. Voltea los dos signos.']]; }
      w.push(['{{' + I + '}}', 'Interval notation.', 'Notación de intervalo.']);
      return { q: q, fig: nl(), afig: nl({ rays: [[x, z]], dots: [[x, closed(o1)], [z, closed(o2)]] }), a: I, w: w, c: ['ineq', L, I] }; } });
  skill({ id: '1.2-L3b', g: '1.2', slo: [], lv: 3, cnt: [1, 2, 6, 2], fig: true, t: ['“Or” Compound Inequalities', 'Desigualdades compuestas con “o”'], d: GI,
    s: [['Solve each inequality by itself.', 'Graph both on the same number line.', 'Write both intervals. Put ∪ between them.'], ['Resuelve cada desigualdad por separado.', 'Grafica las dos en la misma recta numérica.', 'Escribe los dos intervalos. Pon ∪ entre ellos.']],
    ask: ['Does a number have to work in both, or just one?', 'Where does each piece of the graph go?'], watch: ['Shading between the numbers', 'Forgetting the ∪'],
    gen: function (r, e) { var a = r.i(2, 5), c = r.i(2, 5), k = r.nz(-9, 9), m = r.nz(-9, 9), x = r.i(-7, 0), z = x + r.i(2, 6), o1 = r.pick(['<', '<=']), o2 = r.pick(['>', '>=']); if (e) { a = 1; } var A = part(r, a, x, o1, k), C = part(r, c, z, o2, m), I = iv(o1, x) + ' ∪ ' + iv(o2, z);
      return { q: A.q + ' &nbsp;or&nbsp; ' + C.q, qes: A.q + ' &nbsp;o&nbsp; ' + C.q, fig: nl(), afig: nl({ rays: [ray(o1, x), ray(o2, z)], dots: [[x, closed(o1)], [z, closed(o2)]] }), a: I, w: [[X + ' ' + SY[o1] + ' ' + b(x), 'Solve the first one.', 'Resuelve la primera.'], [X + ' ' + SY[o2] + ' ' + b(z), 'Solve the second one.', 'Resuelve la segunda.'], ['{{' + iv(o1, x) + '}} ∪ {{' + iv(o2, z) + '}}', 'Interval notation.', 'Notación de intervalo.']], c: ['ineq', A.L + '|' + C.L, I] }; } });
  skill({ id: '1.2-L4', g: '1.2', slo: [], lv: 4, cnt: [2, 2, 6, 2], fig: true, t: ['No Solution or Infinite Solutions', 'Sin solución o soluciones infinitas'], d: ['Solve and graph. Write the solution in interval notation, or write “no solution.”', 'Resuelve y grafica. Escribe la solución en notación de intervalo o escribe “sin solución”.'],
    s: [['Solve each inequality by itself. Graph both.', '“And”: keep only where the graphs overlap. No overlap means no solution.', '“Or”: keep everything that is shaded. If the whole line is shaded, the answer is (−∞, ∞).'], ['Resuelve cada desigualdad por separado. Grafica las dos.', '“Y”: conserva solo donde las gráficas se cruzan. Si no se cruzan, no hay solución.', '“O”: conserva todo lo sombreado. Si toda la recta está sombreada, la respuesta es (−∞, ∞).']],
    ask: ['Is there any number that works in both?', 'Is any part of the line not shaded?'], watch: ['Mixing up “and” and “or”', 'Deciding before graphing'],
    gen: function (r, e, i) { var or = i % 2 === 0, x = r.i(-6, 1), z = x + r.i(2, 5), a = r.i(2, 4), c = r.i(2, 4), k = r.nz(-9, 9), m = r.nz(-9, 9), t = i % 3 === 2, A, C, lo = r.pick(['<', '<=']), hi = r.pick(['>', '>=']), I, R0, D0, ho, hoE;
      if (t) { /* regular one mixed in, so students have to decide */ if (or) { A = part(r, a, x, lo, k); C = part(r, c, z, hi, m); I = iv(lo, x) + ' ∪ ' + iv(hi, z); R0 = [ray(lo, x), ray(hi, z)]; D0 = [[x, closed(lo)], [z, closed(hi)]]; ho = [lo, x, hi, z]; } else { A = part(r, a, x, hi, k); C = part(r, c, z, lo, m); I = (closed(hi) ? '[' : '(') + n(x) + ', ' + n(z) + (closed(lo) ? ']' : ')'); R0 = [[x, z]]; D0 = [[x, closed(hi)], [z, closed(lo)]]; ho = [hi, x, lo, z]; } }
      else if (or) { A = part(r, a, z, lo, k); C = part(r, c, x, hi, m); I = '(−∞, ∞)'; R0 = [[null, null]]; D0 = []; ho = [lo, z, hi, x]; }
      else { A = part(r, a, x, lo, k); C = part(r, c, z, hi, m); I = 'no solution'; R0 = []; D0 = []; ho = [lo, x, hi, z]; }
      hoE = I === 'no solution' ? ['They don’t overlap.', 'No se cruzan.'] : I === '(−∞, ∞)' ? ['The whole line is shaded.', 'Toda la recta está sombreada.'] : ['Interval notation.', 'Notación de intervalo.'];
      return { q: A.q + ' &nbsp;' + (or ? 'or' : 'and') + '&nbsp; ' + C.q, qes: A.q + ' &nbsp;' + (or ? 'o' : 'y') + '&nbsp; ' + C.q, fig: nl(), afig: nl({ rays: R0, dots: D0 }), a: I, aes: I === 'no solution' ? 'sin solución' : I, w: [[X + ' ' + SY[ho[0]] + ' ' + b(ho[1]), 'Solve the first one.', 'Resuelve la primera.'], [X + ' ' + SY[ho[2]] + ' ' + b(ho[3]), 'Solve the second one.', 'Resuelve la segunda.'], ['{{' + I + '}}', hoE[0], hoE[1]]], c: ['ineq', A.L + (or ? '|' : '&') + C.L, I] }; } });

  /* seeded random numbers, so the same version code always makes the same page */
  function rng(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } var f = function () { h = h + 0x6D2B79F5 | 0; var t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    var i2 = function (a, z) { return a + Math.floor(f() * (z - a + 1)); }; return { i: i2, nz: function (a, z) { var v; do { v = i2(a, z); } while (!v); return v; }, pick: function (l) { return l[i2(0, l.length - 1)]; } }; }
  function build(k, seed, easy) {
    var r = rng(k.id + '|' + seed + '|' + (easy ? 1 : 0)), c = k.cnt || [2, 4, 8, 4], seen = {}, out = {};
    ['ex', 'gd', 'pr', 'ck', 'sc'].forEach(function (sec, si) {
      out[sec] = []; var N = sec === 'sc' ? 2 : c[si], off = sec === 'gd' ? c[0] : sec === 'ck' ? 1 : 0;
      for (var j = 0; j < N; j++) { var q, tries = 0, key; do { q = k.gen(r, easy, j + off, sec); key = q.uid || q.q; } while (seen[key] && ++tries < 300); seen[key] = 1; out[sec].push(q); }
    });
    return out;
  }
  window.IV = { groups: G, skills: K, build: build, numline: numline };
})();
