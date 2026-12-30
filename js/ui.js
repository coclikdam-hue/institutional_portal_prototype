/* Íconos, componentes y utilidades de interfaz */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pesos = n => '$ ' + String(n).replace(/\B(?=(\d{3})+$)/g, '.');
const MESES = ['ene.', 'feb.', 'mar.', 'abr.', 'may.', 'jun.', 'jul.', 'ago.', 'sep.', 'oct.', 'nov.', 'dic.'];
const fecha = f => { const [a, m, d] = f.split('-'); return `${+d} de ${MESES[m - 1]} ${a}`; };
const fechaCorta = f => { const [, m, d] = f.split('-'); return `${+d} ${MESES[m - 1]}`; };
const llano = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/* class="r" = relleno claro; el resto es solo línea */
const ICONOS = {
  inicio: '<path class="r" d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4z"/>',
  aprendizaje: '<path class="r" d="m12 2 7 2.8-7 2.8-7-2.8z"/><path d="M8.7 6.4v2.4a3.3 3.3 0 0 0 6.6 0V6.4M19 4.8V9"/><path class="r" d="M6 18.2c0-3.6 2.4-5.4 6-5.4s6 1.8 6 5.4"/><path class="r" d="M3.5 17.5c3.2-.6 6 .1 8.5 1.8 2.5-1.7 5.3-2.4 8.5-1.8v3c-3.2-.5-6 0-8.5 1.5-2.5-1.5-5.3-2-8.5-1.5z"/>',
  tramites: '<path class="r" d="M5 3h8l4 4v4"/><path d="M13 3v4h4M11 20.5H5V3M8 10h5M8 13h3.5M8 16h2.5"/><path class="r" d="M16 13a1.8 1.8 0 1 1 2 0l.4 3H20a1 1 0 0 1 1 1v1.5h-8V17a1 1 0 0 1 1-1h1.6zM13.5 21h7"/>',
  pagos: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path class="r" d="M2.5 8.2h19v3h-19z"/><path d="M5.5 15h4M15 15h3.5"/>',
  credencial: '<path d="M12 18H4.5A1.5 1.5 0 0 1 3 16.500V5.500A1.500 1.500 0 0 1 4.500 4h15A1.500 1.500 0 0 1 21 5.500V10M6.500 8h9M6.500 11h5"/><circle class="r" cx="17" cy="14" r="3"/><path class="r" d="m15.300 16.600-.8 4.400 2.500-1.400 2.500 1.400-.8-4.400"/>',
  ayuda: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.700 2.200c-.8.500-1.200 1-1.200 2M12 16.800v.1"/>',
  servicios: '<rect x="3" y="7.500" width="18" height="12" rx="2"/><path d="M9 7.500V5.500A1.500 1.500 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500v2M3 12.500h7m4 0h7M10 11h4v3h-4z"/>',
  buscar: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5"/>',
  persona: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c0-4 3-6.500 7.500-6.500s7.500 2.500 7.500 6.500"/>',
  campana: '<path d="M6 16.500V11a6 6 0 1 1 12 0v5.500l1.500 2h-15zM10 21h4"/>',
  abajo: '<path d="m6 9 6 6 6-6"/>', flecha: '<path d="M4 12h16m-6-6 6 6-6 6"/>', ok: '<path d="m5 12.500 4.500 4.500L19 7.500"/>', cerrar: '<path d="m6 6 12 12M18 6 6 18"/>',
  candado: '<rect x="5" y="10.500" width="14" height="10" rx="2"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3M12 14.500v2"/>',
  profesor: '<rect class="r" x="10" y="3" width="12" height="9" rx="1"/><path d="M13 6h6M14 8.500h4"/><circle class="r" cx="5.500" cy="5.500" r="2"/><path class="r" d="M3 21v-7.500L2.500 13v-3A1.500 1.500 0 0 1 4 8.700h3.500l4-1.700.7 1.600L8.500 11v10H6.300v-6h-1v6z"/><circle class="r" cx="13.500" cy="16" r="1.700"/><circle class="r" cx="19" cy="16" r="1.700"/><path class="r" d="M10.700 21c0-1.800 1-2.800 2.800-2.800s2.800 1 2.800 2.800zM16.300 21c0-1.800 1-2.800 2.800-2.800s2.800 1 2.800 2.800z"/>',
  administrativo: '<path class="r" d="M6 7c0-3 1.500-5 4.500-5S15 4 15 7c-2 0-4-.500-5-1.800C9.200 6.500 7.800 7 6 7z"/><path d="M6.500 7v1.500a4 4 0 0 0 8 0V7"/><path class="r" d="M2.500 21v-3c0-3 2-4.500 5.500-5l2.500 3 2.500-3 1 .2V21z"/><path class="r" fill-opacity=".4" d="M14 11.500h5l2.500 2.500v8H14z"/><path d="M16 16h3.500M16 18.500h3.500"/>',
  exalumno: '<circle cx="10" cy="7.500" r="3.500"/><path class="r" d="M2.500 20.500c0-4.500 2.800-7 7.500-7 1.500 0 2.800.300 3.900.8V20.500z"/><circle class="r" cx="18" cy="13.500" r="3"/><path class="r" d="m16.200 16-.7 5 2.500-1.400 2.500 1.400-.7-5"/><path d="M6.500 5 10 2.500 13.500 5"/>',
  equipo: '<circle class="r" cx="12" cy="5" r="2.500"/><path class="r" d="M7.800 13c0-2.700 1.500-4 4.200-4s4.200 1.300 4.200 4z"/><circle class="r" cx="5.500" cy="12" r="2"/><circle class="r" cx="18.500" cy="12" r="2"/><path class="r" d="M2 19.500c0-2.300 1.200-3.500 3.500-3.500S9 17.200 9 19.500zM15 19.500c0-2.300 1.200-3.500 3.500-3.500s3.500 1.200 3.500 3.500zM9 21.500c0-2.500 1-4 3-4s3 1.500 3 4z"/>',
  laboratorio: '<path d="M9 7.500h6M10 7.500V12L5.500 19.500A1.500 1.500 0 0 0 6.800 22h10.400a1.500 1.500 0 0 0 1.300-2.500L14 12V7.500"/><path class="r" d="M8 16h8l2.300 3.800a1.300 1.300 0 0 1-1.100 2.200H6.800a1.300 1.300 0 0 1-1.100-2.200z"/><path d="M11 4.500v.1M13.500 2.500v.1"/>',
  matricula: '<path class="r" d="M4 3h10l4 4v4l-6 7-.5 3H4z"/><path d="M14 3v4h4M7 12h6M7 15h4M7.500 9l1.500-3.500L10.500 9M8 8h2"/><path class="r" d="m13.500 17.500 5.500-6 1.800 1.600-5.500 6-2.500.9z"/>',
  certificado: '<path class="r" d="M4 3h9l4 4v5"/><path d="M13 3v4h4M12 21H4V3M7 9h6M7 12h6M7 15h4"/><circle class="r" cx="17" cy="15" r="2.500"/><path class="r" d="m15.500 17-.5 4.500 2-1 2 1-.5-4.500"/>',
  diploma: '<rect class="r" x="2.500" y="4" width="19" height="13" rx="1.500"/><path d="M6 8h12M8 11h8"/><circle class="r" cx="12" cy="16" r="2.500"/><path d="m10.500 18-.5 3.500 2-1 2 1-.5-3.500"/>',
  calendario: '<path d="M13 20H4.500A1.500 1.500 0 0 1 3 18.500v-12A1.500 1.500 0 0 1 4.500 5h13A1.500 1.500 0 0 1 19 6.500V11"/><path class="r" d="M3 6.500A1.500 1.500 0 0 1 4.500 5h13A1.500 1.500 0 0 1 19 6.500V9H3zM7 3v4M15 3v4"/><circle class="r" cx="17.500" cy="17" r="4"/><path d="M17.500 15v2h1.700"/>',
  biblioteca: '<path class="r" d="M3 4h4v17H3zM8.500 3h4v18h-4zM14 7.500l3.600-1 4 13.500-3.600 1z"/><path d="M3 8h4M3 17h4M8.500 7h4M8.500 17.500h4M15 11l3.600-1"/>',
  libro: '<path class="r" d="M3 5c3.500-.8 6.500-.2 9 1.600C14.500 4.800 17.500 4.200 21 5v13c-3.500-.7-6.500 0-9 1.800C9.500 18 6.500 17.300 3 18z"/><path d="M12 6.600v13M5.500 9c1.500-.2 3 0 4 .5M5.500 12c1.500-.2 3 0 4 .5M18.500 9c-1.500-.2-3 0-4 .5M18.500 12c-1.500-.2-3 0-4 .5"/>',
  moodle: '<rect x="2.500" y="4" width="19" height="13" rx="1.500"/><path class="r" d="m12 6.500 5 2-5 2-5-2z"/><path d="M9 9.500V13c2 1.200 4 1.200 6 0V9.500M9.500 21h5M12 17v4"/>',
  nomina: '<path class="r" d="M4 3.500 5.500 5 7 3.500 8.500 5 10 3.500 11.500 5 13 3.500 14.500 5 16 3.500V11"/><path d="M4 3.500V21l1.500-1.300L7 21l1.500-1.300L10 21l1-1M7 9h6M7 12h4"/><circle class="r" cx="17" cy="17" r="4.500"/><path d="M18.300 15.500c-.8-.7-2.600-.6-2.600.5 0 1.300 2.700.7 2.700 2 0 1.200-2 1.300-2.800.5M17 14.300v5.400"/>',
  datos: '<path d="M18 11V4.500A1.500 1.500 0 0 0 16.500 3h-11A1.500 1.500 0 0 0 4 4.500v15A1.500 1.500 0 0 0 5.500 21H12"/><circle class="r" cx="11" cy="8" r="2"/><path class="r" d="M7.500 13.500c0-2 1.300-3 3.500-3s3.500 1 3.500 3zM14 18.500l5.500-6 1.800 1.600-5.500 6-2.500.9z"/><path d="M7 17h4"/>',
  observacion: '<path class="r" d="M4 3h9l4 4v5"/><path d="M13 3v4h4M11 21H4V3M7 10h6M7 13h4M7 16h3"/><circle class="r" cx="17" cy="17" r="4.500"/><path d="M17 14.700v2.800M17 19.200v.1"/>',
  lista: '<rect class="r" x="4" y="3" width="16" height="18" rx="2"/><path d="m7 8 1.200 1.200L10 7.300M7 12.500l1.200 1.200 1.800-1.900M7 17l1.200 1.200 1.800-1.900M12.500 8.500H17M12.500 13H17M12.500 17.500H17"/>',
  alerta: '<path class="r" d="M12 3.500 21.500 20h-19z"/><path d="M12 9.500v5M12 17.200v.1"/>',
  maletin: '<rect class="r" x="3" y="7.500" width="18" height="12.500" rx="2"/><path d="M9 7.500V5.500A1.500 1.500 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500v2M3 12.500c5 2.500 13 2.500 18 0M12 13v2.500"/>',
  escudo: '<path class="r" d="M12 3 20 6v6c0 4.500-3 7.500-8 9.500-5-2-8-5-8-9.500V6z"/><path d="m8.500 12 2.500 2.500 4.500-5"/>',
  corazon: '<path class="r" d="M12 20.500C5 16 3 12.500 3 9a4.500 4.500 0 0 1 9-1.500A4.500 4.500 0 0 1 21 9c0 3.500-2 7-9 11.500z"/>',
  lugar: '<path class="r" d="M12 21.500c-4.500-5-7-8.500-7-12a7 7 0 0 1 14 0c0 3.500-2.500 7-7 12z"/><circle cx="12" cy="9.500" r="2.500"/>',
  salir: '<path d="M14 4H5.500A1.500 1.500 0 0 0 4 5.500v13A1.500 1.500 0 0 0 5.500 20H14M10 12h11m-4-4 4 4-4 4"/>'
};
ICONOS.recibo = ICONOS.nomina;
const ico = (n, t = 24) => `<svg class="ico" width="${t}" height="${t}" viewBox="0 0 24 24" aria-hidden="true">${ICONOS[n] || ICONOS.servicios}</svg>`;
const icoCaja = n => `<span class="ico-caja">${ico(n, 32)}</span>`;

