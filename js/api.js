/* Capa de datos. Las pantallas solo leen y escriben por aquí.
   Hoy guarda en el navegador (localStorage); para conectar un servicio real
   se reemplaza el contenido de estas funciones sin tocar las pantallas. */
const Api = (() => {
  const CLAVE = 'portal-ucundinamarca-v1';
  const EDITABLE = ['personas', 'grupos', 'solicitudes', 'pagos', 'credenciales', 'notificaciones', 'tickets', 'inscripciones'];
  const nuevo = () => JSON.parse(JSON.stringify(Object.fromEntries(EDITABLE.map(k => [k, DATOS[k]]))));
  let e = nuevo(), sesion = null;
  try {
    const g = JSON.parse(localStorage.getItem(CLAVE));
    if (g && g.e) { e = Object.assign(e, g.e); sesion = DATOS.personas[g.sesion] ? g.sesion : null; }
  } catch (_) { /* datos ilegibles o almacenamiento bloqueado: se usan los de demostración */ }

  /* Módulos que MEDIT activa o desactiva, y lo que queda en su auditoría */
  const activo = Ecosistema.modulo;
  const MODULO = { 'Matrícula': 'admisiones', 'Talento humano': 'talento', Certificados: 'servicios-academicos', Grados: 'servicios-academicos', Aprendizaje: 'servicios-academicos' };
  const disponible = t => (!MODULO[t.categoria] || activo(MODULO[t.categoria])) && (!t.valor || activo('financiero'));
  const auditar = (accion, tipo) => Ecosistema.registrar(accion, tipo, sesion ? e.personas[sesion].nombre : 'Visitante');

  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify({ e, sesion })); } catch (_) { } };
  const mio = l => l.filter(x => x.persona === sesion);
  const tramite = id => DATOS.tramites.find(t => t.id === id);
  const siguiente = (lista, prefijo) => prefijo + (Math.max(0, ...lista.map(x => +x.id.split('-').pop())) + 1);
  const avisar = (persona, texto, ruta) => e.notificaciones.unshift({ id: Math.max(0, ...e.notificaciones.map(n => n.id)) + 1, persona, texto, ruta, leida: false });
  const sumarDias = (f, n) => { const d = new Date(f + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const dias = f => Math.round((Date.parse(f) - Date.parse(DATOS.hoy)) / 864e5);
  const crearPago = (persona, concepto, valor, extra) => {
    const p = { id: siguiente(e.pagos, 'PAG-'), persona, concepto, valor, vence: sumarDias(DATOS.hoy, 15), estado: 'pendiente', ...extra };
    e.pagos.unshift(p); return p;
  };
  const entregar = s => {
    const t = tramite(s.tramite);
    s.estado = 'completado';
    s.historial.push({ titulo: t.documento ? 'Documento entregado' : 'Trámite finalizado', texto: 'Entregado', fecha: DATOS.hoy });
    if (t.documento) {
      const micro = t.id === 'microcredencial', n = 1000 + e.credenciales.length;
      const c = { codigo: `UC-${micro ? 'MIC' : 'CER'}-2026-${n}`, persona: s.persona, tipo: micro ? 'Microcredencial' : 'Certificado',
        nombre: micro ? 'Memoria del territorio' : t.nombre, campo: micro ? 'CAC' : '', emitida: DATOS.hoy, vence: '', color: micro ? 'dorado' : 'verde', rea: micro ? 'Completa todas las experiencias del momento.' : '', estado: 'vigente' };
      e.credenciales.push(c); s.credencial = c.codigo;
      Ecosistema.registrar(`Emitió la credencial ${c.codigo} (${c.nombre})`, 'Credenciales', 'Portal Institucional');
    }
    avisar(s.persona, `${t.nombre}: ${t.documento ? 'tu documento está listo' : 'tu trámite finalizó'}.`, 'tramite/' + s.id);
  };

  return {
    dias, tramite, activo,
    sesion: () => sesion && e.personas[sesion],
    entrar(id) { sesion = id; guardar(); auditar(`Ingresó con el perfil ${e.personas[id].rol.toLowerCase()}`, 'Acceso'); },
    /* Otra pestaña cambió los datos. El perfil abierto en esta pestaña se conserva. */
    recargar() { try { const g = JSON.parse(localStorage.getItem(CLAVE)); e = Object.assign(nuevo(), g && g.e); } catch (_) { /* se conserva lo que hay */ } },
    salir() { sesion = null; guardar(); },
    restablecer() { e = nuevo(); guardar(); },
    persona: id => e.personas[id],
    actualizarPersona(cambios) { Object.assign(e.personas[sesion], cambios); guardar(); },

    tramites: () => DATOS.tramites.filter(t => disponible(t) && (!sesion || t.perfiles.includes(sesion))),
    servicios: () => DATOS.servicios.filter(s => !s.modulo || activo(s.modulo)),
    solicitudes: () => mio(e.solicitudes),
    todasSolicitudes: () => e.solicitudes,
    solicitud: id => e.solicitudes.find(s => s.id === id && (s.persona === sesion || sesion === 'administrativo')),
    solicitar(tramiteId, detalle) {
      const t = tramite(tramiteId);
      const s = { id: siguiente(e.solicitudes, 'SOL-'), persona: sesion, tramite: tramiteId, estado: 'revision', detalle, historial: [{ titulo: 'Solicitud recibida', texto: 'Registrado', fecha: DATOS.hoy }] };
      e.solicitudes.unshift(s);
      avisar('administrativo', `Nueva solicitud: ${t.nombre}.`, 'tramite/' + s.id); guardar(); auditar(`Solicitó ${t.nombre} (${s.id})`, 'Trámites'); return s;
    },
    reenviar(id, detalle) {
      const s = this.solicitud(id); s.estado = 'revision'; s.detalle = detalle; delete s.observacion;
      s.historial.push({ titulo: 'Solicitud corregida', texto: 'Reenviado', fecha: DATOS.hoy });
      avisar('administrativo', `Solicitud corregida: ${tramite(s.tramite).nombre}.`, 'tramite/' + s.id); guardar();
    },
    aprobar(id) {
      const s = this.solicitud(id), t = tramite(s.tramite);
      auditar(`Aprobó ${t.nombre} (${s.id})`, 'Trámites');
      s.historial.push({ titulo: 'Revisión aprobada', texto: 'Aprobado', fecha: DATOS.hoy });
      if (t.valor) {
        s.estado = 'pago'; s.pago = crearPago(s.persona, t.nombre, t.valor, { solicitud: s.id }).id;
        avisar(s.persona, `${t.nombre} aprobado. Falta el pago.`, 'tramite/' + s.id);
      } else entregar(s);
      guardar();
    },
    devolver(id, observacion) {
      const s = this.solicitud(id); s.estado = 'devuelto'; s.observacion = observacion;
      s.historial.push({ titulo: 'Devuelta con observaciones', texto: 'Devuelto', fecha: DATOS.hoy });
      avisar(s.persona, `${tramite(s.tramite).nombre}: hay observaciones por atender.`, 'tramite/' + s.id); guardar(); auditar(`Devolvió ${tramite(s.tramite).nombre} (${s.id}) con observaciones`, 'Trámites');
    },

    pagos: () => mio(e.pagos),
    pago: id => mio(e.pagos).find(p => p.id === id),
    pagar(id, medio) {
      const p = this.pago(id); if (!p || p.estado === 'pagado') return;
      Object.assign(p, { estado: 'pagado', fecha: DATOS.hoy, medio });
      auditar(`Pagó ${p.concepto} (${p.id})`, 'Pagos');
      const s = p.solicitud && e.solicitudes.find(x => x.id === p.solicitud);
      if (s) { s.historial.push({ titulo: 'Pago recibido', texto: 'Pagado', fecha: DATOS.hoy }); entregar(s); }
      guardar();
    },
    nomina: () => activo('talento') && DATOS.nomina[sesion] || [],

    credenciales: () => mio(e.credenciales),
    credencial(codigo) {
      const c = e.credenciales.find(x => x.codigo === codigo);
      if (c) return c;
      const p = Object.values(e.personas).find(x => x.carne === codigo);
      return p && { codigo, persona: p.id, tipo: 'Carné digital', nombre: `${p.rol} · ${p.programa}`, emitida: '2026-07-15', vence: p.id === 'exalumno' ? '' : '2027-07-15', color: 'verde', rea: '', estado: 'vigente' };
    },
    /* Todas las emitidas, para la oficina de Registro. Nadie revoca una credencial propia. */
    emitidas: () => [...e.credenciales].reverse(),
    revocar(codigo, motivo) {
      const c = e.credenciales.find(x => x.codigo === codigo); if (sesion !== 'administrativo' || !c || c.persona === sesion || c.estado === 'revocada') return;
      Object.assign(c, { estado: 'revocada', motivo, revocada: DATOS.hoy });
      avisar(c.persona, `Se revocó tu credencial «${c.nombre}».`, 'credencial/' + codigo); guardar(); auditar(`Revocó la credencial ${codigo}: ${motivo.toLowerCase()}`, 'Credenciales');
    },
    vigencia: c => c.estado === 'revocada' ? 'Revocada' : c.vence && dias(c.vence) < 0 ? 'Vencida' : 'Vigente',

    grupos: () => e.grupos, grupo: id => e.grupos.find(g => g.id === id),
    guardarAsistencia(id, lista) { this.grupo(id).asistencia[DATOS.hoy] = { lista, sincronizada: navigator.onLine }; guardar(); },
    sincronizar() {
      let n = 0;
      e.grupos.forEach(g => Object.values(g.asistencia).forEach(a => { if (!a.sincronizada) { a.sincronizada = true; n++; } }));
      if (n) guardar(); return n;
    },
    responderPad(id, respuestas) {
      const pad = this.grupo(id).pad;
      pad.observaciones.forEach((o, i) => { o.respuesta = respuestas[i]; }); pad.estado = 'En revisión (observado)'; guardar(); auditar(`Respondió las observaciones del plan de ${this.grupo(id).nombre}`, 'Planeación');
    },
    atenderAlerta(id, nota) { this.grupo(id).alerta.atendida = nota; guardar(); },

    inscrito: id => (e.inscripciones[sesion] || []).includes(id),
    alternarInscripcion(id) {
      const l = e.inscripciones[sesion] = e.inscripciones[sesion] || [], i = l.indexOf(id);
      i < 0 ? l.push(id) : l.splice(i, 1); guardar(); return i < 0;
    },
    inscribirCurso(c) {
      this.alternarInscripcion(c.id);
      const p = c.valor ? crearPago(sesion, c.nombre, c.valor) : null; guardar(); return p;
    },

    notificaciones: () => mio(e.notificaciones),
    leer(id) { mio(e.notificaciones).forEach(n => { if (!id || n.id === id) n.leida = true; }); guardar(); },
    tickets: () => mio(e.tickets),
    crearTicket(asunto, mensaje) {
      const t = { id: siguiente(e.tickets, 'AYU-'), persona: sesion, asunto, mensaje, fecha: DATOS.hoy, estado: 'Recibido' };
      e.tickets.unshift(t); guardar(); return t;
    },

    /* Lo que la persona debe resolver esta semana */
    pendientes() {
      const l = [], p = e.personas[sesion], cma = activo('cma3') && Ecosistema.pad();
      if (activo('financiero')) mio(e.pagos).filter(x => x.estado === 'pendiente' && dias(x.vence) <= 7).forEach(x =>
        l.push({ icono: 'recibo', titulo: 'Pagar ' + (x.corto || x.concepto), chip: 'Vence pronto', boton: 'Pagar', ruta: 'pago/' + x.id }));
      if (!p.datosAlDia) l.push({ icono: 'datos', titulo: 'Actualizar datos', chip: 'Pendiente', tono: 'ambar', boton: 'Continuar', ruta: 'perfil' });
      if (sesion === 'profesor') {
        const hoy = new Date(DATOS.hoy + 'T12:00:00Z').getUTCDay();
        const g = e.grupos.find(x => x.horario.some(h => h.dia === hoy) && !x.asistencia[DATOS.hoy]);
        if (cma && cma.estado === 'OBSERVADO') l.push({ icono: 'libro', titulo: 'Atender observaciones en CMA 3.0', sub: cma.campo, chip: 'Observado', tono: 'ambar', boton: 'Abrir', ruta: 'aprendizaje/cma' });
        if (cma) e.grupos.filter(x => x.pad.estado === 'Observado').forEach(x => l.push({ icono: 'observacion', titulo: 'Atender observaciones del CADI', chip: 'Vence pronto', boton: 'Abrir', ruta: `aprendizaje/${x.id}/pad` }));
        if (g) l.push({ icono: 'lista', titulo: 'Registrar asistencia', sub: g.nombre, chip: 'Pendiente', tono: 'ambar', boton: 'Registrar', ruta: `aprendizaje/${g.id}/asistencia` });
        e.grupos.filter(x => x.alerta && !x.alerta.atendida).forEach(x => l.push({ icono: 'alerta', titulo: 'Revisar alerta temprana', chip: 'Pendiente', tono: 'ambar', boton: 'Revisar', ruta: `aprendizaje/${x.id}/alerta` }));
      }
      if (sesion === 'estudiante' && cma && cma.publicado) l.push({ icono: 'libro', titulo: 'Conoce tu nuevo campo', sub: cma.campo, chip: 'Nuevo', tono: 'verde', boton: 'Ver', ruta: 'aprendizaje/cma' });
      if (sesion === 'exalumno') {
        if (!p.laboralAlDia) l.push({ icono: 'maletin', titulo: 'Actualizar información laboral', chip: 'Pendiente', tono: 'ambar', boton: 'Continuar', ruta: 'perfil' });
        if (!this.inscrito('ev-1')) l.push({ icono: 'calendario', titulo: 'Confirmar encuentro de exalumnos', chip: '23 de oct.', boton: 'Ver evento', ruta: 'oportunidades/eventos' });
      }
      if (sesion === 'administrativo') e.solicitudes.filter(s => s.estado === 'revision').forEach(s =>
        l.push({ icono: 'tramites', titulo: tramite(s.tramite).nombre, sub: e.personas[s.persona].nombre, chip: 'Por revisar', tono: 'ambar', boton: 'Revisar', ruta: 'tramite/' + s.id }));
      mio(e.solicitudes).filter(s => s.estado === 'devuelto').forEach(s =>
        l.push({ icono: 'observacion', titulo: 'Corregir solicitud', sub: tramite(s.tramite).nombre, chip: 'Devuelta', tono: 'ambar', boton: 'Corregir', ruta: 'tramite/' + s.id }));
      return l;
    }
  };
})();
