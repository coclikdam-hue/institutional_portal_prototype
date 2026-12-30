/* Pantallas que no necesitan ingreso (algunas también se usan con sesión) */
const PERFILES = [
  ['estudiante', 'aprendizaje', 'Soy estudiante', 'Creadores de Oportunidad'],
  ['profesor', 'profesor', 'Soy profesor', 'Gestores del Conocimiento'],
  ['exalumno', 'exalumno', 'Soy exalumno', 'Comunidad de graduados'],
  ['administrativo', 'administrativo', 'Soy administrativo', 'Gestión universitaria']
];
const nombrePerfil = id => ({ publico: 'Público', estudiante: 'Estudiantes', profesor: 'Profesores', exalumno: 'Exalumnos', administrativo: 'Administrativos' }[id]);

PANT.portada = () => `
  <section class="heroe">
    <div class="heroe-texto">
      <span class="etiqueta">PORTAL DE SERVICIOS</span>
      <h1 tabindex="-1">Tu universidad,<br>en un solo lugar</h1>
      <p>Consulta, tramita y paga sin cambiar de sitio.</p>
      <form class="buscador grande" data-form="buscar" role="search">
        ${ico('buscar')}<input name="q" type="search" placeholder="¿Qué necesitas hacer hoy?" aria-label="¿Qué necesitas hacer hoy?" autocomplete="off">
        <button class="btn pri">Buscar</button>
      </form>
      <p class="populares">Trámites populares: ${[['admisiones', 'matrícula', 'Matrícula'], ['servicios-academicos', 'certificados', 'Certificados'], ['financiero', 'recibos', 'Recibos']].filter(x => Api.activo(x[0])).map(([, q, t]) => `<a class="chip" href="#/buscar/${q}">${t}</a>`).join(' ')}</p>
    </div>
    <div class="heroe-foto"><i class="puntos a"></i><i class="puntos b"></i>
      <svg class="arcos" viewBox="0 0 500 320" aria-hidden="true"><path fill="#b4d68a" d="M22 108C36 46 74 12 126 6 80 22 44 56 22 108z"/><path fill="#e5c25a" d="M376 308c54-8 90-46 100-104-2 66-42 104-100 104z"/><path fill="#9ccb6c" d="M470 66c0-22 10-34 28-38 0 24-8 36-28 38zM478 78c10 0 14 5 15 16-10-1-15-6-15-16zM6 286c0-20 9-32 28-36-1 22-9 33-28 36zM10 218c12 1 17 6 18 17-12-1-17-6-18-17z"/><path fill="#ecc66c" d="M473 72c8-5 16-5 24 0-8 6-16 6-24 0zM0 243c8-5 16-5 24 0-8 6-16 6-24 0z"/></svg>
      <img src="assets/img/portada.jpg" width="876" height="568" alt="Tres estudiantes comparten un computador en el campus">
    </div>
  </section>
  <section class="perfiles" aria-label="Elige tu perfil">${PERFILES.map(([id, i, t, m]) => `<a class="perfil" href="#/ingresar/${id}">${ico(i, 40)}<span><strong>${t}</strong><small>${m}</small></span>${ico('flecha')}</a>`).join('')}</section>
  <h2 class="seccion">Lo más consultado</h2>
  <nav class="consultado" aria-label="Lo más consultado">${[['matricula', 'Matrícula', 'tramite/nuevo/matricula', 'admisiones'], ['pagos', 'Pagos', 'pagos', 'financiero'], ['certificado', 'Certificados', 'buscar/certificados', 'servicios-academicos'], ['calendario', 'Horario', 'aprendizaje/horario'], ['biblioteca', 'Biblioteca', 'buscar/biblioteca']]
    .filter(x => !x[3] || Api.activo(x[3])).map(([i, t, r]) => `<a href="#/${r}"><span>${ico(i, 38)}</span>${t}</a>`).join('')}</nav>`;

/* CMA 3.0 abre con el perfil que corresponde a quien entra desde el portal */
const urlCma = (hash = '#/inicio') => Ecosistema.url('cma', `${hash}?perfil=${Api.sesion()?.id === 'administrativo' ? 'AdministradorGeneral' : 'GestorConocimiento'}`);
const abrirCma = (texto, clase = 'sec', hash) => `<a class="btn ${clase}" href="${esc(urlCma(hash))}">${texto}</a>`;
const tarjetaServicio = s => `<article class="tarjeta servicio">${icoCaja(s.icono)}<h3>${esc(s.nombre)}</h3><p>${esc(s.texto)}</p>${s.modulo === 'cma3' ? abrirCma('Abrir') : s.externo
  ? `<button class="btn sec" data-acc="externo" data-v="${esc(s.nombre)}">Abrir</button>` : boton('Abrir', s.ruta, 'sec')}</article>`;

