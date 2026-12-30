/* Inicio de cada perfil */
const ICONO_ACT = { 'Encuentro del campo': 'profesor', 'Trabajo en equipo': 'equipo', 'Laboratorio': 'laboratorio', 'Encuentro cultural': 'equipo' };
const avanceDe = e => Math.round(e.rea.reduce((s, r) => s + r.peso * r.avance, 0) / 100);
const promedio = l => Math.round(l.reduce((a, b) => a + b, 0) / l.length);
const clasesDe = rol => (rol === 'estudiante' ? DATOS.espacios : Api.grupos()).flatMap(e => e.horario.map(h => ({ ...h, nombre: e.nombre, id: e.id, tipo: e.tipo })))
  .sort((a, b) => a.dia - b.dia || parseInt(a.ini) - parseInt(b.ini));

function agenda(rol) {
  if (rol === 'exalumno') return { t: 'Próximas fechas', l: [...DATOS.eventos].sort((a, b) => a.fecha.localeCompare(b.fecha)).filter(e => e.id !== 'ev-3').slice(0, 3).map(e => [fechaCorta(e.fecha), { Empleo: 'maletin', Comunidad: 'equipo' }[e.tipo] || 'corazon', e.nombre, 'oportunidades/eventos']) };
  if (rol === 'administrativo') return { t: 'Hoy', l: [['8:00', 'tramites', 'Revisión de solicitudes', 'solicitudes'], ['11:00', 'equipo', 'Comité de matrícula', 'solicitudes'], ['15:00', 'ayuda', 'Atención en línea', 'ayuda']] };
  const dia = new Date(DATOS.hoy + 'T12:00:00Z').getUTCDay();
  return { t: 'Hoy', l: clasesDe(rol).filter(c => c.dia === dia).map(c => [c.ini, ICONO_ACT[c.act], c.act, 'aprendizaje/' + c.id, `${c.nombre}, ${c.lugar}`]) };
}

function avancePorCampo(rol) {
  const l = rol === 'estudiante' ? DATOS.espacios.map(e => [e.tipo, avanceDe(e)]) : Api.grupos().map(g => [g.tipo, g.avance]);
  return Object.keys(DATOS.camposTipo).map(t => [t, promedio(l.filter(x => x[0] === t).map(x => x[1]))]);
}

const filaPendiente = p => fila(p.icono, p.titulo, `${p.sub ? `<small>${esc(p.sub)}</small>` : ''}${chip(p.chip, p.tono)}`, boton(p.boton, p.ruta, p.tono ? 'sec' : 'pri'));

PANT.inicio = () => {
  const p = Api.sesion(), pend = Api.pendientes(), a = agenda(p.id);
  const cred = Api.credenciales().filter(c => Api.vigencia(c) === 'Vigente' && ['Insignia', 'Microcredencial', 'Diploma'].includes(c.tipo));
  const tarjetaCred = tarjeta('Mis credenciales', `<div class="mis-cred"><a href="#/credenciales" aria-label="Ver mis credenciales">${cred.slice(0, 2).map(c => insignia(c.color)).join('')}</a>${chip('Verificable')}<a class="mini-qr" href="#/credencial/${p.carne}">${QR.svg(enlaceVerificar(p.carne), 'Código QR de tu carné digital')}<small>Código QR único</small></a></div>`);
  const servicios = l => tarjeta('Mis servicios', `<div class="mis-serv">${l.filter(x => !x[3] || Api.activo(x[3])).map(([i, t, r]) => r === 'cma' ? `<a href="${esc(urlCma())}">${ico(i, 28)}${t}</a>` : r ? `<a href="#/${r}">${ico(i, 28)}${t}</a>` : `<button data-acc="externo" data-v="${t}">${ico(i, 28)}${t}</button>`).join('')}</div>`);
  const campos = () => tarjeta('Mis campos de aprendizaje', `<a class="barras" href="#/aprendizaje" aria-label="Ver mis campos de aprendizaje">${avancePorCampo(p.id).map(([t, v]) => barra(DATOS.camposTipo[t].nombre, v, t === 'CAC')).join('')}</a>`);
  const lado = {
    estudiante: () => campos() + tarjetaCred,
    profesor: () => campos() + servicios([['libro', 'CMA 3.0', 'cma', 'cma3'], ['moodle', 'Moodle'], ['nomina', 'Nómina', 'pagos', 'talento']]),
    exalumno: () => tarjeta('Ofertas para ti', `<ul class="simple">${DATOS.ofertas.slice(0, 3).map(o => `<li><a href="#/oportunidades"><strong>${o.cargo}</strong><small>${o.empresa} · ${o.lugar}</small></a></li>`).join('')}</ul>`) + tarjetaCred,
    administrativo: () => { const s = Api.todasSolicitudes(), n = e => s.filter(x => x.estado === e).length;
      return tarjeta('Solicitudes', `<div class="cifras">${[['Por revisar', n('revision')], ['En pago', n('pago')], ['Finalizadas', n('completado')]].map(([t, v]) => `<a href="#/solicitudes"><b>${v}</b><span>${t}</span></a>`).join('')}</div>`) + servicios([['nomina', 'Nómina', 'pagos', 'talento'], ['libro', 'CMA 3.0', 'cma', 'cma3'], ['escudo', 'Verificar', 'verificar']]); }
  }[p.id]();
  return titulo('Hola, ' + p.corto, pend.length ? `Tienes ${pend.length} ${pend.length === 1 ? 'pendiente' : 'pendientes'} esta semana` : 'Estás al día esta semana', chip('Periodo ' + DATOS.periodo)) +
    tarjeta(a.t, `<ol class="agenda">${a.l.map(([h, i, t, r, d]) => `<li><a href="#/${r}" ${d ? `title="${esc(d)}"` : ''}><b>${h}</b>${ico(i, 40)}<span>${esc(t)}</span></a></li>`).join('')}</ol>`) +
    `<div class="dos igual"><div class="pila">${tarjeta('Pendientes', pend.length ? `<ul class="lista">${pend.slice(0, 4).map(filaPendiente).join('')}</ul>` : vacio('No tienes nada por resolver.'), 'crece')}</div><div class="pila">${lado}</div></div>`;
};
