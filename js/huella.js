/* Huellas SHA-256 y cadena de registros. Se usa en la página y en herramientas/sellar.js.
   Está escrito a mano porque crypto.subtle no existe cuando el sitio se abre por http en la red local. */
const Huella = (() => {
  const primos = []; for (let n = 2; primos.length < 64; n++) if (primos.every(p => n % p)) primos.push(n);
  const frac = x => ((x - Math.floor(x)) * 2 ** 32) | 0;
  const K = primos.map(p => frac(Math.cbrt(p))), H0 = primos.slice(0, 8).map(p => frac(Math.sqrt(p)));
  const rot = (x, n) => (x >>> n) | (x << (32 - n));

  function sha256(texto) {
    const b = [...new TextEncoder().encode(texto)], largo = b.length * 8;
    b.push(128); while (b.length % 64 !== 56) b.push(0);
    for (let i = 7; i >= 0; i--) b.push(Math.floor(largo / 2 ** (8 * i)) & 255);
    const h = [...H0];
    for (let o = 0; o < b.length; o += 64) {
      const w = []; for (let i = 0; i < 16; i++) w[i] = b[o + i * 4] << 24 | b[o + i * 4 + 1] << 16 | b[o + i * 4 + 2] << 8 | b[o + i * 4 + 3];
      for (let i = 16; i < 64; i++) {
        const x = w[i - 15], y = w[i - 2];
        w[i] = (w[i - 16] + (rot(x, 7) ^ rot(x, 18) ^ x >>> 3) + w[i - 7] + (rot(y, 17) ^ rot(y, 19) ^ y >>> 10)) | 0;
      }
      let [a, c, d, e, f, g, j, k] = h;
      for (let i = 0; i < 64; i++) {
        const t1 = (k + (rot(f, 6) ^ rot(f, 11) ^ rot(f, 25)) + (f & g ^ ~f & j) + K[i] + w[i]) | 0;
        const t2 = ((rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + (a & c ^ a & d ^ c & d)) | 0;
        k = j; j = g; g = f; f = (e + t1) | 0; e = d; d = c; c = a; a = (t1 + t2) | 0;
      }
      [a, c, d, e, f, g, j, k].forEach((v, i) => { h[i] = (h[i] + v) | 0; });
    }
    return h.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
  }
  const CAMPOS = ['codigo', 'persona', 'tipo', 'nombre', 'campo', 'emitida', 'vence', 'rea'];
  return {
    sha256,
    contenido: (c, semilla) => sha256(semilla + JSON.stringify(CAMPOS.map(k => c[k]))),
    registro: r => sha256([r.n, r.evento, r.codigo, r.fecha, r.huella, r.previo].join('|'))
  };
})();
if (typeof module !== 'undefined') module.exports = Huella;