/* Escudo simplificado tomado de la línea del mockup. Reemplazar por el archivo oficial del manual de identidad. */
const escudo = () => {
  let dientes = ''; for (let i = 0; i < 24; i++) dientes += `<path d="M30 17.500v3" transform="rotate(${i * 15} 30 33)"/>`;
  let arco = ''; for (let i = 0; i < 40; i++) arco += `<path d="M30 6v4.500" transform="rotate(${i * 9} 30 33) translate(0 1)" stroke-width="${i % 3 ? 1.300 : .5}"/>`;
  return `<svg class="escudo" viewBox="0 0 60 84" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.400"><g transform="matrix(1 0 0 1.120 0 -2)"><circle cx="30" cy="33" r="28"/><circle cx="30" cy="33" r="20"/><circle cx="30" cy="33" r="12"/>${dientes}${arco}<path d="M26 26l9 7-8.500 7-1-6z"/></g><path fill="var(--papel)" d="M9 62 3 66l1 11 5-3 4 4 6-8M51 62l6 4-1 11-5-3-4 4-6-8M13 66c5 7 11 8 17 8s12-1 17-8l2 8c-5 6-12 8-19 8s-14-2-19-8z"/></g></svg>`;
};
const marca = ruta => `<a class="marca" href="#/${ruta}" aria-label="Universidad de Cundinamarca, ir al inicio">${escudo()}<span>UNIVERSIDAD DE<b>CUNDINAMARCA</b></span></a>`;

