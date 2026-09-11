# TESI Hub

MVP de un banco de conocimiento escolar para almacenar, organizar y compartir documentos, presentaciones e investigaciones entre estudiantes y docentes.

## Propósito

TESI Hub busca resolver la dispersión de materiales académicos en chats, carpetas y dispositivos personales. La primera versión permite explorar recursos, buscar por título o materia, filtrar por tipo, guardar favoritos y registrar una nueva aportación en el navegador.

## Alcance del MVP

- Biblioteca inicial con recursos demostrativos.
- Búsqueda por título, materia, autor y descripción.
- Filtros por documentos, presentaciones e investigaciones.
- Orden por fecha, popularidad o título.
- Vista de detalle de cada recurso.
- Favoritos persistidos en `localStorage`.
- Formulario de carga simulado; los metadatos se guardan localmente para validar el flujo.
- Diseño responsive para escritorio, tableta y móvil.

## Cómo ejecutar

Es una aplicación estática, sin dependencias ni instalación:

1. Abre `index.html` en un navegador.
2. Para una experiencia local más estable, sirve esta carpeta con cualquier servidor estático.

La carga de archivos aún no tiene almacenamiento real. Es una decisión intencional del MVP para validar primero el flujo y los requisitos antes de conectar autenticación, base de datos y almacenamiento de documentos.

## Próximos incrementos

1. Autenticación con roles de estudiante, docente y administrador.
2. Base de datos para usuarios, recursos, materias y permisos.
3. Almacenamiento real de archivos y descarga segura.
4. Moderación, comentarios, etiquetas y métricas de uso.
5. Pruebas de usabilidad con estudiantes y docentes.

## Documentación del proyecto

La propuesta académica completa se encuentra en [`TESI_Hub_propuesta_de_proyecto.docx`](TESI_Hub_propuesta_de_proyecto.docx). Incluye propuesta de valor, FODA, estudio de mercado, viabilidad, requisitos, metodología, riesgos, indicadores y cronograma.

El backlog completo de trabajo se encuentra en [`docs/PLAN_TAREAS_TESI_HUB.md`](docs/PLAN_TAREAS_TESI_HUB.md). Incluye fases, tareas, responsables, prioridades, dependencias, criterios de aceptación y estrategia de ramas/PRs.

La guía para el equipo se encuentra en [`docs/GUIA_EJECUCION_TESI_HUB.md`](docs/GUIA_EJECUCION_TESI_HUB.md). Incluye el flujo de desarrollo, los sprints y la descripción detallada de las 162 tareas.

La gestión de GitHub se encuentra en [`docs/GESTION_GIT_GITHUB_TESI_HUB.md`](docs/GESTION_GIT_GITHUB_TESI_HUB.md). Define `master`, `dev`, ramas por paquete, pull requests, revisiones, releases y hotfixes.

## Flujo de ramas

- `master`: versión estable y lista para demostración o entrega.
- `dev`: integración del trabajo del equipo.
- Las ramas de desarrollo salen de `dev` y abren PR hacia `dev`.
- Los incrementos validados pasan mediante PR de `dev` hacia `master`.
- Los archivos `.env` no se suben; se debe copiar `.env.example` como referencia local.

La migración del prototipo actual a React, TypeScript y Vite corresponde a `F4-01` y se realizará en una rama de funcionalidad propia, después de aprobar el diseño y la arquitectura.

## Tecnologías

- HTML semántico
- CSS responsive
- JavaScript vanilla
- `localStorage` para el prototipo local
