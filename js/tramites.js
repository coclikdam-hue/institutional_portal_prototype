/* Trámites, solicitudes y pagos */
const ESTADO = { revision: ['En revisión', ''], pago: ['Pago pendiente', 'oro'], devuelto: ['Devuelta', 'ambar'], completado: ['Finalizado', 'verde'] };
const chipEstado = s => chip(...ESTADO[s.estado]);

PANT.tramites = ([f = '']) => {
  const s = Api.sesion(), l = Api.tramites(), cats = [...new Set(l.map(t => t.categoria))], sel = cats.find(c => llano(c) === f);
  const mias = s ? Api.solicitudes() : [];
  return titulo('Trámites', s ? 'Pide, sigue y recibe tus documentos en línea.' : 'Conoce los requisitos y empieza cuando quieras.') +
    (s ? tarjeta('Mis solicitudes', mias.length ? `<ul class="lista">${mias.map(x => { const t = Api.tramite(x.tramite); return fila(t.icono, t.nombre, `<small>${x.id} · ${fecha(x.historial[0].fecha)}</small>${chipEstado(x)}`, boton({ pago: 'Pagar', devuelto: 'Corregir' }[x.estado] || 'Ver', 'tramite/' + x.id, x.estado === 'pago' || x.estado === 'devuelto' ? 'pri' : 'sec')); }).join('')}</ul>` : vacio('Aún no tienes solicitudes.')) : '') +
    `<h2 class="seccion">${s ? 'Iniciar un trámite' : 'Catálogo'}</h2><nav class="filtros" aria-label="Filtrar por categoría">${['Todos', ...cats].map((c, i) => `<a href="#/tramites${i ? '/' + llano(c) : ''}" ${(i ? c === sel : !sel) ? 'aria-current="true"' : ''}>${c}</a>`).join('')}</nav>
    <div class="rejilla">${l.filter(t => !sel || t.categoria === sel).map(t => `<article class="tarjeta servicio">${icoCaja(t.icono)}<h3>${t.nombre}</h3><p>${t.descripcion}</p><p class="meta">${chip(t.valor ? pesos(t.valor) : 'Sin costo')} ${chip(t.dias === 1 ? '1 día hábil' : t.dias + ' días hábiles')}</p>${boton('Iniciar', 'tramite/nuevo/' + t.id, 'sec')}</article>`).join('')}</div>`;
};

