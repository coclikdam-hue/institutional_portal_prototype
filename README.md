# Portal Institucional · Universidad de Cundinamarca (prototipo)

Prototipo funcional del portal de servicios, en HTML, CSS y JavaScript, sin frameworks ni compilación. Se ajusta a computador, tableta y celular.

> Todos los datos, personas, valores y documentos son ilustrativos. Los pagos son simulados y los documentos no tienen validez legal.

## Cómo abrirlo

Abre `index.html` con doble clic, o sirve la carpeta con `python -m http.server`. Los códigos QR llevan al [Verificador de Credenciales](https://coclikdam-hue.github.io/credential_verifier_prototype/) publicado, así que se pueden escanear con un celular aunque el portal esté abierto en el computador.

En **Ingresar** se elige un perfil de demostración; no hay contraseñas.

## Qué incluye cada perfil

| Perfil | Pantallas y acciones |
|---|---|
| Público | Portada, búsqueda, servicios, catálogo de trámites, vida universitaria, ayuda y verificación de credenciales |
| Estudiante (Creador de Oportunidad) | Agenda, pendientes, campos CADI, CAI y CAC con sus REA, horario, perfil de egreso, trámites, pagos, credenciales y carné digital |
| Profesor (Gestor del Conocimiento) | Campos a cargo, asistencia (también sin conexión), observaciones del PAD, alertas tempranas, nómina, trámites y credenciales |
| Exalumno (Graduado) | Trayectoria, vida laboral, empleo, formación, eventos, mentoría, documentos de grado y credenciales |
| Administrativo | Bandeja de solicitudes: aprobar o devolver, nómina y trámites |

## Recorrido sugerido

1. Como estudiante, pide un **Certificado de logros de aprendizaje**.
2. Entra como administrativo y apruébalo en **Solicitudes**.
3. Vuelve como estudiante, paga y abre el documento.
4. Escanea el QR del documento con el celular: el Verificador de Credenciales lo reconoce.
5. Para mostrar los datos del titular, escribe allí el código de autorización que aparece en **Credenciales**, dentro del documento.

## Estructura

```
index.html
css/portal.css          estilos y adaptación a móvil
data/portal-data.js     datos de demostración
js/api.js               capa de datos: aquí se conectaría el servicio real
js/huella.js            SHA-256 (igual al del verificador)
js/sello.js             sello de los documentos nuevos (idéntico en el verificador)
js/qr.js                generador de códigos QR
js/ui.js                íconos, componentes y formularios
js/publico.js           portada, servicios, ingreso, verificación, ayuda y búsqueda
js/inicio.js            inicio de cada perfil
js/aprendizaje.js       campos, grupos, trayectoria y oportunidades
js/tramites.js          trámites, solicitudes y pagos
js/credenciales.js      credenciales y documentos
js/cuenta.js            datos personales y laborales
js/app.js               navegación y estructura general
assets/img/             imágenes
```

Los cambios se guardan en el navegador. El menú del usuario tiene **Restablecer datos**.

## Documentos y Verificador de Credenciales

El QR de un documento nuevo lleva su código y un sello, para que el verificador lo compruebe desde otro dispositivo sin compartir datos. Si se cambia el código, la fecha o el tipo, el sello deja de coincidir. La dirección del verificador está en `verificador`, en `data/portal-data.js`. Si agregas un trámite que entregue documento, súmalo a `DOCUMENTOS` en `js/sello.js` y copia ese archivo al verificador.

## Pendiente para una versión real

- Firmar los documentos en el servidor de la universidad. Aquí la clave del sello es visible en el sitio.

- Reemplazar el escudo (`escudo()` en `js/ui.js`), que es una versión simplificada, por el archivo oficial.
- Reemplazar la foto de portada, recortada del mockup, por una en alta resolución.
- Conectar el inicio de sesión único, la pasarela de pagos, Moodle, CMA 3.0 y la nómina.

## Ecosistema MEDIT

Este prototipo se conecta con los otros tres (Centro de Control, Portal Institucional, CMA 3.0 y Verificador) por medio de `js/ecosistema.js`, un archivo idéntico en los cuatro repositorios. Si cambias uno, copia los otros.

Los módulos que MEDIT desactiva dejan de aparecer: Pagos (financiero), Nómina y sus trámites (talento), Matrícula (admisiones), Certificados y Grados (servicios-academicos) y CMA 3.0 (cma3). El administrativo revoca credenciales en **Emitidas** y el verificador las muestra revocadas. Ingresos, trámites, pagos y credenciales quedan en la auditoría de MEDIT. El atajo `#/como/<perfil>/<ruta>` entra con un perfil de demostración.

- **Menú común.** La franja superior lleva a las otras plataformas. Se esconde al bajar o con su flecha, y vuelve con la pestaña que queda arriba.
- **Sigue funcionando solo.** Sin datos de los otros sitios, todos los módulos se consideran activos.
- **Alcance.** Los sitios comparten datos en el mismo navegador. Lo que se cambia en un computador no se ve en otro dispositivo; en la versión real lo resuelve el API del ecosistema.
- **Probarlo en el computador.** Deja las cuatro carpetas juntas, ejecuta `python -m http.server 8090` en la carpeta que las contiene y abre `http://localhost:8090/prototipo-medit/#ecosistema`.
- **Volver atrás.** La etiqueta `punto-recuperacion-2026-12-30` guarda la versión anterior a la integración. Para recuperarla sin borrar el historial: `git restore --source=punto-recuperacion-2026-12-30 --staged --worktree .` y luego un commit.