PANT.servicios = ([filtro = '']) => {
  const l = Api.servicios().filter(s => !filtro || s.perfiles.includes(filtro));
  return titulo('Servicios', 'Todo lo que la universidad pone a tu alcance.') +
    `<nav class="filtros" aria-label="Filtrar por perfil">${[['', 'Todos'], ...['estudiante', 'profesor', 'exalumno', 'administrativo'].map(x => [x, nombrePerfil(x)])]
      .map(([v, t]) => `<a href="#/servicios${v && '/' + v}" ${v === filtro ? 'aria-current="true"' : ''}>${t}</a>`).join('')}</nav><div class="rejilla">${l.map(tarjetaServicio).join('')}</div>`;
};

PANT.vida = () => titulo('Vida universitaria', 'Cultura, bienestar y comunidad en todo el territorio.') +
  `<div class="rejilla">${[['corazon', 'Bienestar', 'Acompañamiento en salud, convivencia y permanencia.'], ['equipo', 'Campo cultural', 'Experiencias que conectan principios, usos y valores de la comunidad.'], ['laboratorio', 'Ciencia e innovación', 'Semilleros y proyectos que responden a problemas del territorio.']]
    .map(([i, t, x]) => `<article class="tarjeta servicio">${icoCaja(i)}<h3>${t}</h3><p>${x}</p></article>`).join('')}</div>
  <h2 class="seccion">Próximos eventos</h2>${listaEventos()}
  <h2 class="seccion">Dónde estamos</h2><ul class="sedes">${DATOS.sedes.map(s => `<li>${ico('lugar')}${s}</li>`).join('')}</ul>`;

const listaEventos = () => `<ul class="lista tarjeta">${[...DATOS.eventos].sort((a, b) => a.fecha.localeCompare(b.fecha)).map(e => {
  const si = Api.sesion() && Api.inscrito(e.id);
  return fila('calendario', e.nombre, `<small>${fecha(e.fecha)}, ${e.hora} · ${esc(e.lugar)}</small>${chip(si ? 'Inscripción confirmada' : e.tipo, si ? 'verde' : '')}`,
    Api.sesion() ? `<button class="btn ${si ? 'sec' : 'pri'}" data-acc="evento" data-v="${e.id}">${si ? 'Cancelar' : 'Inscribirme'}</button>` : boton('Ingresar', 'ingresar', 'sec'));
}).join('')}</ul>`;
ACC.evento = el => { aviso(Api.alternarInscripcion(el.dataset.v) ? 'Inscripción confirmada.' : 'Inscripción cancelada.'); pintar(); };
ACC.externo = el => modal(el.dataset.v, `<p>En la versión real, este botón abre <b>${esc(el.dataset.v)}</b> con tu misma sesión, sin volver a ingresar tus datos.</p><p>Este prototipo todavía no está conectado a ese sistema.</p><button class="btn pri" data-acc="cerrarModal">Entendido</button>`);

PANT.ingresar = ([sugerido]) => `<section class="ingreso tarjeta"><h1 tabindex="-1">Ingresar</h1>
  <p>Elige un perfil de demostración. En la versión real entrarás con tu cuenta institucional y un solo inicio de sesión.</p>
  <div class="ingreso-perfiles">${PERFILES.map(([id, , , m]) => { const p = Api.persona(id); return `<button data-acc="entrar" data-v="${id}" class="${id === sugerido ? 'sugerido' : ''}">${avatar(id, 48)}<span><strong>${esc(p.nombre)}</strong><small>${p.rol} · ${m}</small></span>${ico('flecha')}</button>`; }).join('')}</div>
  <p class="nota">${ico('candado', 18)} No se pide contraseña: todos los datos son ilustrativos.</p></section>`;
ACC.entrar = el => { Api.entrar(el.dataset.v); const v = volverA; volverA = ''; ir(v || 'inicio'); };

PANT.verificar = ([codigo = '']) => {
  let r = '';
  if (codigo) {
    const c = Api.credencial(codigo.toUpperCase());
    if (!c) r = `<section class="tarjeta resultado mal">${ico('cerrar', 44)}<h2>No encontramos este documento</h2><p>Revisa el código <b>${esc(codigo)}</b>. Si lo recibiste de otra persona, pídele el enlace original.</p></section>`;
    else {
      const v = Api.vigencia(c);
      r = `<section class="tarjeta resultado ${v === 'Vigente' ? 'bien' : v === 'Vencida' ? 'medio' : 'mal'}">${ico(v === 'Vigente' ? 'escudo' : 'alerta', 44)}
        <h2>${v === 'Vigente' ? 'Documento auténtico y vigente' : v === 'Vencida' ? 'Documento auténtico, pero vencido' : 'Documento revocado'}</h2>${c.motivo ? `<p>${esc(c.motivo)}</p>` : ''}
        <dl class="ficha"><div><dt>Documento</dt><dd>${c.tipo}: ${esc(c.nombre)}</dd></div><div><dt>Titular</dt><dd>${esc(Api.persona(c.persona).nombre)}</dd></div><div><dt>Emitido</dt><dd>${fecha(c.emitida)}</dd></div><div><dt>Vence</dt><dd>${c.vence ? fecha(c.vence) : 'Sin vencimiento'}</dd></div><div><dt>Código</dt><dd>${c.codigo}</dd></div></dl>${abrirVerificador(c.codigo)}</section>`;
    }
  }
  return titulo('Verificar una credencial', 'Escribe el código que aparece junto al QR del documento.') +
    `<form class="buscador grande suelto" data-form="verificar">${ico('buscar')}<input name="codigo" value="${esc(codigo)}" placeholder="UC-DIP-2023-0311" aria-label="Código del documento" required autocomplete="off"><button class="btn pri">Verificar</button></form>
    <p class="populares">Prueba con: ${[['UC-DIP-2023-0311', 'vigente'], ['UC-INS-2024-0105', 'vencida'], ['UC-CER-2025-0500', 'revocada']].map(([x, t]) => `<a class="chip" href="#/verificar/${x}">${x} (${t})</a>`).join(' ')}</p>${r}`;
};
FORM.verificar = d => ir('verificar/' + encodeURIComponent(d.codigo.trim()));