const AVATARES = {
  estudiante: ['#0b6b45', '<path fill="#3b2314" d="M13 40c-3-22 3-31 11-31s14 9 11 31z"/>', '<path fill="#3b2314" d="M16 21c1-7 5-9 8-9s8 3 8 9c-4 0-7-2-8-5-1 3-4 5-8 5z"/>', '#e9b42e'],
  profesor: ['#b9dfe6', '', '<path fill="#2b2320" d="M15 21c-2-9 4-12 9-12s11 3 9 12l-2-5c-5 1-9 0-12-2z"/><g fill="none" stroke="#222" stroke-width="1.200"><circle cx="20.500" cy="22.500" r="2.800"/><circle cx="27.500" cy="22.500" r="2.800"/><path d="M23.300 22.500h1.400"/></g>', '#1f3c4d'],
  exalumno: ['#e3efd2', '', '<path fill="#1d1512" d="M15 20c-1-8 4-11 9-11s10 3 9 11c-3-5-14-6-18 0z"/><path fill="#1d1512" d="M17 27c2 7 12 7 14 0-2 2-12 2-14 0z"/>', '#04492c'],
  administrativo: ['#f6e6b8', '', '<path fill="#6b6b6b" d="M15 21c-1-8 3-11 9-11s10 3 9 11l-2-5H17z"/>', '#047c3f']
};
const avatar = (id, t = 40) => { const [f, atras, pelo, ropa] = AVATARES[id]; return `<svg class="avatar" width="${t}" height="${t}" viewBox="0 0 48 48" aria-hidden="true"><defs><clipPath id="av-${id}"><circle cx="24" cy="24" r="24"/></clipPath></defs><g clip-path="url(#av-${id})"><path fill="${f}" d="M0 0h48v48H0z"/>${atras}<path fill="${ropa}" d="M8 48c0-9 6-13 16-13s16 4 16 13z"/><path fill="#d69a72" d="M20 29h8v7c-2 3-6 3-8 0z"/><ellipse cx="24" cy="23" rx="8" ry="9.500" fill="#e5ab83"/>${pelo}<path fill="none" stroke="#7a3f2a" stroke-linecap="round" d="M21.500 27.500c1.500 1.300 3.500 1.300 5 0"/></g></svg>`; };