PANT.tramite = ([id, cual]) => {
  if (id === 'nuevo') return tramiteNuevo(cual);
  const s = Api.solicitud(id); if (!s) return PANT.noEncontrada();
  const t = Api.tramite(s.tramite), yo = Api.sesion(), dueno = s.persona === yo.id, admin = yo.id === 'administrativo';
  const pasos = ['Solicitud', 'Revisión', ...(t.valor ? ['Pago'] : []), 'Entrega'];
  const act = s.estado === 'completado' ? 9 : { revision: 1, devuelto: 1, pago: 2 }[s.estado];
  const principal = s.estado === 'pago' && dueno && !Api.activo('financiero') ? tarjeta('Pago en pausa', '<p>Los pagos en línea no están disponibles en este momento. Tu solicitud queda guardada y podrás pagar cuando se reactiven.</p>')
    : s.estado === 'pago' && dueno ? tarjeta('Resumen del pago', `<p><b>Concepto:</b> ${t.nombre}</p><p><b>Valor:</b> ${pesos(t.valor)}</p>${boton('Pagar en línea', 'pago/' + s.pago, 'pri total')}<p class="nota centro">${ico('candado', 18)} Pago seguro</p>`)
    : s.estado === 'completado' ? tarjeta('Tu trámite finalizó', `<p>${s.credencial ? 'El documento está listo. Cualquier persona puede confirmar su autenticidad con el código QR.' : `${t.entrega}: disponible.`}</p>${s.credencial ? boton('Ver documento', (dueno ? 'documento/' : 'verificar/') + s.credencial, 'pri total') : ''}`)
    : s.estado === 'devuelto' && dueno ? tarjeta('Corrige tu solicitud', `<p class="obs"><b>Observación:</b> ${esc(s.observacion)}</p><form class="forma una" data-form="reenviar" data-id="${s.id}">${campo('detalle', 'Detalle de la solicitud', s.detalle, { area: true })}<button class="btn pri">Reenviar solicitud</button></form>`)
    : s.estado === 'revision' && admin ? tarjeta('Revisar solicitud', dueno ? '<p>No puedes aprobar tu propia solicitud. La revisará otra persona de la oficina.</p>' : `<p><b>Detalle:</b> ${esc(s.detalle)}</p><form class="forma una" data-form="devolver" data-id="${s.id}">${campo('observacion', 'Observación para devolver', '', { area: true, filas: 2 })}<div class="acciones"><button type="button" class="btn pri" data-acc="aprobar" data-v="${s.id}">Aprobar</button><button class="btn sec">Devolver</button></div></form>`)
    : tarjeta('Estado', `<p>${{ revision: `Estamos revisando la solicitud. El tiempo estimado es de ${t.dias} ${t.dias === 1 ? 'día hábil' : 'días hábiles'}.`, pago: 'La solicitud está aprobada y espera el pago.', devuelto: 'Se devolvió con observaciones y espera la corrección.' }[s.estado]}</p><p><b>Detalle:</b> ${esc(s.detalle)}</p>`);
  const per = Api.persona(s.persona);
  return migas(['Inicio', 'inicio'], dueno ? ['Trámites', 'tramites'] : ['Solicitudes', 'solicitudes'], [t.nombre]) +
    `<div class="titulo junto"><h1 tabindex="-1">${t.nombre}</h1>${chipEstado(s)}</div>` +
    tarjeta('', `<h2 class="solo-movil">Progreso del trámite</h2><ol class="pasos">${pasos.map((x, i) => `<li class="${i < act ? 'hecho' : i === act ? 'actual' : ''}" ${i === act ? 'aria-current="step"' : ''}><i>${i < act ? ico('ok', 18) : ''}</i><strong>${i + 1}. ${x}</strong><small>${i < act ? 'Completado' : i === act ? (s.estado === 'devuelto' ? 'Con observaciones' : 'En proceso') : 'Pendiente'}</small></li>`).join('')}</ol>`) +
    `<div class="dos ancha"><div class="pila">${principal}${tarjeta('Historial', `<ol class="historial">${s.historial.map(h => `<li><i>${ico('ok', 14)}</i><div><strong>${h.titulo}</strong><small>${h.texto} el ${fecha(h.fecha)}</small></div></li>`).join('')}</ol>`)}</div>
    <div class="pila">${dueno ? '' : tarjeta('Quién solicita', `<div class="quien">${avatar(per.id, 48)}<div><strong>${esc(per.nombre)}</strong><small>${per.rol} · ${per.programa}</small><small>${per.codigo}</small></div></div>`)}
    ${tarjeta('Qué recibirás', `${t.documento ? miniDoc() : ''}<p class="centro"><strong>${t.entrega}</strong></p>`)}${dueno ? tarjeta('¿Necesitas ayuda?', `<p><small>Si tienes dudas sobre este trámite, contáctanos.</small></p><button class="btn sec total" data-acc="soporte" data-v="${esc(t.nombre)} (${s.id})">Escribir a soporte</button>`) : ''}</div></div>`;
};
const miniDoc = () => `<div class="mini-doc" aria-hidden="true">${escudo()}<i></i><i></i><i></i><i></i>${QR.svg('UC')}</div>`;

function tramiteNuevo(id) {
  const t = Api.tramite(id), p = Api.sesion(); if (!t) return PANT.noEncontrada();
  if (!t.perfiles.includes(p.id)) return titulo(t.nombre) + tarjeta('', vacio(`Este trámite es para ${t.perfiles.map(x => nombrePerfil(x).toLowerCase()).join(' y ')}.`, boton('Ver mis trámites', 'tramites', 'sec')));
  if (!Api.tramites().includes(t)) return PANT.noDisponible(t.nombre);
  const abierta = Api.solicitudes().find(s => s.tramite === id && s.estado !== 'completado');
  return migas(['Inicio', 'inicio'], ['Trámites', 'tramites'], [t.nombre]) + titulo(t.nombre, t.descripcion) +
    `<div class="dos ancha">${tarjeta('Tu solicitud', abierta ? `<p>Ya tienes una solicitud abierta de este trámite.</p>${boton('Ver solicitud ' + abierta.id, 'tramite/' + abierta.id)}` : `<dl class="ficha"><div><dt>Solicitante</dt><dd>${esc(p.nombre)}</dd></div><div><dt>Documento</dt><dd>${p.documento}</dd></div><div><dt>Programa</dt><dd>${p.programa}</dd></div><div><dt>Correo</dt><dd>${esc(p.correo)}</dd></div></dl>
    <form class="forma una" data-form="solicitar" data-id="${id}">${campo('detalle', 'Cuéntanos para qué lo necesitas', '', { area: true, ph: 'Por ejemplo: para postularme a una beca.' })}<label class="check"><input type="checkbox" required> Confirmo que mis datos son correctos y cumplo los requisitos.</label><button class="btn pri">Enviar solicitud</button></form>`)}
    <div class="pila">${tarjeta('Antes de empezar', `<ul class="requisitos">${t.requisitos.map(r => `<li>${ico('ok', 18)}${r}</li>`).join('')}</ul>`)}${tarjeta('Costo y tiempo', `<dl class="ficha una"><div><dt>Valor</dt><dd>${t.valor ? pesos(t.valor) : 'Sin costo'}</dd></div><div><dt>Tiempo estimado</dt><dd>${t.dias} ${t.dias === 1 ? 'día hábil' : 'días hábiles'}</dd></div><div><dt>Recibes</dt><dd>${t.entrega}</dd></div></dl>`)}</div></div>`;
}
FORM.solicitar = (d, f) => { const s = Api.solicitar(f.dataset.id, d.detalle); aviso(`Solicitud ${s.id} enviada.`); ir('tramite/' + s.id); };
FORM.reenviar = (d, f) => { Api.reenviar(f.dataset.id, d.detalle); aviso('Solicitud reenviada.'); pintar(); };
FORM.devolver = (d, f) => { Api.devolver(f.dataset.id, d.observacion); aviso('Solicitud devuelta con observaciones.'); pintar(); };
ACC.aprobar = el => { Api.aprobar(el.dataset.v); aviso('Solicitud aprobada.'); pintar(); };

