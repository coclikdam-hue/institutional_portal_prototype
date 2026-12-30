/* Datos de demostración del Portal Institucional.
   Todas las personas, valores, fechas y códigos son ilustrativos. */
const DATOS = {
  hoy: '2026-10-15',
  periodo: '2026-II',

  fases: ['Planeación', 'Socialización previa del contenido', 'Interacción tecnológica', 'Participación',
    'Trabajo colaborativo y cocreativo', 'Recolección de datos', 'Análisis de datos',
    'Retroalimentación, mejora y transformación', 'Logro de aprendizaje'],

  camposTipo: {
    CADI: { nombre: 'Disciplinar', largo: 'Campo de Aprendizaje Disciplinar', texto: 'El saber propio de tu disciplina.' },
    CAI: { nombre: 'Institucional', largo: 'Campo de Aprendizaje Institucional', texto: 'Núcleos que forman a la persona transhumana y la identidad de la universidad.' },
    CAC: { nombre: 'Cultural', largo: 'Campo de Aprendizaje Cultural', texto: 'Experiencias, usos, principios y valores de la comunidad universitaria.' }
  },

  personas: {
    estudiante: {
      id: 'estudiante', nombre: 'Valentina Ríos', corto: 'Valentina', rol: 'Estudiante', medit: 'Creador de Oportunidad',
      programa: 'Ingeniería de Sistemas y Computación', facultad: 'Facultad de Ingeniería', sede: 'Fusagasugá', codigo: 'EST-2024-0187',
      documento: 'CC ••••• 482', correo: 'valentina.rios@demo.edu.co', telefono: '300 000 0187', direccion: '', municipio: 'Fusagasugá',
      contactoNombre: '', contactoTelefono: '', datosAlDia: false, carne: 'UC-CAR-0187'
    },
    profesor: {
      id: 'profesor', nombre: 'Andrés Molina', corto: 'Andrés', rol: 'Profesor', medit: 'Gestor del Conocimiento y el Aprendizaje',
      programa: 'Ingeniería de Sistemas y Computación', facultad: 'Facultad de Ingeniería', sede: 'Fusagasugá', codigo: 'GCA-0042',
      documento: 'CC ••••• 915', correo: 'andres.molina@demo.edu.co', telefono: '300 000 0042', direccion: 'Calle 10 # 5-20', municipio: 'Fusagasugá',
      contactoNombre: 'Laura Molina', contactoTelefono: '300 000 0043', datosAlDia: true, carne: 'UC-CAR-0042'
    },
    exalumno: {
      id: 'exalumno', nombre: 'Camilo Herrera', corto: 'Camilo', rol: 'Exalumno', medit: 'Graduado',
      programa: 'Administración de Empresas', facultad: 'Facultad de Ciencias Administrativas, Económicas y Contables', sede: 'Facatativá', codigo: 'GRA-2023-0311',
      documento: 'CC ••••• 306', correo: 'camilo.herrera@demo.edu.co', telefono: '300 000 0311', direccion: 'Carrera 2 # 8-14', municipio: 'Facatativá',
      contactoNombre: '', contactoTelefono: '', datosAlDia: true, laboralAlDia: false, carne: 'UC-CAR-0311',
      situacion: 'Empleado', empresa: 'Cooperativa AgroSabana', cargo: 'Analista de operaciones', sector: 'Agroindustria', relacion: 'Alta', mentor: false
    },
    administrativo: {
      id: 'administrativo', nombre: 'Jorge Peña', corto: 'Jorge', rol: 'Administrativo', medit: 'Registro y Control Académico',
      programa: 'Oficina de Registro y Control Académico', facultad: 'Gestión administrativa', sede: 'Fusagasugá', codigo: 'ADM-0108',
      documento: 'CC ••••• 754', correo: 'jorge.pena@demo.edu.co', telefono: '300 000 0108', direccion: 'Calle 6 # 4-31', municipio: 'Fusagasugá',
      contactoNombre: 'Rosa Peña', contactoTelefono: '300 000 0109', datosAlDia: true, carne: 'UC-CAR-0108'
    }
  },

  /* Estudiante: espacios por campo. El avance sale de los REA y sus pesos. */
  espacios: [
    { id: 'ing-software', tipo: 'CADI', nombre: 'Ingeniería de software', gestor: 'Andrés Molina', creditos: 3, fase: 5,
      rea: [
        { texto: 'Analiza necesidades reales del territorio y las convierte en requisitos.', peso: 40, avance: 90 },
        { texto: 'Diseña soluciones en equipo con una arquitectura justificada.', peso: 35, avance: 70 },
        { texto: 'Valida la solución con evidencias y propone mejoras.', peso: 25, avance: 58 }],
      dimensiones: ['Persona', 'Aula', 'Sociedad'],
      experiencias: [
        { nombre: 'Analicemos el problema: agua en la vereda', estado: 'Lograda', fecha: '2026-09-04' },
        { nombre: 'Planifiquemos en equipo la solución', estado: 'Lograda', fecha: '2026-09-25' },
        { nombre: 'Solucionemos el problema: primer prototipo', estado: 'En curso', fecha: '2026-10-22' },
        { nombre: 'Evidenciemos soluciones con la comunidad', estado: 'Por iniciar', fecha: '2026-11-19' }],
      horario: [{ dia: 2, ini: '10:00', fin: '12:00', lugar: 'Aula 304', act: 'Encuentro del campo' }, { dia: 4, ini: '8:00', fin: '10:00', lugar: 'Aula 304', act: 'Encuentro del campo' }] },
    { id: 'bases-datos', tipo: 'CADI', nombre: 'Bases de datos', gestor: 'Andrés Molina', creditos: 3, fase: 6,
      rea: [
        { texto: 'Modela la información de una organización y sus relaciones.', peso: 50, avance: 80 },
        { texto: 'Consulta y protege datos para apoyar decisiones.', peso: 50, avance: 60 }],
      dimensiones: ['Aula', 'Institución'],
      experiencias: [
        { nombre: 'Modelo de datos de un acueducto comunitario', estado: 'Lograda', fecha: '2026-09-11' },
        { nombre: 'Laboratorio de consultas', estado: 'En curso', fecha: '2026-10-29' }],
      horario: [{ dia: 1, ini: '14:00', fin: '16:00', lugar: 'Aula 210', act: 'Encuentro del campo' }, { dia: 4, ini: '15:00', fin: '17:00', lugar: 'Laboratorio 2', act: 'Laboratorio' }] },
    { id: 'calculo', tipo: 'CADI', nombre: 'Cálculo aplicado', gestor: 'Diana Salcedo', creditos: 3, fase: 4,
      rea: [
        { texto: 'Representa fenómenos de cambio con funciones y derivadas.', peso: 60, avance: 75 },
        { texto: 'Resuelve problemas de optimización de su contexto.', peso: 40, avance: 50 }],
      dimensiones: ['Persona', 'Naturaleza'],
      experiencias: [
        { nombre: 'Medir el cambio en un cultivo', estado: 'Lograda', fecha: '2026-09-18' },
        { nombre: 'Optimizar el uso del agua', estado: 'En curso', fecha: '2026-10-27' }],
      horario: [{ dia: 3, ini: '8:00', fin: '10:00', lugar: 'Aula 102', act: 'Encuentro del campo' }, { dia: 5, ini: '8:00', fin: '10:00', lugar: 'Aula 102', act: 'Trabajo en equipo' }] },
    { id: 'emprender', tipo: 'CAI', nombre: 'Emprendimiento e innovación', gestor: 'Paola Rincón', creditos: 2, fase: 4,
      rea: [
        { texto: 'Reconoce oportunidades en su localidad con mirada ética.', peso: 50, avance: 60 },
        { texto: 'Formula una iniciativa con valor social y ambiental.', peso: 50, avance: 30 }],
      dimensiones: ['Persona', 'Familia', 'Sociedad'],
      experiencias: [
        { nombre: 'Mapa de oportunidades de mi municipio', estado: 'Lograda', fecha: '2026-09-30' },
        { nombre: 'Prototipo de iniciativa', estado: 'En curso', fecha: '2026-11-05' }],
      horario: [{ dia: 4, ini: '11:00', fin: '13:00', lugar: 'Sala de cocreación', act: 'Trabajo en equipo' }] },
    { id: 'danza', tipo: 'CAC', nombre: 'Danza y memoria del territorio', gestor: 'Hernán Cruz', creditos: 1, fase: 5,
      rea: [
        { texto: 'Reconoce la memoria cultural de su comunidad.', peso: 40, avance: 90 },
        { texto: 'Participa en una muestra colectiva y reflexiona sobre ella.', peso: 60, avance: 40 }],
      dimensiones: ['Cultura', 'Persona', 'Familia'],
      experiencias: [
        { nombre: 'Relatos de familia', estado: 'Lograda', fecha: '2026-09-15' },
        { nombre: 'Muestra cultural de cierre', estado: 'Por iniciar', fecha: '2026-11-13' }],
      horario: [{ dia: 5, ini: '14:00', fin: '16:00', lugar: 'Auditorio', act: 'Encuentro cultural' }] }
  ],

  /* Profesor: grupos a cargo, con PAD, asistencia y alertas */
  grupos: [
    { id: 'g-software', tipo: 'CADI', nombre: 'Ingeniería de software', grupo: 'Grupo 601', avance: 72, fase: 5,
      pad: { estado: 'Observado', version: 'v3', observaciones: [
        { de: 'Revisión de Facultad', fecha: '2026-10-13', texto: 'Precisar el contexto del REA 2 y su relación con el problema translocal.', respuesta: '' },
        { de: 'Revisión EFAD', fecha: '2026-10-13', texto: 'Agregar un recurso del CGCA para la fase de socialización previa.', respuesta: '' }] },
      alumnos: ['Valentina Ríos', 'Juan Camilo Duarte', 'María Fernanda Gil', 'Santiago Pardo', 'Luisa Moreno', 'Kevin Arias'],
      asistencia: {}, alerta: { alumno: 'Kevin Arias', motivo: 'Tres ausencias seguidas y sin actividad en Moodle desde el 2 de oct.', atendida: '' },
      horario: [{ dia: 2, ini: '10:00', fin: '12:00', lugar: 'Aula 304', act: 'Encuentro del campo' }, { dia: 4, ini: '8:00', fin: '10:00', lugar: 'Aula 304', act: 'Encuentro del campo' }] },
    { id: 'g-datos', tipo: 'CADI', nombre: 'Bases de datos', grupo: 'Grupo 502', avance: 68, fase: 6,
      pad: { estado: 'Aprobado', version: 'v2', observaciones: [] },
      alumnos: ['Valentina Ríos', 'Nicolás Vega', 'Daniela Prieto', 'Óscar Lozano', 'Sara Benavides'],
      asistencia: {}, alerta: null,
      horario: [{ dia: 1, ini: '14:00', fin: '16:00', lugar: 'Aula 210', act: 'Encuentro del campo' }, { dia: 4, ini: '15:00', fin: '17:00', lugar: 'Laboratorio 2', act: 'Laboratorio' }] },
    { id: 'g-ciudadania', tipo: 'CAI', nombre: 'Ciudadanía digital', grupo: 'Grupo 03', avance: 45, fase: 4,
      pad: { estado: 'En revisión', version: 'v1', observaciones: [] },
      alumnos: ['Paula Quintero', 'Felipe Rojas', 'Andrea Suárez', 'Miguel Torres'],
      asistencia: {}, alerta: null,
      horario: [{ dia: 4, ini: '11:00', fin: '13:00', lugar: 'Sala de cocreación', act: 'Trabajo en equipo' }] },
    { id: 'g-semillero', tipo: 'CAC', nombre: 'Relatos y tecnología', grupo: 'Grupo 01', avance: 60, fase: 5,
      pad: { estado: 'Aprobado', version: 'v1', observaciones: [] },
      alumnos: ['Camila Bernal', 'Julián Castro', 'Natalia Pineda'],
      asistencia: {}, alerta: null,
      horario: [{ dia: 5, ini: '10:00', fin: '12:00', lugar: 'Biblioteca', act: 'Encuentro cultural' }] }
  ],

  /* Exalumno */
  trayectoria: [
    { fecha: '2018-02-05', titulo: 'Ingreso a la universidad', texto: 'Administración de Empresas, Facatativá.' },
    { fecha: '2022-08-12', titulo: 'Experiencia en el territorio', texto: 'Plan comercial para productores de la Sabana de Occidente.' },
    { fecha: '2023-06-30', titulo: 'Grado profesional', texto: 'Título de Administrador de Empresas.', credencial: 'UC-DIP-2023-0311' },
    { fecha: '2025-11-21', titulo: 'Microcredencial en analítica', texto: 'Formación a lo largo de la vida.', credencial: 'UC-MIC-2025-0744' }
  ],
  egreso: [
    { nombre: 'Gestión de organizaciones con sentido social', avance: 92 },
    { nombre: 'Decisiones basadas en datos', avance: 84 },
    { nombre: 'Ética y ciudadanía', avance: 95 }
  ],
  ofertas: [
    { id: 'of-1', cargo: 'Coordinador de operaciones', empresa: 'Lácteos del Occidente', lugar: 'Facatativá', modalidad: 'Presencial', area: 'Administración', cierre: '2026-10-30' },
    { id: 'of-2', cargo: 'Analista de datos junior', empresa: 'Cámara Regional de Emprendimiento', lugar: 'Fusagasugá', modalidad: 'Híbrida', area: 'Datos', cierre: '2026-11-06' },
    { id: 'of-3', cargo: 'Profesional de proyectos rurales', empresa: 'Fundación Tierra Viva', lugar: 'Ubaté', modalidad: 'Presencial', area: 'Proyectos', cierre: '2026-11-12' },
    { id: 'of-4', cargo: 'Asesor comercial digital', empresa: 'Mercado Andino', lugar: 'Remoto', modalidad: 'Remota', area: 'Comercial', cierre: '2026-11-20' }
  ],
  continua: [
    { id: 'ec-1', nombre: 'Diplomado en transformación digital', horas: 120, valor: 890000, inicio: '2026-11-09', modalidad: 'Virtual' },
    { id: 'ec-2', nombre: 'Curso de formulación de proyectos', horas: 40, valor: 280000, inicio: '2026-11-03', modalidad: 'Híbrida' },
    { id: 'ec-3', nombre: 'Taller de IA responsable en el trabajo', horas: 16, valor: 0, inicio: '2026-10-28', modalidad: 'Virtual' }
  ],
  eventos: [
    { id: 'ev-1', nombre: 'Encuentro de exalumnos 2026', fecha: '2026-10-23', hora: '17:00', lugar: 'Auditorio, Fusagasugá', tipo: 'Comunidad' },
    { id: 'ev-2', nombre: 'Feria de oportunidades laborales', fecha: '2026-10-29', hora: '9:00', lugar: 'Facatativá', tipo: 'Empleo' },
    { id: 'ev-3', nombre: 'Muestra cultural del territorio', fecha: '2026-11-13', hora: '15:00', lugar: 'Girardot', tipo: 'Cultura' },
    { id: 'ev-4', nombre: 'Jornada de bienestar y deporte', fecha: '2026-10-21', hora: '8:00', lugar: 'Soacha', tipo: 'Bienestar' }
  ],

  /* Trámites. perfiles: quién lo puede pedir. valor 0: no pasa por pago */
  tramites: [
    { id: 'cert-estudios', nombre: 'Certificado de estudios', categoria: 'Certificados', icono: 'certificado', perfiles: ['estudiante'], valor: 25000, dias: 2,
      descripcion: 'Certifica tu programa, periodo y estado de matrícula.', requisitos: ['Matrícula vigente', 'Datos personales al día'],
      entrega: 'Documento digital con verificación por QR', documento: true, claves: 'constancia certificados matricula' },
    { id: 'cert-logros', nombre: 'Certificado de logros de aprendizaje', categoria: 'Certificados', icono: 'certificado', perfiles: ['estudiante', 'exalumno'], valor: 32000, dias: 3,
      descripcion: 'Detalla tus campos de aprendizaje y los resultados alcanzados.', requisitos: ['Haber cursado al menos un periodo'],
      entrega: 'Documento digital con verificación por QR', documento: true, claves: 'notas calificaciones certificados' },
    { id: 'matricula', nombre: 'Renovación de matrícula', categoria: 'Matrícula', icono: 'matricula', perfiles: ['estudiante'], valor: 0, dias: 1,
      descripcion: 'Confirma tus campos de aprendizaje para el periodo 2027-I.', requisitos: ['Estar a paz y salvo', 'Datos personales al día'],
      entrega: 'Confirmación de matrícula', claves: 'inscripcion materias campos' },
    { id: 'cancelacion', nombre: 'Cancelación de un campo de aprendizaje', categoria: 'Matrícula', icono: 'matricula', perfiles: ['estudiante'], valor: 0, dias: 3,
      descripcion: 'Retira un campo del periodo actual dentro del calendario.', requisitos: ['Solicitud antes del cierre del calendario', 'Motivo de la cancelación'],
      entrega: 'Respuesta de Registro y Control', claves: 'retirar materia' },
    { id: 'microcredencial', nombre: 'Solicitud de microcredencial', categoria: 'Credenciales', icono: 'credencial', perfiles: ['estudiante'], valor: 0, dias: 5,
      descripcion: 'Pide el reconocimiento de un momento completo del campo cultural.', requisitos: ['Todas las experiencias del momento logradas', 'Visto bueno del programa'],
      entrega: 'Microcredencial verificable', documento: true, claves: 'insignia credencial cultural' },
    { id: 'duplicado-diploma', nombre: 'Duplicado de diploma', categoria: 'Grados', icono: 'diploma', perfiles: ['exalumno'], valor: 148000, dias: 10,
      descripcion: 'Nueva copia de tu diploma, con sello y código QR.', requisitos: ['Documento de identidad', 'Declaración de pérdida o daño'],
      entrega: 'Diploma digital y físico', documento: true, claves: 'titulo grado' },
    { id: 'acta-grado', nombre: 'Copia del acta de grado', categoria: 'Grados', icono: 'certificado', perfiles: ['exalumno'], valor: 38000, dias: 2,
      descripcion: 'Copia oficial del acta con verificación en línea.', requisitos: ['Haber obtenido el título'],
      entrega: 'Documento digital con verificación por QR', documento: true, claves: 'titulo diploma certificados' },
    { id: 'verificacion-titulo', nombre: 'Carta de verificación de título', categoria: 'Grados', icono: 'certificado', perfiles: ['exalumno'], valor: 0, dias: 1,
      descripcion: 'Carta para empleadores o universidades que piden validar tu título.', requisitos: ['Nombre de la entidad que la solicita'],
      entrega: 'Documento digital con verificación por QR', documento: true, claves: 'empleador validar exterior' },
    { id: 'cert-laboral', nombre: 'Certificado laboral', categoria: 'Talento humano', icono: 'certificado', perfiles: ['profesor', 'administrativo'], valor: 0, dias: 1,
      descripcion: 'Certifica tu vinculación, cargo y dedicación.', requisitos: ['Vinculación vigente'],
      entrega: 'Documento digital con verificación por QR', documento: true, claves: 'trabajo contrato' },
    { id: 'permiso', nombre: 'Permiso o comisión académica', categoria: 'Talento humano', icono: 'calendario', perfiles: ['profesor', 'administrativo'], valor: 0, dias: 3,
      descripcion: 'Solicita permiso para un evento, una visita o una diligencia.', requisitos: ['Fechas', 'Plan para cubrir tus encuentros'],
      entrega: 'Respuesta de Talento Humano', claves: 'ausencia viaje' },
    { id: 'recurso-cgca', nombre: 'Solicitud de recurso al CGCA', categoria: 'Aprendizaje', icono: 'biblioteca', perfiles: ['profesor'], valor: 0, dias: 5,
      descripcion: 'Pide un libro, base de datos o recurso digital para tu PAD.', requisitos: ['Campo de aprendizaje relacionado', 'Referencia del recurso'],
      entrega: 'Recurso disponible en el CGCA', claves: 'biblioteca libro pad' }
  ],

  solicitudes: [
    { id: 'SOL-1041', persona: 'estudiante', tramite: 'cert-estudios', estado: 'pago', pago: 'PAG-302', detalle: 'Para postulación a una beca.',
      historial: [{ titulo: 'Solicitud recibida', texto: 'Registrado', fecha: '2026-10-12' }, { titulo: 'Revisión aprobada', texto: 'Aprobado', fecha: '2026-10-14' }] },
    { id: 'SOL-1044', persona: 'estudiante', tramite: 'microcredencial', estado: 'revision', detalle: 'Momento «Memoria del territorio», 2026-I.',
      historial: [{ titulo: 'Solicitud recibida', texto: 'Registrado', fecha: '2026-10-14' }] },
    { id: 'SOL-1032', persona: 'exalumno', tramite: 'verificacion-titulo', estado: 'completado', credencial: 'UC-CER-2026-0932', detalle: 'Cooperativa AgroSabana.',
      historial: [{ titulo: 'Solicitud recibida', texto: 'Registrado', fecha: '2026-10-01' }, { titulo: 'Revisión aprobada', texto: 'Aprobado', fecha: '2026-10-02' }, { titulo: 'Documento entregado', texto: 'Entregado', fecha: '2026-10-02' }] },
    { id: 'SOL-1045', persona: 'exalumno', tramite: 'acta-grado', estado: 'revision', detalle: 'Trámite de posgrado.',
      historial: [{ titulo: 'Solicitud recibida', texto: 'Registrado', fecha: '2026-10-15' }] },
    { id: 'SOL-1038', persona: 'profesor', tramite: 'recurso-cgca', estado: 'completado', detalle: 'Libro de arquitectura de software.',
      historial: [{ titulo: 'Solicitud recibida', texto: 'Registrado', fecha: '2026-10-08' }, { titulo: 'Revisión aprobada', texto: 'Aprobado', fecha: '2026-10-09' }, { titulo: 'Trámite finalizado', texto: 'Entregado', fecha: '2026-10-09' }] }
  ],

  pagos: [
    { id: 'PAG-301', persona: 'estudiante', concepto: 'Matrícula 2026-II, segunda cuota', corto: 'matrícula', valor: 612000, vence: '2026-10-20', estado: 'pendiente' },
    { id: 'PAG-302', persona: 'estudiante', concepto: 'Certificado de estudios', valor: 25000, vence: '2026-10-30', estado: 'pendiente', solicitud: 'SOL-1041' },
    { id: 'PAG-214', persona: 'estudiante', concepto: 'Matrícula 2026-II, primera cuota', valor: 612000, vence: '2026-08-05', estado: 'pagado', fecha: '2026-07-31', medio: 'PSE' },
    { id: 'PAG-198', persona: 'exalumno', concepto: 'Microcredencial en analítica', valor: 180000, vence: '2025-09-10', estado: 'pagado', fecha: '2025-09-04', medio: 'Tarjeta' },
    { id: 'PAG-305', persona: 'exalumno', concepto: 'Aporte voluntario Fondo de Exalumnos', valor: 50000, vence: '2026-11-30', estado: 'pendiente' },
    { id: 'PAG-290', persona: 'profesor', concepto: 'Curso de formación EFAD', valor: 90000, vence: '2026-09-15', estado: 'pagado', fecha: '2026-09-10', medio: 'PSE' }
  ],
  nomina: {
    profesor: [
      { mes: 'Septiembre 2026', fecha: '2026-09-28', devengado: 5400000, deducciones: 612000 },
      { mes: 'Agosto 2026', fecha: '2026-08-28', devengado: 5400000, deducciones: 612000 },
      { mes: 'Julio 2026', fecha: '2026-07-30', devengado: 5400000, deducciones: 598000 }],
    administrativo: [
      { mes: 'Septiembre 2026', fecha: '2026-09-28', devengado: 3850000, deducciones: 421000 },
      { mes: 'Agosto 2026', fecha: '2026-08-28', devengado: 3850000, deducciones: 421000 }]
  },

  /* estado: vigente | revocada. Vencida se calcula con la fecha */
  credenciales: [
    { codigo: 'UC-INS-2026-0418', persona: 'estudiante', tipo: 'Insignia', nombre: 'Memoria del territorio', campo: 'CAC', emitida: '2026-06-12', vence: '', color: 'verde', rea: 'Reconoce la memoria cultural de su comunidad.', estado: 'vigente' },
    { codigo: 'UC-MIC-2026-0290', persona: 'estudiante', tipo: 'Microcredencial', nombre: 'Trabajo cocreativo', campo: 'CAI', emitida: '2026-06-26', vence: '2028-06-26', color: 'dorado', rea: 'Construye soluciones con otras personas y asume acuerdos.', estado: 'vigente' },
    { codigo: 'UC-DIP-2023-0311', persona: 'exalumno', tipo: 'Diploma', nombre: 'Administrador de Empresas', campo: 'CADI', emitida: '2023-06-30', vence: '', color: 'dorado', rea: 'Perfil de egreso del programa cumplido.', estado: 'vigente' },
    { codigo: 'UC-MIC-2025-0744', persona: 'exalumno', tipo: 'Microcredencial', nombre: 'Analítica para decisiones', campo: 'CADI', emitida: '2025-11-21', vence: '2027-11-21', color: 'verde', rea: 'Interpreta datos y sustenta decisiones.', estado: 'vigente' },
    { codigo: 'UC-CER-2026-0932', persona: 'exalumno', tipo: 'Certificado', nombre: 'Carta de verificación de título', emitida: '2026-10-02', vence: '', color: 'verde', rea: '', estado: 'vigente' },
    { codigo: 'UC-INS-2024-0105', persona: 'exalumno', tipo: 'Insignia', nombre: 'Competencias digitales', campo: 'CAI', emitida: '2024-03-15', vence: '2026-03-15', color: 'verde', rea: 'Usa herramientas digitales de forma crítica y segura.', estado: 'vigente' },
    { codigo: 'UC-MIC-2026-0115', persona: 'profesor', tipo: 'Microcredencial', nombre: 'Metodología Campo de Aprendizaje', campo: 'CAI', emitida: '2026-05-08', vence: '2029-05-08', color: 'dorado', rea: 'Diseña experiencias con las nueve fases de la MCA.', estado: 'vigente' },
    { codigo: 'UC-INS-2025-0033', persona: 'profesor', tipo: 'Insignia', nombre: 'IA responsable en el aula', campo: 'CAI', emitida: '2025-10-02', vence: '', color: 'verde', rea: 'Integra IA con criterios éticos y control humano.', estado: 'vigente' },
    { codigo: 'UC-CER-2025-0500', persona: 'administrativo', tipo: 'Certificado', nombre: 'Certificado laboral', emitida: '2025-02-10', vence: '', color: 'verde', rea: '', estado: 'revocada', motivo: 'Reemplazado por una versión posterior.' }
  ],

  /* Verificador de Credenciales, al que llevan los QR, y códigos con los que el titular autoriza ver sus datos.
     Los de los documentos nuevos los calcula js/sello.js. */
  verificador: 'https://coclikdam-hue.github.io/credential_verifier_prototype/',
  autorizaciones: {
    'UC-CAR-0187': '187035', 'UC-CAR-0042': '420196', 'UC-CAR-0311': '311407', 'UC-CAR-0108': '108742', 'UC-DIP-2023-0311': '311952',
    'UC-MIC-2025-0744': '744380', 'UC-CER-2026-0932': '932516', 'UC-INS-2026-0418': '418207', 'UC-MIC-2026-0290': '290664', 'UC-INS-2024-0105': '105873',
    'UC-MIC-2026-0115': '115498', 'UC-INS-2025-0033': '330271', 'UC-CER-2025-0500': '500629'
  },

  notificaciones: [
    { id: 1, persona: 'estudiante', texto: 'La segunda cuota de tu matrícula vence el 20 de oct.', ruta: 'pago/PAG-301', leida: false },
    { id: 2, persona: 'estudiante', texto: 'Tu certificado de estudios fue aprobado. Falta el pago.', ruta: 'tramite/SOL-1041', leida: false },
    { id: 3, persona: 'profesor', texto: 'El CADI Ingeniería de software tiene 2 observaciones.', ruta: 'aprendizaje/g-software', leida: false },
    { id: 4, persona: 'profesor', texto: 'El recurso que pediste al CGCA ya está disponible.', ruta: 'tramite/SOL-1038', leida: false },
    { id: 5, persona: 'exalumno', texto: 'Hay una oferta nueva para tu perfil en Facatativá.', ruta: 'oportunidades', leida: false },
    { id: 6, persona: 'exalumno', texto: 'Tu insignia Competencias digitales venció.', ruta: 'credencial/UC-INS-2024-0105', leida: false },
    { id: 7, persona: 'administrativo', texto: 'Tienes solicitudes nuevas por revisar.', ruta: 'solicitudes', leida: false }
  ],
  tickets: [], inscripciones: {},

  servicios: [
    { nombre: 'Biblioteca y CGCA', icono: 'biblioteca', texto: 'Libros, bases de datos y recursos para tus campos de aprendizaje.', perfiles: ['estudiante', 'profesor', 'exalumno', 'administrativo'], externo: true, claves: 'libros recursos' },
    { nombre: 'Moodle', icono: 'moodle', texto: 'Actividades, entregas y valoración de tus experiencias.', perfiles: ['estudiante', 'profesor'], externo: true, claves: 'aula virtual entregas' },
    { nombre: 'CMA 3.0', icono: 'libro', texto: 'Diseño y revisión del Plan de Aprendizaje Digital (PAD).', perfiles: ['profesor', 'administrativo'], modulo: 'cma3', claves: 'cadi cai cac pad' },
    { nombre: 'Horario', icono: 'calendario', texto: 'Tus encuentros, laboratorios y espacios de la semana.', perfiles: ['estudiante', 'profesor'], ruta: 'aprendizaje', claves: 'clases agenda' },
    { nombre: 'Pagos en línea', icono: 'pagos', texto: 'Matrícula, certificados y servicios en un solo lugar.', perfiles: ['estudiante', 'profesor', 'exalumno', 'administrativo'], ruta: 'pagos', modulo: 'financiero', claves: 'recibos factura' },
    { nombre: 'Nómina', icono: 'nomina', texto: 'Desprendibles de pago y certificados.', perfiles: ['profesor', 'administrativo'], ruta: 'pagos', modulo: 'talento', claves: 'salario desprendible' },
    { nombre: 'Credenciales verificables', icono: 'credencial', texto: 'Insignias, microcredenciales y diplomas con código QR.', perfiles: ['estudiante', 'profesor', 'exalumno', 'administrativo'], ruta: 'credenciales', claves: 'insignias carne' },
    { nombre: 'Bolsa de empleo', icono: 'maletin', texto: 'Ofertas, eventos y formación para exalumnos.', perfiles: ['exalumno'], ruta: 'oportunidades', claves: 'trabajo empleo vacantes graduados' },
    { nombre: 'Verificar una credencial', icono: 'escudo', texto: 'Confirma la autenticidad de un documento. No necesitas ingresar.', perfiles: ['publico', 'estudiante', 'profesor', 'exalumno', 'administrativo'], ruta: 'verificar', claves: 'validar diploma qr empleador' }
  ],

  faq: [
    { p: '¿Cómo pido un certificado?', r: 'Entra a Trámites, elige el certificado y envía la solicitud. Cuando sea aprobada, paga en línea y descarga el documento con su código QR.' },
    { p: '¿Qué medios de pago puedo usar?', r: 'PSE, tarjeta o pago en un punto autorizado. El comprobante queda guardado en Pagos.' },
    { p: '¿Quién puede verificar mis credenciales?', r: 'Cualquier persona con el código o el QR. La consulta muestra si el documento está vigente, vencido o revocado.' },
    { p: 'Ya me gradué, ¿sigo teniendo acceso?', r: 'Sí. Como exalumno conservas tu cuenta para pedir documentos, consultar tus credenciales y ver ofertas, eventos y formación.' },
    { p: '¿Puedo registrar asistencia sin conexión?', r: 'Sí. El registro queda en tu dispositivo y se marca como sincronizado cuando vuelve la red.' }
  ],
  directorio: [
    { nombre: 'Andrés Molina', cargo: 'Profesor, Facultad de Ingeniería', sede: 'Fusagasugá', correo: 'andres.molina@demo.edu.co' },
    { nombre: 'Diana Salcedo', cargo: 'Profesora, Facultad de Ingeniería', sede: 'Fusagasugá', correo: 'diana.salcedo@demo.edu.co' },
    { nombre: 'Paola Rincón', cargo: 'Gestora CAI', sede: 'Fusagasugá', correo: 'paola.rincon@demo.edu.co' },
    { nombre: 'Hernán Cruz', cargo: 'Gestor CAC', sede: 'Girardot', correo: 'hernan.cruz@demo.edu.co' },
    { nombre: 'Jorge Peña', cargo: 'Registro y Control Académico', sede: 'Fusagasugá', correo: 'jorge.pena@demo.edu.co' }
  ],
  sedes: ['Fusagasugá (sede)', 'Girardot (seccional)', 'Ubaté (seccional)', 'Chía (extensión)', 'Facatativá (extensión)', 'Soacha (extensión)', 'Zipaquirá (extensión)']
};