PANT.ayuda = () => {
  const t = Api.sesion() ? Api.tickets() : [];
  return titulo('Ayuda', 'Respuestas rápidas y soporte.') + `<div class="dos"><section class="tarjeta"><h2>Preguntas frecuentes</h2>${DATOS.faq.map(f => `<details><summary>${f.p}${ico('abajo', 20)}</summary><p>${f.r}</p></details>`).join('')}</section>
  <div class="pila">${Api.sesion() ? tarjeta('Escribir a soporte', `<form class="forma una" data-form="soporte">${campo('asunto', 'Asunto', asuntoSoporte)}${campo('mensaje', '¿En qué te ayudamos?', '', { area: true })}<button class="btn pri">Enviar mensaje</button></form>`)
    : tarjeta('Escribir a soporte', `<p>Ingresa para enviar un mensaje y seguir su respuesta.</p>${boton('Ingresar', 'ingresar')}`)}
  ${t.length ? tarjeta('Mis mensajes', `<ul class="lista">${t.map(x => `<li class="fila"><div><strong>${esc(x.asunto)}</strong><small>${x.id} · ${fecha(x.fecha)}</small></div><div class="fila-lado">${chip(x.estado, 'verde')}</div></li>`).join('')}</ul>`) : ''}</div></div>`;
};
let asuntoSoporte = '';
ACC.soporte = el => { asuntoSoporte = el.dataset.v; ir('ayuda'); };
FORM.soporte = d => { const t = Api.crearTicket(d.asunto, d.mensaje); asuntoSoporte = ''; aviso(`Mensaje ${t.id} enviado.`); pintar(); };

/* Búsqueda: servicios, trámites y personas */
function buscar(q) {
  const s = Api.sesion(), pal = llano(q).split(/\s+/).filter(Boolean).map(p => p.length > 4 ? p.replace(/e?s$/, '') : p);
  if (!pal.length) return [];
  const l = [
    ...Api.tramites().map(t => ({ t: t.nombre, sub: 'Trámite · ' + t.categoria, icono: t.icono, ruta: 'tramite/nuevo/' + t.id, x: t.claves + ' ' + t.descripcion })),
    ...Api.servicios().filter(v => !s || v.perfiles.includes(s.id)).map(v => ({ t: v.nombre, sub: 'Servicio', icono: v.icono, ruta: v.ruta, externo: v.externo, cma: v.modulo === 'cma3', x: v.claves + ' ' + v.texto })),
    ...(s ? DATOS.directorio.map(p => ({ t: p.nombre, sub: `Persona · ${p.cargo}, ${p.sede}`, icono: 'persona', correo: p.correo, x: '' })) : []),
    ...(s?.id === 'estudiante' ? DATOS.espacios.map(e => ({ t: e.nombre, sub: `Campo ${DATOS.camposTipo[e.tipo].nombre.toLowerCase()} · ${e.gestor}`, icono: 'libro', ruta: 'aprendizaje/' + e.id, x: '' })) : [])
  ];
  return l.map(r => { const a = llano(r.t), b = llano(`${r.t} ${r.sub} ${r.x}`); return { r, p: pal.every(p => b.includes(p)) ? 1 + pal.filter(p => a.includes(p)).length : 0 }; }).filter(x => x.p).sort((a, b) => b.p - a.p).map(x => x.r);
}
PANT.buscar = ([q = '']) => {
  const l = buscar(q);
  return titulo('Resultados', `${l.length} ${l.length === 1 ? 'resultado' : 'resultados'} para «${q}»`) + (l.length ? `<ul class="lista tarjeta">${l.map(r => fila(r.icono, r.t, `<small>${esc(r.sub)}</small>`,
    r.correo ? `<small>${r.correo}</small>` : r.cma ? abrirCma('Abrir') : r.externo ? `<button class="btn sec" data-acc="externo" data-v="${esc(r.t)}">Abrir</button>` : boton('Abrir', r.ruta, 'sec'))).join('')}</ul>`
    : tarjeta('', vacio('No encontramos nada con esas palabras. Prueba con «certificado», «pago» o «biblioteca».', boton('Ver servicios', 'servicios', 'sec'))));
};
FORM.buscar = d => { if (d.q.trim()) ir('buscar/' + encodeURIComponent(d.q.trim())); };