/* Bandeja del administrativo */
PANT.solicitudes = ([f = 'revision']) => {
  if (Api.sesion().id !== 'administrativo') return PANT.noEncontrada();
  const l = Api.todasSolicitudes().filter(s => f === 'todas' || s.estado === f);
  return titulo('Solicitudes', 'Lo que la comunidad pide y su estado.') + `<nav class="filtros" aria-label="Filtrar por estado">${[['revision', 'Por revisar'], ['pago', 'En pago'], ['devuelto', 'Devueltas'], ['completado', 'Finalizadas'], ['todas', 'Todas']].map(([v, t]) => `<a href="#/solicitudes/${v}" ${v === f ? 'aria-current="true"' : ''}>${t}</a>`).join('')}</nav>` +
    (l.length ? `<ul class="lista tarjeta">${l.map(s => { const t = Api.tramite(s.tramite), p = Api.persona(s.persona); return fila(t.icono, t.nombre, `<small>${esc(p.nombre)}, ${p.rol.toLowerCase()} · ${s.id} · ${fecha(s.historial[0].fecha)}</small>${chipEstado(s)}`, boton(s.estado === 'revision' ? 'Revisar' : 'Ver', 'tramite/' + s.id, s.estado === 'revision' ? 'pri' : 'sec')); }).join('')}</ul>` : tarjeta('', vacio('No hay solicitudes en este estado.')));
};

/* Pagos */
const tarjetaNomina = l => tarjeta('Nómina', `<ul class="lista">${l.map((n, i) => fila('nomina', n.mes, `<small>Pagada el ${fecha(n.fecha)}</small><strong class="valor">${pesos(n.devengado - n.deducciones)}</strong>`, `<button class="btn sec" data-acc="nomina" data-v="${i}">Ver desprendible</button>`)).join('')}</ul>`);
PANT.pagos = () => {
  const conPagos = Api.activo('financiero'), nomina = Api.nomina();
  if (!conPagos) return nomina.length ? titulo('Nómina', 'Tus desprendibles de pago.') + tarjetaNomina(nomina) : PANT.noDisponible('Pagos');
  const l = Api.pagos(), pend = l.filter(p => p.estado === 'pendiente'), hechos = l.filter(p => p.estado === 'pagado'), nom = nomina;
  return titulo('Pagos', nom.length ? 'Tu nómina, tus pagos y tus comprobantes.' : 'Paga en línea y guarda tus comprobantes.') +
    (nom.length ? tarjetaNomina(nom) : '') +
    tarjeta('Por pagar', pend.length ? `<ul class="lista">${pend.map(p => fila('recibo', p.concepto, `<small>Vence el ${fecha(p.vence)}</small><strong class="valor">${pesos(p.valor)}</strong>${Api.dias(p.vence) <= 7 ? chip('Vence pronto') : ''}`, boton('Pagar', 'pago/' + p.id))).join('')}</ul>` : vacio('No tienes pagos pendientes.')) +
    tarjeta('Pagos realizados', hechos.length ? `<ul class="lista">${hechos.map(p => fila('pagos', p.concepto, `<small>${fecha(p.fecha)} · ${p.medio}</small><strong class="valor">${pesos(p.valor)}</strong>`, boton('Comprobante', 'comprobante/' + p.id, 'sec'))).join('')}</ul>` : vacio('Aquí verás tus comprobantes.'));
};
ACC.nomina = el => { const n = Api.nomina()[el.dataset.v]; modal('Desprendible · ' + n.mes, `<dl class="ficha una"><div><dt>Devengado</dt><dd>${pesos(n.devengado)}</dd></div><div><dt>Deducciones</dt><dd>${pesos(n.deducciones)}</dd></div><div><dt>Neto pagado</dt><dd><b>${pesos(n.devengado - n.deducciones)}</b></dd></div><div><dt>Fecha</dt><dd>${fecha(n.fecha)}</dd></div></dl><p class="nota">Valores ilustrativos.</p>`); };