const insignia = (color, t = 56) => { const o = color === 'dorado', c = o ? '#d9a81e' : '#047c3f', b = o ? '#04492c' : '#047c3f';
  return `<svg class="insignia" width="${t}" height="${t}" viewBox="0 0 64 64" aria-hidden="true"><path fill="#fff" stroke="${b}" stroke-width="4" stroke-linejoin="round" d="M32 4 55 16v32L32 60 9 48V16z"/><path fill="none" stroke="#dfb95a" d="M32 10 50 19v26L32 54 14 45V19z"/><circle cx="32" cy="23" r="7" fill="#b9dc8c" stroke="${b}"/><path fill="none" stroke="${b}" stroke-width="1.500" d="m29 23 2 2 4-4"/><path fill="${o ? '#a87f10' : '#03592d'}" d="m4 34 6-1v11l-6 1 2-5zM60 34l-6-1v11l6 1-2-5z"/><path fill="${c}" d="M8 33c16 3 32 3 48 0v9c-16 3-32 3-48 0z"/><g fill="${c}"><circle cx="27" cy="49" r="1.200"/><circle cx="32" cy="50" r="1.700"/><circle cx="37" cy="49" r="1.200"/></g></svg>`; };

/* Componentes */
const chip = (t, tono = '') => `<span class="chip ${tono}">${esc(t)}</span>`;
const barra = (nombre, v, lima) => `<div class="barra ${lima ? 'lima' : ''}"><span>${esc(nombre)}</span><i role="progressbar" aria-label="${esc(nombre)}" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100"><b style="width:${v}%"></b></i><strong>${v} %</strong></div>`;
const migas = (...p) => `<nav class="migas" aria-label="Ruta">${p.map(([t, r]) => r ? `<a href="#/${r}">${esc(t)}</a><span aria-hidden="true">/</span>` : `<b aria-current="page">${esc(t)}</b>`).join('')}</nav>`;
const titulo = (t, sub, lado = '') => `<div class="titulo"><div><h1 tabindex="-1">${esc(t)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div>${lado}</div>`;
const tarjeta = (t, c, clase = '') => `<section class="tarjeta ${clase}">${t ? `<h2>${esc(t)}</h2>` : ''}${c}</section>`;
const vacio = (t, accion = '') => `<div class="vacio"><p>${esc(t)}</p>${accion}</div>`;
const boton = (t, ruta, clase = 'pri') => `<a class="btn ${clase}" href="#/${ruta}">${esc(t)}</a>`;
const fila = (icono, t, sub, lado) => `<li class="fila">${icoCaja(icono)}<div><strong>${esc(t)}</strong>${sub}</div><div class="fila-lado">${lado}</div></li>`;
const campo = (n, etiqueta, v = '', o = {}) => `<label class="campo ${o.ancho ? 'ancho' : ''}"><span>${etiqueta}${o.opcional ? ' <em>(opcional)</em>' : ''}</span>${
  o.opciones ? `<select name="${n}" ${o.opcional ? '' : 'required'}><option value="">Selecciona</option>${o.opciones.map(x => `<option ${x === v ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>`
  : o.area ? `<textarea name="${n}" rows="${o.filas || 3}" maxlength="500" ${o.opcional ? '' : 'required'} placeholder="${esc(o.ph || '')}">${esc(v)}</textarea>`
  : `<input name="${n}" type="${o.tipo || 'text'}" value="${esc(v)}" maxlength="120" ${o.opcional ? '' : 'required'} ${o.patron ? `pattern="${o.patron}" title="${o.ayuda}"` : ''} placeholder="${esc(o.ph || '')}">`}</label>`;

function aviso(t) {
  const z = document.getElementById('avisos'), d = document.createElement('div');
  d.className = 'aviso'; d.innerHTML = ico('ok', 20); d.append(t); z.append(d); setTimeout(() => d.remove(), 4200);
}
function modal(t, contenido) {
  const d = document.getElementById('modal');
  d.innerHTML = `<div class="modal-cab"><h2>${esc(t)}</h2><button class="solo-ico" data-acc="cerrarModal" aria-label="Cerrar">${ico('cerrar')}</button></div>${contenido}`;
  d.showModal();
}

/* Registros que llenan los archivos de pantallas y usa el enrutador (app.js) */
const PANT = {}, ACC = {}, FORM = {};
