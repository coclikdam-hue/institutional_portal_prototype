/* Enrutador, estructura general y eventos */
let volverA = '';
const NAV_PUBLICA = [['', 'inicio', 'Inicio'], ['servicios', 'servicios', 'Servicios'], ['tramites', 'tramites', 'Trámites'], ['ayuda', 'ayuda', 'Ayuda']];
const NAV = {
  estudiante: [['inicio', 'inicio', 'Inicio'], ['aprendizaje', 'aprendizaje', 'Mi aprendizaje'], ['tramites', 'tramites', 'Trámites'], ['pagos', 'pagos', 'Pagos'], ['credenciales', 'credencial', 'Credenciales'], ['ayuda', 'ayuda', 'Ayuda']],
  exalumno: [['inicio', 'inicio', 'Inicio'], ['aprendizaje', 'exalumno', 'Mi trayectoria'], ['tramites', 'tramites', 'Trámites'], ['oportunidades', 'maletin', 'Oportunidades'], ['pagos', 'pagos', 'Pagos'], ['credenciales', 'credencial', 'Credenciales'], ['ayuda', 'ayuda', 'Ayuda']],
  administrativo: [['inicio', 'inicio', 'Inicio'], ['solicitudes', 'lista', 'Solicitudes'], ['emitidas', 'escudo', 'Emitidas'], ['tramites', 'tramites', 'Trámites'], ['pagos', 'pagos', 'Pagos'], ['credenciales', 'credencial', 'Credenciales'], ['ayuda', 'ayuda', 'Ayuda']]
};
NAV.profesor = NAV.estudiante;
const PUBLICAS = ['', 'portada', 'servicios', 'tramites', 'vida', 'ayuda', 'ingresar', 'verificar', 'buscar'];
const SECCION = { tramite: 'tramites', pago: 'pagos', comprobante: 'pagos', credencial: 'credenciales', documento: 'credenciales' };

/* Lo que MEDIT desactiva deja de aparecer. Con Pagos inactivo, quien tiene nómina conserva solo esa entrada. */
const navDe = id => NAV[id].flatMap(x => x[0] !== 'pagos' || Api.activo('financiero') ? [x] : Api.nomina().length ? [['pagos', 'nomina', 'Nómina']] : []);
PANT.noDisponible = (t, texto = 'Este servicio no está disponible en este momento. La universidad lo puede activar de nuevo cuando quiera.') => titulo(t) + tarjeta('', vacio(texto, boton('Ir al inicio', Api.sesion() ? 'inicio' : '', 'sec')));
const suspendido = () => titulo('Portal en pausa') + tarjeta('', vacio('La universidad suspendió temporalmente el ingreso al portal. Tus datos están a salvo y las credenciales se pueden seguir verificando.', boton('Verificar una credencial', 'verificar')));

PANT.noEncontrada = () => titulo('No encontramos esta página') + tarjeta('', vacio('Puede que el enlace haya cambiado o que no corresponda a tu perfil.', boton('Ir al inicio', Api.sesion() ? 'inicio' : '', 'sec')));