PANT.pago = ([id]) => {
  const p = Api.pago(id); if (!p) return PANT.noEncontrada();
  if (p.estado !== 'pagado' && !Api.activo('financiero')) return PANT.noDisponible('Pagar en línea');
  if (p.estado === 'pagado') { const s = p.solicitud && Api.solicitud(p.solicitud);
    return migas(['Inicio', 'inicio'], ['Pagos', 'pagos'], ['Pago recibido']) + `<section class="tarjeta resultado bien">${ico('escudo', 44)}<h1 tabindex="-1">Pago recibido</h1><p>${esc(p.concepto)}</p><p class="total-valor">${pesos(p.valor)}</p><div class="acciones centro">${s?.credencial ? boton('Ver documento', 'documento/' + s.credencial) : ''}${boton('Ver comprobante', 'comprobante/' + id, s?.credencial ? 'sec' : 'pri')}${boton('Volver al inicio', 'inicio', 'sec')}</div></section>`; }
  return migas(['Inicio', 'inicio'], ['Pagos', 'pagos'], [p.concepto]) + titulo('Pagar en línea') + `<div class="dos ancha">${tarjeta('Elige cómo pagar', `<form data-form="pagar" data-id="${id}"><div class="medios">${[['PSE', 'Débito desde tu cuenta de ahorros o corriente'], ['Tarjeta', 'Crédito o débito'], ['Punto autorizado', 'Genera el recibo y paga en efectivo']].map(([m, t], i) => `<label><input type="radio" name="medio" value="${m}" ${i ? '' : 'checked'}><span><strong>${m}</strong><small>${t}</small></span></label>`).join('')}</div><button class="btn pri total">Pagar ${pesos(p.valor)}</button><p class="nota centro">${ico('candado', 18)} Pago simulado: no se piden ni se guardan datos bancarios.</p></form>`)}
  ${tarjeta('Resumen del pago', `<dl class="ficha una"><div><dt>Concepto</dt><dd>${esc(p.concepto)}</dd></div><div><dt>Referencia</dt><dd>${p.id}</dd></div><div><dt>Vence</dt><dd>${fecha(p.vence)}</dd></div><div><dt>Total</dt><dd><b>${pesos(p.valor)}</b></dd></div></dl>`)}</div>`;
};
FORM.pagar = (d, f) => { const b = f.querySelector('button'); if (b.disabled) return; b.disabled = true; b.textContent = 'Procesando el pago…'; const aqui = location.hash; setTimeout(() => { Api.pagar(f.dataset.id, d.medio); aviso('Pago recibido.'); if (location.hash === aqui) { pintar(); enfocar(); } }, 900); };

PANT.comprobante = ([id]) => {
  const p = Api.pago(id), u = Api.sesion(); if (!p || p.estado !== 'pagado') return PANT.noEncontrada();
  return migas(['Inicio', 'inicio'], ['Pagos', 'pagos'], ['Comprobante']) + `<div class="acciones no-imprimir"><button class="btn pri" data-acc="imprimir">Imprimir o guardar PDF</button></div><article class="documento"><header>${escudo()}<p>UNIVERSIDAD DE CUNDINAMARCA</p></header><h1 tabindex="-1">Comprobante de pago</h1><dl class="ficha"><div><dt>Referencia</dt><dd>${p.id}</dd></div><div><dt>Fecha</dt><dd>${fecha(p.fecha)}</dd></div><div><dt>Pagado por</dt><dd>${esc(u.nombre)}</dd></div><div><dt>Medio</dt><dd>${p.medio}</dd></div><div><dt>Concepto</dt><dd>${esc(p.concepto)}</dd></div><div><dt>Valor</dt><dd><b>${pesos(p.valor)}</b></dd></div></dl><p class="marca-demo">Documento de demostración, sin validez legal</p></article>`;
};
ACC.imprimir = () => print();
