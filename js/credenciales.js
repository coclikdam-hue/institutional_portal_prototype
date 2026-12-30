/* Credenciales, carné digital y documentos con QR */
/* Los documentos de demostración ya están en el registro del verificador; los nuevos llevan su sello en el enlace */
const enlaceVerificar = (codigo, base = DATOS.verificador) => {
  const sello = DATOS.autorizaciones[codigo] ? '' : Sello.crear(Api.credencial(codigo));
  return `${base}#/verificar/${codigo}${sello && '/' + sello}`;
};
const autorizacion = c => DATOS.autorizaciones[c.codigo] || Sello.autorizacion(c);
const abrirVerificador = (codigo, clase = 'sec') => `<a class="btn ${clase}" href="${enlaceVerificar(codigo, Ecosistema.url('verificador'))}" target="_blank" rel="noopener">Abrir en el Verificador</a>`;
const TONO_VIG = { Vigente: 'verde', Vencida: 'ambar', Revocada: 'rojo' };
const imagenCred = (c, t = 76) => ['Insignia', 'Microcredencial'].includes(c.tipo) ? insignia(c.color, t) : `<span class="ico-caja alta">${ico(c.tipo === 'Diploma' ? 'diploma' : 'certificado', 44)}</span>`;

PANT.credenciales = () => {
  const p = Api.sesion(), l = Api.credenciales();
  return titulo('Credenciales', 'Tus logros y documentos, verificables con un código QR.') +
    `<section class="carne"><div>${avatar(p.id, 72)}</div><div><small>CARNÉ DIGITAL</small><h2>${esc(p.nombre)}</h2><p>${p.rol} · ${p.programa}</p><p>${p.codigo} · ${p.sede}</p></div><a href="#/credencial/${p.carne}" aria-label="Ampliar el código QR">${QR.svg(enlaceVerificar(p.carne), 'Código QR del carné')}</a></section>
    <h2 class="seccion">Insignias, títulos y certificados</h2>${l.length ? `<div class="rejilla">${l.map(c => { const v = Api.vigencia(c); return `<a class="tarjeta cred" href="#/credencial/${c.codigo}">${imagenCred(c)}<h3>${esc(c.nombre)}</h3><small>${c.tipo} · ${fecha(c.emitida)}</small>${chip(v, TONO_VIG[v])}</a>`; }).join('')}</div>` : tarjeta('', vacio('Cuando recibas una credencial aparecerá aquí.'))}`;
};

PANT.credencial = ([codigo]) => {
  const c = Api.credencial(codigo); if (!c || c.persona !== Api.sesion().id) return PANT.noEncontrada();
  const v = Api.vigencia(c), doc = !c.tipo.startsWith('Carné');
  return migas(['Inicio', 'inicio'], ['Credenciales', 'credenciales'], [doc ? c.nombre : c.tipo]) + `<div class="dos ancha"><section class="tarjeta cred-detalle">${doc ? imagenCred(c, 120) : avatar(c.persona, 110)}<h1 tabindex="-1">${esc(doc ? c.nombre : c.tipo)}</h1><p>${doc ? c.tipo : esc(c.nombre)} ${chip(v, TONO_VIG[v])}</p>
  <dl class="ficha"><div><dt>Titular</dt><dd>${esc(Api.persona(c.persona).nombre)}</dd></div>${c.campo ? `<div><dt>Campo</dt><dd>${DATOS.camposTipo[c.campo].nombre}</dd></div>` : ''}<div><dt>Emitida</dt><dd>${fecha(c.emitida)}</dd></div><div><dt>Vence</dt><dd>${c.vence ? fecha(c.vence) : 'Sin vencimiento'}</dd></div>${c.rea ? `<div class="ancho"><dt>Resultado demostrado</dt><dd>${esc(c.rea)}</dd></div>` : ''}${v === 'Revocada' && c.motivo ? `<div class="ancho"><dt>Motivo de la revocación</dt><dd>${esc(c.motivo)}</dd></div>` : ''}</dl>${doc ? boton('Ver documento', 'documento/' + codigo) : ''}</section>
  <section class="tarjeta centro"><h2>Verificación</h2><div class="qr-grande">${QR.svg(enlaceVerificar(codigo), 'Código QR de verificación')}</div><p><b>${c.codigo}</b></p><p><small>Quien lo escanee verá el estado en el Verificador de Credenciales, sin tus datos personales.</small></p><button class="btn pri total" data-acc="copiar" data-v="${codigo}">Copiar enlace</button>${abrirVerificador(codigo, 'sec total')}<p><small>Código de autorización: <b>${autorizacion(c)}</b><br>Entrégalo solo a quien quieras mostrarle tu nombre y documento.</small></p></section></div>`;
};
ACC.copiar = async el => { const u = enlaceVerificar(el.dataset.v); try { await navigator.clipboard.writeText(u); aviso('Enlace copiado.'); } catch (_) { modal('Copia el enlace', `<p class="enlace">${esc(u)}</p>`); } };

