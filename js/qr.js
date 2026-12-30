/* Generador de códigos QR (modo byte, corrección M, versiones 1 a 10), sin dependencias. */
const QR = (() => {
  const ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26], BLOQUES = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
  const alineacion = v => { if (v === 1) return []; const n = v * 4 + 17, k = Math.floor(v / 7) + 2; if (k === 2) return [6, n - 7]; return [6, (n - 7 + 6) / 2, n - 7]; };
  const crudos = v => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v >= 7) r -= 36; } return Math.floor(r / 8); };
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; };
  const divisor = g => { const r = Array(g).fill(0); r[g - 1] = 1; let raiz = 1; for (let i = 0; i < g; i++) { for (let j = 0; j < g; j++) { r[j] = mul(r[j], raiz); if (j + 1 < g) r[j] ^= r[j + 1]; } raiz = mul(raiz, 2); } return r; };
  const resto = (d, div) => { const r = div.map(() => 0); for (const b of d) { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => { r[i] ^= mul(c, f); }); } return r; };
  const MASC = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2,
    (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];

  function matriz(texto) {
    const bytes = [...new TextEncoder().encode(texto)];
    let v = 1; const cap = w => crudos(w) - ECC[w] * BLOQUES[w];
    while (v <= 10 && 4 + (v < 10 ? 8 : 16) + bytes.length * 8 > cap(v) * 8) v++;
    if (v > 10) throw new Error('Texto demasiado largo para el QR');
    const bits = [], pon = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    pon(4, 4); pon(bytes.length, v < 10 ? 8 : 16); bytes.forEach(b => pon(b, 8));
    const total = cap(v) * 8; pon(0, Math.min(4, total - bits.length)); pon(0, (8 - bits.length % 8) % 8);
    for (let p = 0xEC; bits.length < total; p ^= 0xEC ^ 0x11) pon(p, 8);
    const datos = []; for (let i = 0; i < bits.length; i += 8) datos.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    const nb = BLOQUES[v], ne = ECC[v], cr = crudos(v), cortos = nb - cr % nb, largo = Math.floor(cr / nb), div = divisor(ne), bl = [];
    for (let i = 0, k = 0; i < nb; i++) { const d = datos.slice(k, k += largo - ne + (i < cortos ? 0 : 1)), ec = resto(d, div); if (i < cortos) d.push(0); bl.push(d.concat(ec)); }
    const cod = []; for (let i = 0; i < bl[0].length; i++) bl.forEach((b, j) => { if (i !== largo - ne || j >= cortos) cod.push(b[i]); });

    const n = v * 4 + 17, m = Array.from({ length: n }, () => Array(n).fill(0)), f = m.map(r => r.map(() => 0));
    const fijo = (x, y, o) => { m[y][x] = o ? 1 : 0; f[y][x] = 1; };
    for (let i = 0; i < n; i++) { fijo(6, i, i % 2 === 0); fijo(i, 6, i % 2 === 0); }
    const visor = (cx, cy) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy; if (x >= 0 && x < n && y >= 0 && y < n) fijo(x, y, d !== 2 && d !== 4); } };
    visor(3, 3); visor(n - 4, 3); visor(3, n - 4);
    const al = alineacion(v), u = al.length - 1;
    al.forEach((x, i) => al.forEach((y, j) => { if ((i === 0 && j === 0) || (i === 0 && j === u) || (i === u && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) fijo(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
    const formato = k => {
      let r = k; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); const b = (k << 10 | r) ^ 0x5412, t = i => (b >>> i) & 1;
      for (let i = 0; i <= 5; i++) fijo(8, i, t(i)); fijo(8, 7, t(6)); fijo(8, 8, t(7)); fijo(7, 8, t(8)); for (let i = 9; i < 15; i++) fijo(14 - i, 8, t(i));
      for (let i = 0; i < 8; i++) fijo(n - 1 - i, 8, t(i)); for (let i = 8; i < 15; i++) fijo(8, n - 15 + i, t(i)); fijo(8, n - 8, 1);
    };
    formato(0);
    if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); const b = v << 12 | r; for (let i = 0; i < 18; i++) { const a = n - 11 + i % 3, c = Math.floor(i / 3), o = (b >>> i) & 1; fijo(a, c, o); fijo(c, a, o); } }
    let i = 0;
    for (let der = n - 1; der >= 1; der -= 2) { if (der === 6) der = 5; for (let ve = 0; ve < n; ve++) for (let j = 0; j < 2; j++) { const x = der - j, y = ((der + 1) & 2) === 0 ? n - 1 - ve : ve; if (!f[y][x] && i < cod.length * 8) { m[y][x] = (cod[i >>> 3] >>> (7 - (i & 7))) & 1; i++; } } }
    const aplica = k => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!f[y][x] && MASC[k](x, y) === 0) m[y][x] ^= 1; };
    const costo = () => {
      let c = 0, osc = 0;
      for (const g of [(a, b) => m[a][b], (a, b) => m[b][a]]) for (let a = 0; a < n; a++) {
        let run = 1, s = '' + g(a, 0);
        for (let b = 1; b < n; b++) { s += g(a, b); if (g(a, b) === g(a, b - 1)) { run++; if (run === 5) c += 3; else if (run > 5) c++; } else run = 1; }
        for (let b = 0; b + 11 <= n; b++) { const t = s.substr(b, 11); if (t === '10111010000' || t === '00001011101') c += 40; }
      }
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { osc += m[y][x]; if (x && y && m[y][x] === m[y - 1][x] && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x - 1]) c += 3; }
      return c + Math.floor(Math.abs(osc * 20 / (n * n) - 10)) * 10;
    };
    let mejor = 0, min = Infinity;
    for (let k = 0; k < 8; k++) { aplica(k); formato(k); const c = costo(); if (c < min) { min = c; mejor = k; } aplica(k); }
    aplica(mejor); formato(mejor);
    return m;
  }
  return {
    matriz,
    svg(texto, etiqueta) {
      const m = matriz(texto), n = m.length; let d = '';
      m.forEach((r, y) => r.forEach((o, x) => { if (o) d += `M${x + 4} ${y + 4}h1v1h-1z`; }));
      return `<svg class="qr" viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="${etiqueta || 'Código QR'}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path fill="#10231a" d="${d}"/></svg>`;
    }
  };
})();
