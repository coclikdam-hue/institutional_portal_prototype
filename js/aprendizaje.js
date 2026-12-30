/* Mi aprendizaje (estudiante y profesor) y Mi trayectoria (exalumno) */
const DIAS = ['', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
const pestanas = (base, l, activa) => `<nav class="filtros" aria-label="Secciones">${l.map(([v, t]) => `<a href="#/${base}${v && '/' + v}" ${v === activa ? 'aria-current="true"' : ''}>${t}</a>`).join('')}</nav>`;
const horario = rol => { const c = clasesDe(rol), hoy = new Date(DATOS.hoy + 'T12:00:00Z').getUTCDay();
  return `<div class="semana">${[1, 2, 3, 4, 5].map(d => `<section class="tarjeta ${d === hoy ? 'hoy' : ''}"><h2>${DIAS[d]}${d === hoy ? ' ' + chip('Hoy', 'verde') : ''}</h2>${c.filter(x => x.dia === d).map(x => `<a class="clase ${x.tipo}" href="#/aprendizaje/${x.id}"><b>${x.ini} a ${x.fin}</b>${esc(x.nombre)}<small>${x.act} · ${x.lugar}</small></a>`).join('') || '<small>Sin encuentros</small>'}</section>`).join('')}</div>`; };
const fasesMca = actual => `<ol class="fases">${DATOS.fases.map((f, i) => `<li class="${i + 1 < actual ? 'hecha' : i + 1 === actual ? 'actual' : ''}" ${i + 1 === actual ? 'aria-current="step"' : ''}><i>${i + 1 < actual ? ico('ok', 16) : i + 1}</i>${f}</li>`).join('')}</ol>`;

PANT.aprendizaje = ([id = '', parte]) => {
  const p = Api.sesion();
  if (p.id === 'exalumno') return trayectoria();
  if (p.id === 'administrativo') return titulo('Mi aprendizaje') + tarjeta('', vacio('Tu perfil no tiene campos de aprendizaje asignados.', boton('Volver al inicio', 'inicio', 'sec')));
  const est = p.id === 'estudiante', cma = Api.activo('cma3') && Ecosistema.pad();
  if (id === 'cma') return cma && (!est || cma.publicado) ? detalleCma(cma, est) : PANT.noDisponible('Plan de aprendizaje', 'Este plan no está disponible en este momento.');
  if (id && !['horario', 'egreso'].includes(id)) return est ? detalleEspacio(id) : detalleGrupo(id, parte);
  const tabs = pestanas('aprendizaje', est ? [['', 'Mis campos'], ['horario', 'Horario'], ['egreso', 'Perfil de egreso']] : [['', 'Mis campos'], ['horario', 'Horario']], id);
  let c;
  if (id === 'horario') c = horario(p.id);
  else if (id === 'egreso' && est) c = tarjeta('Avance hacia tu perfil de egreso', `<p>Cada barra es un resultado esperado de aprendizaje (REA). El avance se calcula con las evidencias valoradas.</p>${DATOS.espacios.map(e => `<h3>${e.nombre} ${chip(DATOS.camposTipo[e.tipo].nombre)}</h3>${e.rea.map(r => barra(r.texto, r.avance, e.tipo === 'CAC')).join('')}`).join('')}`, 'largas');
  else c = Object.entries(DATOS.camposTipo).map(([t, i]) => { const l = est ? DATOS.espacios : Api.grupos();
    return `<section><h2 class="seccion">${i.largo} <small>${t}</small></h2><p class="sub">${i.texto}</p><div class="rejilla">${l.filter(e => e.tipo === t).map(e => `<a class="tarjeta campo-card" href="#/aprendizaje/${e.id}"><h3>${esc(e.nombre)}</h3><small>${est ? 'Con ' + e.gestor : `${e.grupo} · ${e.alumnos.length} estudiantes`}</small>${barra('Avance', est ? avanceDe(e) : e.avance, t === 'CAC')}<span>${est || !cma ? '' : chip('PAD: ' + e.pad.estado, e.pad.estado === 'Observado' ? 'ambar' : e.pad.estado === 'Aprobado' ? 'verde' : '')}<small>Fase ${e.fase}: ${DATOS.fases[e.fase - 1]}</small></span></a>`).join('')}${est && cma && cma.publicado && t === cma.tipo ? tarjetaCma(cma, 'Aprobado en CMA 3.0. Conoce sus resultados esperados.', chip('Nuevo', 'verde')) : ''}</div></section>`; }).join('') +
    (!est && cma ? `<section><h2 class="seccion">En planeación <small>CMA 3.0</small></h2><p class="sub">El estado se actualiza con lo que pasa en CMA 3.0.</p><div class="rejilla">${tarjetaCma(cma, 'Responsable: ' + cma.responsable, chip('PAD: ' + cma.estadoNombre, tonoPad(cma)))}</div></section>` : '');
  return titulo('Mi aprendizaje', est ? 'Tus campos, encuentros y resultados del periodo.' : 'Los campos que acompañas este periodo.', chip('Periodo ' + DATOS.periodo)) + tabs + c;
};

/* Plan de aprendizaje que vive en CMA 3.0. El portal solo lo muestra. */
const tonoPad = c => c.estado === 'OBSERVADO' ? 'ambar' : c.estado.startsWith('APROBADO') ? 'verde' : '';
const tarjetaCma = (c, texto, etiqueta) => `<a class="tarjeta campo-card" href="#/aprendizaje/cma"><h3>${esc(c.campo)}</h3><small>${esc(texto)}</small><span style="margin-top:10px">${etiqueta}</span></a>`;
function detalleCma(c, est) {
  const NIVEL = { FACULTAD: 'Revisión de Facultad', EFAD: 'Revisión EFAD' };
  return migas(['Inicio', 'inicio'], ['Mi aprendizaje', 'aprendizaje'], [c.campo]) + titulo(c.campo, `${DATOS.camposTipo[c.tipo].largo} · ${c.codigo}`, est ? chip('Nuevo', 'verde') : chip(c.estadoNombre, tonoPad(c))) +
    `<div class="dos ancha">${tarjeta('Resultados esperados de aprendizaje', `<ul class="simple">${c.rea.map(r => `<li><strong>${esc(r.verbo)} ${esc(r.descripcion)}</strong><small>Peso: ${esc(r.porcentaje)} %</small></li>`).join('')}</ul>`)}
    <div class="pila">${est ? tarjeta('Con quién lo verás', `<p>${esc(c.responsable)}</p><p><small>El plan ya fue revisado y aprobado por la universidad.</small></p>`)
      : tarjeta('Plan de Aprendizaje Digital', `<p>${chip(c.estadoNombre, tonoPad(c))}</p><p>Responsable: ${esc(c.responsable)}</p>${c.observaciones.length ? c.observaciones.map(o => `<div class="obs" style="margin-top:12px"><strong>${esc(NIVEL[o.nivel] || 'Revisión')}</strong><p>${esc(o.texto)}</p></div>`).join('') : '<p>No hay observaciones por atender.</p>'}<p style="margin-top:14px">${abrirCma('Abrir en CMA 3.0', 'pri', '#/campos/' + c.id)}</p>`)}</div></div>`;
}

function detalleEspacio(id) {
  const e = DATOS.espacios.find(x => x.id === id); if (!e) return PANT.noEncontrada();
  const tono = { Lograda: 'verde', 'En curso': 'ambar' };
  return migas(['Inicio', 'inicio'], ['Mi aprendizaje', 'aprendizaje'], [e.nombre]) + titulo(e.nombre, `${DATOS.camposTipo[e.tipo].largo} · ${e.creditos} créditos · Con ${e.gestor}`, `<button class="btn pri" data-acc="externo" data-v="Moodle">Abrir en Moodle</button>`) +
    `<div class="dos ancha"><div class="pila">${tarjeta('Resultados esperados de aprendizaje', `${barra('Avance total', avanceDe(e), e.tipo === 'CAC')}<ul class="rea">${e.rea.map(r => `<li><p>${r.texto} <small>Peso: ${r.peso} %</small></p>${barra('Logro', r.avance, e.tipo === 'CAC')}</li>`).join('')}</ul>`)}
    ${tarjeta('Experiencias', `<ul class="lista">${e.experiencias.map(x => `<li class="fila"><div><strong>${x.nombre}</strong><small>${x.estado === 'Lograda' ? 'Lograda el' : 'Fecha:'} ${fecha(x.fecha)}</small></div><div class="fila-lado">${chip(x.estado, tono[x.estado])}</div></li>`).join('')}</ul>`)}</div>
    <div class="pila">${tarjeta('Metodología Campo de Aprendizaje', fasesMca(e.fase))}${tarjeta('Encuentros', `<ul class="simple">${e.horario.map(h => `<li><strong>${DIAS[h.dia]}, ${h.ini} a ${h.fin}</strong><small>${h.act} · ${h.lugar}</small></li>`).join('')}</ul>`)}${tarjeta('Dimensiones', e.dimensiones.map(d => chip(d)).join(' '))}</div></div>`;
}

function detalleGrupo(id, parte) {
  const g = Api.grupo(id); if (!g) return PANT.noEncontrada();
  const a = g.asistencia[DATOS.hoy], pad = g.pad, hayClase = g.horario.some(h => h.dia === new Date(DATOS.hoy + 'T12:00:00Z').getUTCDay());
  const asistencia = tarjeta('Asistencia de hoy', hayClase ? `<p>${fecha(DATOS.hoy)}. ${a ? chip(a.sincronizada ? 'Registrada' : 'Guardada en este dispositivo', a.sincronizada ? 'verde' : 'ambar') : 'Marca quién asistió al encuentro.'}</p>
    <form data-form="asistencia" data-id="${id}"><ul class="asistencia">${g.alumnos.map((n, i) => `<li><label><input type="checkbox" name="a${i}" ${!a || a.lista[i] ? 'checked' : ''}><span>${esc(n)}</span></label></li>`).join('')}</ul><button class="btn pri">${a ? 'Actualizar asistencia' : 'Registrar asistencia'}</button></form>` : vacio('Hoy no hay encuentro de este campo.'), 'ancla-asistencia');
  const obs = !Api.activo('cma3') ? '' : tarjeta('Plan de Aprendizaje Digital', `<p>${chip(pad.estado, pad.estado === 'Observado' ? 'ambar' : pad.estado === 'Aprobado' ? 'verde' : '')} Versión ${pad.version}</p>${pad.observaciones.length ? `<form class="forma una" data-form="pad" data-id="${id}">${pad.observaciones.map((o, i) => `<div class="obs"><strong>${o.de}</strong> <small>${fecha(o.fecha)}</small><p>${o.texto}</p>${pad.estado === 'Observado' ? campo('r' + i, 'Tu respuesta', o.respuesta, { area: true, filas: 2 }) : `<p class="resp"><b>Tu respuesta:</b> ${esc(o.respuesta)}</p>`}</div>`).join('')}${pad.estado === 'Observado' ? '<button class="btn pri">Responder y enviar a revisión</button>' : ''}</form>` : '<p>No hay observaciones por atender.</p>'}${abrirCma('Abrir CMA 3.0')}`, 'ancla-pad');
  const al = g.alerta, alerta = al ? tarjeta('Alerta temprana', `<p><strong>${esc(al.alumno)}</strong></p><p>${al.motivo}</p>${al.atendida ? `<p>${chip('Atendida', 'verde')} ${esc(al.atendida)}</p>` : `<form class="forma una" data-form="alerta" data-id="${id}">${campo('accion', 'Acción de acompañamiento', '', { opciones: ['Contacté al estudiante', 'Remití a Bienestar', 'Acordé un plan de nivelación'] })}<button class="btn pri">Guardar seguimiento</button></form>`}`, 'ancla-alerta') : '';
  return migas(['Inicio', 'inicio'], ['Mi aprendizaje', 'aprendizaje'], [g.nombre]) + titulo(g.nombre, `${DATOS.camposTipo[g.tipo].largo} · ${g.grupo} · ${g.alumnos.length} estudiantes`, `<button class="btn sec" data-acc="externo" data-v="Moodle">Abrir en Moodle</button>`) +
    `<div class="dos ancha"><div class="pila">${asistencia}${obs}</div><div class="pila">${alerta}${tarjeta('Avance del grupo', barra('Logro promedio', g.avance, g.tipo === 'CAC'))}${tarjeta('Metodología Campo de Aprendizaje', fasesMca(g.fase))}</div></div>`;
}
FORM.asistencia = (d, f) => { const n = [...f.querySelectorAll('input')].map(i => i.checked); Api.guardarAsistencia(f.dataset.id, n); aviso(navigator.onLine ? `Asistencia registrada: ${n.filter(Boolean).length} de ${n.length}.` : 'Sin conexión: quedó guardada en este dispositivo.'); pintar(); };
FORM.pad = (d, f) => { Api.responderPad(f.dataset.id, Object.values(d)); aviso('Respuestas enviadas a revisión.'); pintar(); };
FORM.alerta = (d, f) => { Api.atenderAlerta(f.dataset.id, d.accion); aviso('Seguimiento guardado.'); pintar(); };

function trayectoria() {
  const p = Api.sesion();
  return titulo('Mi trayectoria', `${p.programa} · ${p.sede}`) + `<div class="dos ancha"><div class="pila">${tarjeta('Tu recorrido', `<ol class="historial">${DATOS.trayectoria.map(t => `<li><i>${ico('ok', 14)}</i><div><strong>${t.titulo}</strong><small>${fecha(t.fecha)}</small><p>${t.texto} ${t.credencial ? `<a href="#/credencial/${t.credencial}">Ver credencial</a>` : ''}</p></div></li>`).join('')}</ol>`)}</div>
  <div class="pila">${tarjeta('Vida laboral', `<dl class="ficha una"><div><dt>Situación</dt><dd>${esc(p.situacion)}</dd></div>${p.empresa ? `<div><dt>Organización</dt><dd>${esc(p.empresa)}</dd></div><div><dt>Cargo</dt><dd>${esc(p.cargo)}</dd></div>` : ''}<div><dt>Relación con tu carrera</dt><dd>${esc(p.relacion)}</dd></div></dl>${boton('Actualizar', 'perfil', 'sec')}`)}${tarjeta('Perfil de egreso', DATOS.egreso.map(e => barra(e.nombre, e.avance)).join(''), 'largas')}${tarjeta('Documentos de grado', `<p>Pide copias, duplicados o una carta para validar tu título.</p>${boton('Ver trámites', 'tramites', 'sec')}`)}</div></div>`;
}

/* Oportunidades para exalumnos */
PANT.oportunidades = ([t = '']) => {
  const tabs = pestanas('oportunidades', [['', 'Empleo'], ['formacion', 'Formación'], ['eventos', 'Eventos'], ['mentoria', 'Mentoría']], t), p = Api.sesion();
  const c = t === 'eventos' ? listaEventos() : t === 'formacion' ? `<ul class="lista tarjeta">${DATOS.continua.filter(x => !x.valor || Api.activo('financiero')).map(x => { const si = Api.inscrito(x.id); return fila('libro', x.nombre, `<small>${x.horas} horas · ${x.modalidad} · Inicia el ${fecha(x.inicio)}</small>${chip(si ? 'Inscripción registrada' : x.valor ? pesos(x.valor) : 'Sin costo', si ? 'verde' : '')}`, si ? boton('Ver pagos', 'pagos', 'sec') : `<button class="btn pri" data-acc="curso" data-v="${x.id}">Inscribirme</button>`); }).join('')}</ul>`
    : t === 'mentoria' ? tarjeta('Acompaña a un estudiante', `<p>Comparte una hora al mes con estudiantes de tu programa. Te contactaremos para acordar el primer encuentro.</p><p>${p.mentor ? chip('Haces parte del programa', 'verde') : ''}</p><button class="btn ${p.mentor ? 'sec' : 'pri'}" data-acc="mentor">${p.mentor ? 'Retirarme' : 'Quiero ser mentor'}</button>`)
    : `<ul class="lista tarjeta">${DATOS.ofertas.map(o => { const si = Api.inscrito(o.id); return fila('maletin', o.cargo, `<small>${o.empresa} · ${o.lugar} · ${o.modalidad}. Cierra el ${fecha(o.cierre)}</small>${chip(si ? 'Postulación enviada' : o.area, si ? 'verde' : '')}`, `<button class="btn ${si ? 'sec' : 'pri'}" data-acc="oferta" data-v="${o.id}">${si ? 'Retirar' : 'Postularme'}</button>`); }).join('')}</ul>`;
  return titulo('Oportunidades', 'Empleo, formación y comunidad para seguir creciendo.') + tabs + c;
};
ACC.oferta = el => { aviso(Api.alternarInscripcion(el.dataset.v) ? 'Postulación enviada.' : 'Postulación retirada.'); pintar(); };
ACC.curso = el => { const p = Api.inscribirCurso(DATOS.continua.find(c => c.id === el.dataset.v)); if (p) { aviso('Inscripción registrada. Completa el pago.'); ir('pago/' + p.id); } else { aviso('Inscripción registrada.'); pintar(); } };
ACC.mentor = () => { const m = !Api.sesion().mentor; Api.actualizarPersona({ mentor: m }); aviso(m ? 'Gracias por sumarte al programa.' : 'Saliste del programa de mentoría.'); pintar(); };