PANT.documento = ([codigo]) => {
  const c = Api.credencial(codigo); if (!c || c.persona !== Api.sesion().id) return PANT.noEncontrada();
  const p = Api.persona(c.persona), v = Api.vigencia(c);
  const texto = { Diploma: `ha cumplido los requisitos del programa ${p.programa} y recibe el título de <b>${esc(c.nombre)}</b>.`, Insignia: `demostró el logro asociado a la insignia <b>${esc(c.nombre)}</b>.`, Microcredencial: `completó todas las experiencias de la microcredencial <b>${esc(c.nombre)}</b>.` }[c.tipo] || { estudiante: `cuenta con matrícula vigente en el programa ${p.programa}, periodo ${DATOS.periodo}.`, exalumno: `obtuvo el título de Administrador de Empresas en el programa ${p.programa}.` }[p.id] || `está vinculado a la universidad en ${p.programa}.`;
  return migas(['Inicio', 'inicio'], ['Credenciales', 'credenciales'], [c.nombre]) + `<div class="acciones no-imprimir"><button class="btn pri" data-acc="imprimir">Imprimir o guardar PDF</button>${boton('Compartir', 'credencial/' + codigo, 'sec')}</div>
  <article class="documento"><header>${escudo()}<p>UNIVERSIDAD DE CUNDINAMARCA</p></header><h1 tabindex="-1">${esc(c.tipo === 'Certificado' ? c.nombre : c.tipo)}</h1><p>La Universidad de Cundinamarca hace constar que</p><p class="doc-nombre">${esc(p.nombre)}</p><p>${p.documento}</p><p>${texto}</p>${v !== 'Vigente' ? `<p>${chip(v, TONO_VIG[v])}</p>` : ''}<footer><div><p>Emitido el ${fecha(c.emitida)}</p><p>Código: <b>${c.codigo}</b></p><p><small>Escanea el QR para comprobarlo en el Verificador de Credenciales.</small></p></div>${QR.svg(enlaceVerificar(codigo), 'Código QR de verificación')}</footer><p class="marca-demo">Documento de demostración, sin validez legal</p></article>`;
};

/* Credenciales emitidas: Registro y Control las consulta y las revoca */
PANT.emitidas = ([f = 'vigentes']) => {
  if (Api.sesion().id !== 'administrativo') return PANT.noEncontrada();
  const l = Api.emitidas().filter(c => f === 'todas' || (f === 'revocadas') === (c.estado === 'revocada'));
  return titulo('Credenciales emitidas', 'Al revocar una, deja de ser válida en el Verificador de Credenciales.') +
    `<nav class="filtros" aria-label="Filtrar por estado">${[['vigentes', 'Activas'], ['revocadas', 'Revocadas'], ['todas', 'Todas']].map(([v, t]) => `<a href="#/emitidas/${v}" ${v === f ? 'aria-current="true"' : ''}>${t}</a>`).join('')}</nav>` +
    (l.length ? `<ul class="lista tarjeta">${l.map(c => { const v = Api.vigencia(c); return fila(c.tipo === 'Certificado' ? 'certificado' : c.tipo === 'Diploma' ? 'diploma' : 'credencial', c.nombre, `<small>${esc(Api.persona(c.persona).nombre)} · ${c.codigo} · ${fecha(c.emitida)}</small>${chip(v, TONO_VIG[v])}`,
      `<div class="acciones">${c.estado === 'revocada' || c.persona === 'administrativo' ? '' : `<button class="btn sec" data-acc="revocar" data-v="${c.codigo}">Revocar</button>`}${abrirVerificador(c.codigo).replace('Abrir en el Verificador', 'Verificar')}</div>`); }).join('')}</ul>` : tarjeta('', vacio('No hay credenciales en este estado.')));
};
ACC.revocar = el => { const c = Api.credencial(el.dataset.v); modal('Revocar credencial', `<p><b>${esc(c.nombre)}</b> de ${esc(Api.persona(c.persona).nombre)}, código ${c.codigo}.</p><p>Quien la verifique verá que ya no tiene validez. Esta acción no se puede deshacer.</p><form class="forma una" data-form="revocar" data-id="${c.codigo}">${campo('motivo', 'Motivo', '', { opciones: ['Emitida por error', 'Datos incorrectos', 'Reemplazada por una versión posterior', 'Requisitos sin cumplir'] })}<div class="acciones"><button class="btn pri">Revocar</button><button type="button" class="btn sec" data-acc="cerrarModal">Cancelar</button></div></form>`); };
FORM.revocar = (d, f) => { Api.revocar(f.dataset.id, d.motivo); ACC.cerrarModal(); aviso('Credencial revocada.'); pintar(); };
