/* Sello de los documentos que genera el Portal Institucional.
   Este archivo es idéntico en el portal y en el Verificador de Credenciales: si cambias uno, copia el otro.
   El QR lleva el código y una referencia de 20 caracteres, para que otro dispositivo pueda validarlo sin servidor:
     titular (1) + documento (1) + fecha AAMMDD (6) + sello (12)
   No incluye el nombre ni el documento del titular.
   Es una simulación: la clave es visible en el sitio. En la versión real, la universidad firma en su servidor. */
const Sello = (() => {
  const CLAVE = 'demo-portal-ucundinamarca';
  const TITULARES = { E: 'estudiante', P: 'profesor', X: 'exalumno', A: 'administrativo' };
  const cert = nombre => ({ tipo: 'Certificado', nombre, campo: '', rea: '' });
  const DOCUMENTOS = {
    A: cert('Certificado de estudios'), B: cert('Certificado de logros de aprendizaje'), C: cert('Duplicado de diploma'),
    D: cert('Copia del acta de grado'), E: cert('Carta de verificación de título'), F: cert('Certificado laboral'),
    G: { tipo: 'Microcredencial', nombre: 'Memoria del territorio', campo: 'CAC', rea: 'Completa todas las experiencias del momento.' }
  };
  const letra = (tabla, prueba) => Object.keys(tabla).find(k => prueba(tabla[k]));
  const huella = c => Huella.sha256([CLAVE, c.codigo, c.persona, c.tipo, c.nombre, c.campo || '', c.emitida, c.vence || '', c.rea || ''].join('|'));

  return {
    huella,
    /* Referencia que acompaña al código en el QR. Devuelve '' si el documento no está en la lista. */
    crear(c) {
      const t = letra(TITULARES, x => x === c.persona), d = letra(DOCUMENTOS, x => x.tipo === c.tipo && x.nombre === c.nombre && x.campo === (c.campo || '') && x.rea === (c.rea || ''));
      return t && d && !c.vence ? t + d + c.emitida.slice(2).replace(/-/g, '') + huella(c).slice(0, 12).toUpperCase() : '';
    },
    /* Reconstruye el documento a partir del QR. Devuelve null si algo fue cambiado. */
    abrir(codigo, ref) {
      const m = /^([A-Z])([A-Z])(\d\d)(\d\d)(\d\d)([0-9A-F]{12})$/.exec(ref);
      if (!m || !TITULARES[m[1]] || !DOCUMENTOS[m[2]]) return null;
      const c = { codigo, persona: TITULARES[m[1]], ...DOCUMENTOS[m[2]], emitida: `20${m[3]}-${m[4]}-${m[5]}`, vence: '' };
      return huella(c).slice(0, 12).toUpperCase() === m[6] ? c : null;
    },
    /* Código de 6 dígitos con el que el titular autoriza a ver sus datos */
    autorizacion: c => String(parseInt(Huella.sha256('autorizacion|' + huella(c)).slice(0, 12), 16) % 1e6).padStart(6, '0')
  };
})();