const ir = r => { if (location.hash === '#/' + r) { pintar(); enfocar(); } else location.hash = '#/' + r; };
const ruta = () => { const [r = '', ...a] = location.hash.replace(/^#\/?/, '').split('/').map(x => { try { return decodeURIComponent(x); } catch (_) { return x; } }); return [r, a]; };
const enlaces = (l, act) => l.map(([r, i, t]) => `<a href="#/${r}" ${r === act ? 'aria-current="page"' : ''}>${ico(i, 26)}<span>${t}</span></a>`).join('');

const cascaraPublica = (c, act) => `<header class="cab publica"><div class="ancho-max">${marca('')}<nav aria-label="Principal"><a href="#/servicios">Servicios</a><a href="#/tramites">Trámites</a><a href="#/vida">Vida universitaria</a><a href="#/ayuda">Ayuda</a></nav><a class="btn pri" href="#/ingresar">${ico('persona', 20)} Ingresar</a></div></header>
  <main id="contenido" class="ancho-max publico">${c}</main>
  <footer class="pie"><div class="ancho-max"><span>www.ucundinamarca.edu.co</span><a href="#/verificar">Verificar una credencial</a><a href="${esc(Ecosistema.url('medit'))}">Ecosistema MEDIT</a><span>Vigilada MinEducación</span></div></footer><nav class="nav-movil" aria-label="Navegación">${enlaces(NAV_PUBLICA, act)}</nav>`;

function cascara(c, act) {
  const p = Api.sesion(), n = Api.notificaciones(), sin = n.filter(x => !x.leida).length, nav = navDe(p.id);
  return `<header class="cab">${marca('inicio')}<form class="buscador" data-form="buscar" role="search">${ico('buscar')}<input name="q" type="search" placeholder="Buscar servicios, trámites o personas" aria-label="Buscar servicios, trámites o personas" autocomplete="off"><div class="sugerencias" hidden></div></form>
  <div class="cuenta"><details class="menu"><summary aria-label="Notificaciones${sin ? `, ${sin} sin leer` : ''}">${ico('campana')}${sin ? '<i class="punto"></i>' : ''}</summary><div class="caja"><h2>Notificaciones</h2>${n.length ? n.slice(0, 6).map(x => `<a href="#/${x.ruta}" data-acc="leer" data-v="${x.id}" class="${x.leida ? '' : 'nueva'}">${esc(x.texto)}</a>`).join('') : '<p>No tienes notificaciones.</p>'}${sin ? '<button class="enlace-btn" data-acc="leerTodas">Marcar todas como leídas</button>' : ''}</div></details>
  <details class="menu usuario"><summary>${avatar(p.id, 42)}<span><strong>${esc(p.nombre)}</strong><small>${p.rol}</small></span>${ico('abajo', 18)}</summary><div class="caja"><p class="medit">${p.medit}</p><a href="#/perfil">${ico('persona', 20)}Mis datos</a>${p.id === 'administrativo' ? `<a href="${esc(Ecosistema.url('medit'))}#resumen">${ico('servicios', 20)}MEDIT Centro de Control</a>` : ''}${nav.slice(4).map(([r, i, t]) => `<a href="#/${r}">${ico(i, 20)}${t}</a>`).join('')}<a href="#/servicios/${p.id}">${ico('servicios', 20)}Servicios</a><button data-acc="restablecer">${ico('lista', 20)}Restablecer datos</button><button data-acc="salir">${ico('salir', 20)}Cerrar sesión</button></div></details></div></header>
  <div class="cuerpo"><aside><nav aria-label="Principal">${enlaces(nav, act)}</nav>${escudo()}</aside><main id="contenido">${c}<p class="ilustrativo">Datos ilustrativos</p></main></div><nav class="nav-movil" aria-label="Navegación">${enlaces(nav.slice(0, 4), act)}</nav>`;
}

function pintar() {
  const [r, a] = ruta();
  /* #/como/<perfil>/<ruta>: atajo de la demostración para entrar con un perfil y llegar a una pantalla */
  if (r === 'como' && Object.hasOwn(NAV, a[0])) { if (Api.sesion()?.id !== a[0]) Api.entrar(a[0]); location.replace('#/' + (a.slice(1).join('/') || 'inicio')); return; }
  if (Ecosistema.suspendida() && r !== 'verificar') { document.getElementById('raiz').innerHTML = cascaraPublica(suspendido(), ''); document.body.className = 'web'; document.title = 'Portal en pausa · Universidad de Cundinamarca'; return; }
  const s = Ecosistema.suspendida() ? null : Api.sesion();
  if (!s && !PUBLICAS.includes(r)) { if (r === 'inicio' || !PANT[r]) volverA = ''; else volverA = location.hash.replace(/^#\//, ''); location.replace('#/ingresar'); return; }
  if (s && (r === '' || r === 'ingresar')) { location.replace('#/inicio'); return; }
  const f = Object.hasOwn(PANT, r || 'portada') ? PANT[r || 'portada'] : PANT.noEncontrada, act = r === 'tramite' && s?.id === 'administrativo' && Api.solicitud(a[0]) && Api.solicitud(a[0]).persona !== s.id ? 'solicitudes' : SECCION[r] || r;
  document.getElementById('raiz').innerHTML = s ? cascara(f(a), act) : cascaraPublica(f(a), act);
  document.body.className = s ? 'app' : 'web';
  const h = document.querySelector('main h1');
  document.title = (r && h ? h.textContent + ' · ' : '') + 'Portal de servicios · Universidad de Cundinamarca';
}
function enfocar() {
  const [r, a] = ruta(), ancla = r === 'aprendizaje' && a[1] && document.querySelector('.ancla-' + CSS.escape(a[1]));
  if (ancla) { ancla.scrollIntoView({ block: 'center' }); return; }
  scrollTo(0, 0); document.querySelector('main h1')?.focus({ preventScroll: true });
}

ACC.cerrarModal = () => document.getElementById('modal').close();
ACC.saltar = (el, ev) => { ev.preventDefault(); document.querySelector('main h1')?.focus(); };
ACC.leer = el => Api.leer(+el.dataset.v);
ACC.leerTodas = () => { Api.leer(); pintar(); };
ACC.salir = () => { Api.salir(); ir(''); };
ACC.restablecer = () => modal('Restablecer datos', '<p>Se borrarán los cambios que hiciste en este navegador y volverán los datos de demostración.</p><div class="acciones"><button class="btn pri" data-acc="confirmarRestablecer">Restablecer</button><button class="btn sec" data-acc="cerrarModal">Cancelar</button></div>');
ACC.confirmarRestablecer = () => { Api.restablecer(); ACC.cerrarModal(); aviso('Datos restablecidos.'); ir('inicio'); };

document.addEventListener('click', ev => {
  document.querySelectorAll('details.menu[open]').forEach(d => { if (!d.contains(ev.target) || ev.target.closest('.caja a')) d.open = false; });
  if (!ev.target.closest('.buscador')) document.querySelectorAll('.sugerencias').forEach(s => { s.hidden = true; });
  const el = ev.target.closest('[data-acc]'); if (el) ACC[el.dataset.acc](el, ev);
});
document.addEventListener('submit', ev => { const f = ev.target.closest('[data-form]'); if (!f) return; ev.preventDefault(); FORM[f.dataset.form](Object.fromEntries(new FormData(f)), f); });
document.addEventListener('input', ev => {
  const caja = ev.target.closest('.buscador')?.querySelector('.sugerencias'); if (!caja) return;
  const q = ev.target.value.trim(), l = q.length > 1 ? buscar(q).slice(0, 5) : [];
  caja.hidden = !l.length;
  caja.innerHTML = l.map(r => `<a href="#/${r.ruta || 'buscar/' + encodeURIComponent(r.t)}">${ico(r.icono, 22)}<span>${esc(r.t)}<small>${esc(r.sub)}</small></span></a>`).join('');
});
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') { document.querySelectorAll('details.menu[open]').forEach(d => { d.open = false; d.querySelector('summary').focus(); }); document.querySelectorAll('.sugerencias').forEach(s => { s.hidden = true; }); } });
addEventListener('hashchange', () => { document.getElementById('modal').close(); pintar(); enfocar(); });
addEventListener('online', () => { const n = Api.sincronizar(); if (n) { aviso(`Conexión recuperada: ${n} ${n === 1 ? 'registro sincronizado' : 'registros sincronizados'}.`); pintar(); } });
/* Otro sitio del ecosistema cambió algo: se actualiza sin interrumpir a quien está escribiendo */
Ecosistema.alCambiar(que => {
  if (que.every(q => q === 'auditoria')) return;
  if (que.includes('portal') || que.includes('todo')) Api.recargar();
  if (document.getElementById('modal').open || document.activeElement?.matches('input, textarea, select')) return;
  const y = scrollY; pintar(); scrollTo(0, y);
});
pintar();
