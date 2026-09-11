# Guía de ejecución del proyecto TESI Hub

**Versión:** 1.0  
**Proyecto:** TESI Hub, banco de conocimiento escolar  
**Materia:** Fundamentos de Ingeniería de Software  
**Equipo:** cuatro personas  
**Metodología:** Scrum incremental  
**Repositorio:** https://github.com/Emmaqqs/tesi-hub-web

## 1. Propósito de esta guía

Este documento explica qué vamos a construir, por qué lo vamos a construir, cómo se organizará el trabajo y qué debe hacer cada integrante. Funciona como guía común para el equipo, referencia para Jira y evidencia de la metodología usada en la materia.

El documento complementa el backlog técnico de `docs/PLAN_TAREAS_TESI_HUB.md` y la distribución de sprints de `docs/SPRINTS_TESI_HUB.md`. Si existe una diferencia, se debe respetar la asignación puntual de Persona 1 para los flujos y decisiones técnicas importantes.

## 2. ¿Qué es TESI Hub?

TESI Hub será una aplicación web educativa donde estudiantes y docentes podrán almacenar, organizar, buscar y consultar documentos, presentaciones, investigaciones y otros materiales escolares.

El producto busca resolver un problema sencillo: los materiales suelen estar dispersos entre chats, carpetas personales, enlaces y plataformas diferentes. Como consecuencia, se pierde tiempo buscando información, se duplican trabajos y los materiales útiles no se reutilizan.

### 2.1 Propuesta de valor

TESI Hub centraliza materiales educativos escolares en un catálogo organizado, fácil de consultar y con publicación moderada. El usuario podrá encontrar recursos por título, materia, autor y tipo; guardar favoritos y aportar materiales. Los docentes o administradores podrán revisar las publicaciones antes de hacerlas visibles.

### 2.2 Usuarios principales

| Usuario | Necesidad | Funciones principales |
|---|---|---|
| Estudiante | Encontrar y guardar material confiable para sus actividades. | Explorar, buscar, filtrar, consultar, descargar y guardar favoritos. |
| Docente | Compartir material y mantenerlo organizado. | Publicar recursos, consultar sus aportaciones y revisar contenido si tiene permiso. |
| Administrador | Mantener la calidad y seguridad del contenido. | Revisar, aprobar, rechazar, reportar y controlar permisos. |

### 2.3 Alcance del MVP

El MVP incluirá:

- Catálogo de recursos educativos.
- Búsqueda por título, materia y autor.
- Filtros por tipo de recurso y ordenamiento básico.
- Vista de detalle.
- Registro, inicio de sesión y cierre de sesión.
- Perfiles y roles básicos.
- Favoritos.
- Publicación de metadatos y archivos.
- Validación de formato y tamaño.
- Moderación con estados pendiente, aprobado y rechazado.
- Reportes básicos de contenido.
- Pruebas funcionales, de permisos, responsive, accesibilidad y usabilidad.
- Documentación empresarial, técnica y académica.

Quedan fuera del MVP, salvo que haya tiempo y autorización del equipo: comentarios, calificaciones, recomendaciones con inteligencia artificial, aplicación móvil, notificaciones, integración con Google Drive o Moodle y funciones avanzadas de analítica.

## 3. ¿Por qué se eligió este desarrollo?

TESI Hub es adecuado para la materia porque permite demostrar el ciclo completo de ingeniería de software:

1. Identificar un problema educativo.
2. Investigar usuarios y alternativas.
3. Justificar la viabilidad técnica, económica, operativa y legal.
4. Levantar requisitos y convertirlos en historias de usuario.
5. Diseñar flujos, interfaz, datos, roles y arquitectura.
6. Implementar un MVP funcional.
7. Probar el producto con casos, usuarios y datos de prueba.
8. Documentar resultados, costos, riesgos y aprendizajes.

La propuesta también es controlable: se puede construir un primer catálogo con pocos tipos de archivo y reglas simples, sin depender de inteligencia artificial ni de integraciones externas complejas.

## 4. Stack y arquitectura propuesta

| Capa | Tecnología | Uso |
|---|---|---|
| Interfaz | React + TypeScript + Vite | Componentes, pantallas y navegación del cliente web. |
| Estilos | CSS con variables reutilizables | Colores, tipografía, espaciado, responsive y estados visuales. |
| Datos | Supabase PostgreSQL | Usuarios, perfiles, recursos, favoritos, estados y actividad. |
| Autenticación | Supabase Auth | Registro, inicio de sesión, sesión y cierre de sesión. |
| Archivos | Supabase Storage | Almacenamiento controlado de documentos y presentaciones. |
| Calidad | ESLint, Prettier y pruebas definidas en el proyecto | Consistencia y validaciones automáticas o manuales. |
| Repositorio | GitHub | Código, ramas, pull requests, historial y documentación. `master` es estable y `dev` integra el trabajo. |
| Despliegue | Vercel | Preview y publicación de la aplicación web. |

### 4.1 Flujo funcional principal

```text
Visitante → catálogo → búsqueda/filtros → detalle → abrir recurso

Usuario autenticado → formulario → validar metadatos y archivo → publicación pendiente
                    → revisión docente/administrador
                    → aprobado → aparece en catálogo
                    → rechazado → autor recibe motivo
```

Persona 1 define este flujo y sus decisiones técnicas. Persona 2 puede construir piezas visuales a partir del flujo aprobado. Persona 3 valida que el flujo responda al problema y a las reglas de negocio. Persona 4 verifica que el flujo pueda probarse y registra evidencias.

### 4.2 Principios técnicos

- No se guardan secretos en GitHub; se utilizan variables de entorno.
- La interfaz no debe contener credenciales de servicio.
- Los permisos se aplican en la base de datos y no solo ocultando botones.
- Los archivos deben validar extensión, tamaño y autorización.
- Los estados de carga, vacío, error y éxito deben ser visibles.
- La información de prueba debe ser ficticia y no incluir datos personales innecesarios.
- Cada función se implementa contra requisitos y criterios de aceptación identificables.

## 5. Metodología de trabajo

El equipo utilizará Scrum incremental con cinco sprints de dos semanas. Las fases académicas ordenan la documentación; los sprints ordenan la ejecución.

| Sprint | Semanas | Objetivo | Resultado esperado |
|---|---:|---|---|
| Sprint 1 — Descubrimiento y viabilidad | 1–2 | Confirmar problema, usuarios, mercado y viabilidad. | Estudio de mercado, FODA, Canvas, costos y decisión de continuar. |
| Sprint 2 — Requisitos y diseño | 3–4 | Definir qué se construirá y cómo funcionará. | Requisitos, historias, casos de uso, flujos, prototipo y arquitectura. |
| Sprint 3 — Plataforma y catálogo | 5–6 | Preparar la plataforma y construir el primer incremento. | React/Supabase preparados y catálogo funcional. |
| Sprint 4 — Usuarios y moderación | 7–8 | Completar participación, archivos y revisión. | Autenticación, favoritos, publicación, Storage y moderación. |
| Sprint 5 — Calidad y entrega | 9–10 | Probar, corregir, documentar y presentar. | Informe de calidad, manuales, piloto, presentación y entrega. |

### 5.1 Cómo se trabaja una tarea

Cada integrante debe seguir este ciclo:

1. Leer la descripción, dependencia y criterio de aceptación en Jira.
2. Confirmar que la tarea pertenece al sprint actual y que tiene responsable.
3. Revisar los requisitos, diseños o datos relacionados.
4. Trabajar en la rama del paquete funcional correspondiente.
5. Implementar o documentar solo el alcance de la tarea.
6. Ejecutar la validación indicada y guardar evidencia.
7. Actualizar la tarea con resumen, evidencia y bloqueos.
8. Solicitar revisión a otra persona.
9. Corregir observaciones y mover la tarea a `Hecho` solo cuando cumpla la definición de terminado.

### 5.2 Estados de Jira

```text
Backlog → Por hacer → En curso → En revisión → Pruebas → Hecho
                                      ↓
                                  Bloqueada
```

Una tarea bloqueada debe indicar la causa, la persona que puede desbloquearla y la siguiente acción. No se debe ocultar un bloqueo dejando la tarea en `En curso`.

### 5.3 Responsabilidades del equipo

#### Persona 1 — Jesús Emmanuel Flores Alvarado

Es la líder técnica. Realiza todo el backend, base de datos, autenticación, roles, permisos, Storage, integraciones, despliegue, pruebas avanzadas y frontend complejo. También define los flujos funcionales y decisiones de diseño que condicionan el desarrollo: navegación, exploración, publicación, moderación, estados, contratos entre pantallas y datos.

#### Persona 2 — frontend sencillo y pruebas manuales

Construye componentes visuales, formularios, tarjetas, pantallas sencillas y ajustes responsive básicos siguiendo el diseño aprobado por Persona 1. Ejecuta pruebas manuales de navegación, botones, mensajes y vistas. No se le asignan backend, base de datos, seguridad, integraciones, pruebas unitarias, automatización, CI ni despliegue.

#### Persona 3 — negocio y requisitos

Investiga el mercado, define usuarios, propuesta de valor, FODA, Canvas, costos, requisitos de negocio y validación del producto. Puede aportar contenido y comentarios de usuario, pero no define técnicamente los flujos de publicación, moderación, permisos o navegación.

#### Persona 4 — QA y documentación

Prepara el plan de pruebas, casos, datos, evidencias, defectos, usabilidad, manuales, riesgos, métricas y entrega. Revisa que el sistema cumpla los requisitos. No implementa pruebas automatizadas ni correcciones técnicas complejas.

### 5.4 Ramas y pull requests

Se trabajará por paquetes, no por una rama para cada tarea. `master` contiene la versión estable y `dev` concentra la integración. Las ramas normales nacen de `dev` y regresan a `dev` mediante PR; un PR de `dev` hacia `master` se reserva para un incremento validado.

| Rama | Paquete | Líder | Contenido |
|---|---|---|---|
| `docs/vision-requisitos` | WP-01 y WP-02 | Persona 3 | Investigación, negocio, requisitos y backlog. |
| `design/ux-arquitectura` | WP-03 | Persona 1 | Flujos, prototipo, modelo de datos y arquitectura. |
| `feat/plataforma-base` | WP-04 | Persona 1 | React, Supabase, migraciones, entorno y datos. |
| `feat/catalogo-exploracion` | WP-05 | Persona 1 | Catálogo, búsqueda, filtros y detalle. |
| `feat/usuarios-participacion` | WP-06 | Persona 1 | Autenticación, roles, favoritos y metadatos. |
| `feat/archivos-moderacion` | WP-07 | Persona 1 | Storage, carga, apertura y moderación. |
| `qa/validacion-mvp` | WP-08 | Persona 4 | Pruebas, defectos, correcciones y reporte. |
| `docs/cierre-entrega` | WP-09 | Persona 4 | Manuales, viabilidad, piloto y entrega. |

Los apoyos pueden aportar commits a la rama del líder. Se abre un PR principal por paquete. Cada commit debe mencionar los IDs que resuelve, por ejemplo: `feat(auth): implementar inicio de sesión [I2-01, I2-02]`.

### 5.5 Definición de terminado

Una tarea se considera terminada cuando:

- El resultado está implementado, configurado o documentado.
- Cumple todos sus criterios de aceptación.
- Fue revisado por otra persona.
- Tiene evidencia: captura, enlace, resultado de prueba, diagrama o documento.
- El cambio está guardado en GitHub cuando corresponde.
- Se actualizaron los documentos relacionados.

### 5.6 Ruta de ejecución y dependencias

El número de una tarea no indica por sí solo el orden exacto. El orden lo determinan las dependencias y los entregables previos. La regla general es: una tarea puede iniciar cuando sus dependencias están terminadas o cuando solo necesita un resultado ya aprobado.

| Puerta | Debe estar listo antes de avanzar | Qué habilita |
|---|---|---|
| **G0 — Alcance** | `F0-01`, `F0-03`, `F0-04`, `F0-05` y `F0-09` | Investigación, requisitos iniciales y decisiones técnicas. |
| **G1 — Evidencia de necesidad** | Resultados de `F1-06`, `F1-08`, `F1-09` y análisis `F1-10` | FODA, Canvas, propuesta de valor, costos y requisitos basados en evidencia. |
| **G2 — Viabilidad aprobada** | `F1-14`, `F1-15`, `F1-16` y decisión `F1-17` | Cerrar negocio y formalizar el alcance del MVP. |
| **G3 — Requisitos aprobados** | `F2-11` a `F2-17`, especialmente `F2-17` | Diseño funcional, casos de uso, arquitectura y modelo de datos. |
| **G4 — Diseño aprobado** | `F3-08`, `F3-16` y `F3-17` | React, Supabase, migraciones y construcción del catálogo. |
| **G5 — Plataforma preparada** | `F4-05`, `F4-06`, `F4-07`, `F4-11` y `F4-14` | Catálogo conectado a datos y pruebas con entorno reproducible. |
| **G6 — Catálogo aprobado** | `I1-12`, `I1-13`, `I1-14` y `I1-15` | Registro, favoritos, perfiles y publicación de metadatos. |
| **G7 — Participación aprobada** | `I2-14`, `I2-15`, `I2-16` y `I2-17` | Storage, carga de archivos y moderación. |
| **G8 — MVP funcional** | `I3-15`, `I3-16`, `I3-17` y `I3-18` | Pruebas finales, piloto, manuales y cierre. |

No es necesario esperar a que todo el equipo termine para avanzar; sí es necesario respetar la puerta que afecta a la tarea. Por ejemplo, Persona 3 puede analizar encuestas mientras Persona 4 prepara evidencias y Persona 1 confirma el stack, pero Persona 1 no debe implementar la publicación real antes de que el flujo y los permisos estén definidos.

### 5.7 Trabajo paralelo seguro

Estas actividades pueden avanzar al mismo tiempo porque tienen resultados diferentes:

- **Sprint 1:** Persona 3 realiza mercado y viabilidad; Persona 4 configura tablero, repositorio documental y actas; Persona 1 confirma stack y riesgos técnicos. Persona 2 puede apoyar el inventario visual de `F0-10`, sin definir flujos.
- **Sprint 2:** Persona 3 trabaja requisitos de negocio; Persona 1 transforma los requisitos aprobados en casos de uso, flujos, prototipo y arquitectura; Persona 4 prepara trazabilidad y revisiones. Persona 2 solo aporta piezas visuales cuando Persona 1 aprueba el diseño.
- **Sprint 3:** Persona 1 prepara React, Supabase, datos y conexiones; Persona 2 construye componentes visuales sencillos; Persona 4 documenta instalación y prueba; la integración se hace en la rama del paquete.
- **Sprint 4:** Persona 1 desarrolla backend, permisos, Storage y lógica de publicación/moderación; Persona 2 crea pantallas sencillas; Persona 3 valida reglas de negocio; Persona 4 prepara y ejecuta pruebas.
- **Sprint 5:** Persona 4 prueba y documenta; Persona 1 atiende automatización, seguridad, rendimiento y correcciones complejas; Persona 2 ejecuta revisiones visuales manuales; Persona 3 valida piloto, alcance y viabilidad.

Una tarea paralela no debe modificar silenciosamente el diseño de otra persona. Si una implementación descubre que el flujo no funciona, se detiene, se registra el bloqueo y Persona 1 actualiza la decisión antes de continuar.

### 5.8 ¿Puede haber dos sprints activos?

Sí, Jira puede trabajar con **Parallel Sprints**. Atlassian contempla este modo para que distintos grupos trabajen con objetivos diferentes —por ejemplo, un grupo en diseño y otro en desarrollo—, con sprints que pueden iniciarse y cerrarse de manera independiente. La función debe estar habilitada por una persona con permisos de administración de Jira.

Para TESI Hub se recomienda este orden de decisión:

1. **Opción recomendada:** mantener un solo sprint activo, asignar correctamente las tareas del Sprint 1 y cerrar las que ya tengan evidencia. Después iniciar el Sprint 2. Es la opción más clara para un equipo de cuatro personas.
2. **Opción válida si ya existe trabajo avanzado:** activar como máximo dos sprints, uno para `Descubrimiento y viabilidad` y otro para `Requisitos y diseño`, solo si las tareas del segundo no están bloqueadas por resultados que todavía no existen.
3. No activar el Sprint 2 únicamente para que aparezcan tarjetas. Cada tarea debe tener Sprint, responsable y dependencias correctos.
4. No asignar una misma tarea a dos sprints. Si una tarea se mueve, se cambia su Sprint y se deja una nota explicando la decisión.
5. No usar sprints paralelos para ocultar tareas incompletas. Los bloqueos y tareas sin evidencia deben permanecer visibles.

Si la documentación ya se elaboró antes de registrar las tareas, ese trabajo no se descarta: se adjunta como evidencia, se actualiza la descripción y la tarea se mueve a `Hecho` después de revisión. Así el Sprint 1 puede cerrarse aunque el trabajo se haya realizado parcialmente antes de Jira.

## 6. Catálogo completo de tareas

Las siguientes tareas corresponden al backlog de 162 actividades. Cada descripción indica qué hacer, qué debe entregarse, quién la lidera y qué debe existir antes de comenzar.

## Sprint 1 — Descubrimiento y viabilidad

### Fase 0 — Inicio y organización

| ID | Qué se debe hacer | Entregable y comprobación | Responsable | Dependencia |
|---|---|---|---|---|
| `F0-01` | Confirmar con el equipo el nombre TESI Hub y redactar una descripción breve de una o dos frases. | Texto aprobado que explique qué es el banco de conocimiento y para quién sirve. | Persona 3 | — |
| `F0-02` | Redactar un objetivo general y objetivos específicos que puedan comprobarse al final del proyecto. | Objetivos medibles y alineados con la materia. | Persona 3 | `F0-01` |
| `F0-03` | Describir el problema actual: materiales dispersos, dificultad para encontrar información y reutilización limitada. | Planteamiento con usuarios afectados, situación actual y consecuencias. | Persona 3 | `F0-01` |
| `F0-04` | Decidir qué funcionalidades entran al MVP y cuáles quedan fuera. | Lista explícita de incluido, no incluido y posibles ampliaciones. | Persona 3 | `F0-03` |
| `F0-05` | Confirmar integrantes, disponibilidad, roles, revisores y forma de comunicación. | Tabla de responsabilidades reales de las cuatro personas. | Persona 3 | — |
| `F0-06` | Revisar que el repositorio de GitHub sea accesible, tenga el proyecto actual y use `master` y `dev`. | Repositorio funcional, README inicial, rama estable `master` y rama de integración `dev`. | Persona 4 | — |
| `F0-07` | Documentar nombres de ramas, formato de commits, revisión y pull requests. | Guía breve que cualquier integrante pueda seguir. | Persona 4 | `F0-06` |
| `F0-08` | Configurar el proyecto de Jira con tablero Scrum, columnas, épicos y cinco sprints. | Tablero que permita ver `Por hacer`, `En curso`, `En revisión`, `Pruebas` y `Hecho`. | Persona 4 | `F0-06` |
| `F0-09` | Confirmar React, TypeScript, Vite, CSS, Supabase, Vercel y GitHub como stack. | Decisión técnica escrita con una razón breve para cada tecnología. | Persona 1 | — |
| `F0-10` | Revisar el prototipo actual y hacer inventario de sus pantallas, componentes y pendientes. | Lista o capturas de inicio, catálogo, detalle y carga de recurso. | Persona 3, con revisión de Persona 1 | — |
| `F0-11` | Revisar la propuesta académica y completar campos genéricos sin nombres o datos faltantes. | Documento base listo para ser usado por el equipo. | Persona 3 | `F0-05` |
| `F0-12` | Registrar la reunión inicial, acuerdos, fecha, asistentes, decisiones y próximos pasos. | Acta de inicio guardada en la documentación. | Persona 4 | `F0-05`, `F0-08` |

### Fase 1 — Estudio de mercado y viabilidad

| ID | Qué se debe hacer | Entregable y comprobación | Responsable | Dependencia |
|---|---|---|---|---|
| `F1-01` | Delimitar el segmento principal: estudiantes y docentes de nivel escolar. | Descripción del nivel, contexto, necesidades y límites del segmento. | Persona 3 | `F0-03` |
| `F1-02` | Separar usuarios, clientes, beneficiarios y responsables de operación. | Tabla que diferencie estudiante, docente, administrador y coordinación. | Persona 3 | `F1-01` |
| `F1-03` | Formular hipótesis verificables sobre dispersión, búsqueda, reutilización y moderación. | Hipótesis con una forma concreta de confirmarlas o rechazarlas. | Persona 3 | `F1-02` |
| `F1-04` | Diseñar una encuesta breve para estudiantes sobre cómo guardan, buscan y comparten materiales. | Formulario con preguntas de situación actual, frecuencia, frustraciones y disposición de uso. | Persona 3 | `F1-03` |
| `F1-05` | Probar la encuesta con dos personas y corregir preguntas ambiguas, repetidas o sesgadas. | Versión revisada y registro de los cambios realizados. | Persona 3 | `F1-04` |
| `F1-06` | Aplicar la encuesta a una muestra exploratoria y conservar el número de respuestas. | Exportación o capturas de resultados con fecha y tamaño de muestra. | Persona 3 | `F1-05` |
| `F1-07` | Diseñar una guía de entrevista para docentes o personas con experiencia educativa. | Preguntas sobre organización, permisos, moderación y utilidad académica. | Persona 3 | `F1-03` |
| `F1-08` | Realizar entrevistas y registrar respuestas sin almacenar datos personales innecesarios. | Notas anonimizadas, fecha y hallazgos principales de cada entrevista. | Persona 3 | `F1-07` |
| `F1-09` | Comparar Drive, WhatsApp, Moodle y carpetas personales como alternativas actuales. | Tabla de función, ventaja, limitación y oportunidad para TESI Hub. | Persona 3 | `F1-02` |
| `F1-10` | Analizar encuestas y entrevistas para encontrar patrones y necesidades repetidas. | Resumen con datos, observaciones, hallazgos y limitaciones de la muestra. | Persona 3 | `F1-06`, `F1-08` |
| `F1-11` | Elaborar el FODA a partir de la evidencia y las alternativas investigadas. | Al menos cuatro fortalezas, oportunidades, debilidades y amenazas justificadas. | Persona 3 | `F1-09`, `F1-10` |
| `F1-12` | Completar el Modelo Canvas con usuarios, propuesta, canales, actividades, recursos, costos e ingresos. | Canvas coherente con los hallazgos, no solo una lista genérica. | Persona 3 | `F1-10`, `F1-11` |
| `F1-13` | Redactar la propuesta de valor provisional con beneficios diferenciadores. | Una frase principal y explicación de por qué resuelve el problema. | Persona 3 | `F1-10`, `F1-12` |
| `F1-14` | Estimar costos de desarrollo, hosting, almacenamiento, dominio y mantenimiento. | Tabla de costos iniciales, mensuales y variables; separar supuestos de precios reales. | Persona 3 | `F0-09` |
| `F1-15` | Crear un escenario económico académico con costos, ingresos hipotéticos y punto de equilibrio. | Fórmula, supuestos, escenario conservador y explicación de sus límites. | Persona 3 | `F1-14` |
| `F1-16` | Evaluar viabilidad técnica, económica, operativa y legal. | Cada dimensión debe tener evidencia, riesgo, respuesta y decisión. | Persona 3 | `F1-14`, `F1-15` |
| `F1-17` | Decidir si el equipo continúa, ajusta o detiene el alcance. | Acta que apruebe continuar con un MVP controlado y enumere ajustes. | Persona 3 | `F1-16` |

**Revisión del Sprint 1:** el equipo debe poder explicar el problema, los usuarios, la oportunidad, la propuesta de valor, los costos y por qué el MVP es viable.

## Sprint 2 — Requisitos y diseño

### Fase 2 — Levantamiento y especificación de requisitos

| ID | Qué se debe hacer | Entregable y comprobación | Responsable | Dependencia |
|---|---|---|---|---|
| `F2-01` | Identificar partes interesadas y clasificar su interés, influencia y necesidad. | Mapa de interesados con estudiante, docente, administrador y coordinación. | Persona 3 | `F1-02` |
| `F2-02` | Construir la persona de estudiante con contexto, metas, frustraciones y comportamiento. | Ficha que conecte hallazgos con necesidades del producto. | Persona 3 | `F1-10` |
| `F2-03` | Construir la persona de docente enfocada en compartir, ordenar y acompañar. | Ficha con objetivos, obstáculos y criterios de utilidad. | Persona 3 | `F1-10` |
| `F2-04` | Construir la persona de administrador enfocada en permisos y moderación. | Ficha con responsabilidades, riesgos y acciones autorizadas. | Persona 3 | `F1-02` |
| `F2-05` | Representar cómo se guardan y encuentran materiales actualmente. | Diagrama o descripción del proceso actual y sus puntos de dolor. | Persona 3 | `F1-10` |
| `F2-06` | Representar el proceso futuro con TESI Hub: publicar, consultar, guardar y moderar. | Flujo de negocio validado por Persona 1 antes de convertirlo en software. | Persona 3, con revisión de Persona 1 | `F2-05` |
| `F2-07` | Redactar historias del MVP usando “Como..., quiero..., para...”. | Historias agrupadas por catálogo, cuenta, participación y moderación. | Persona 3 | `F2-02`, `F2-03`, `F2-04` |
| `F2-08` | Definir RF-01 a RF-12 con acciones observables y sin ambigüedad. | Catálogo de requisitos funcionales con identificadores únicos. | Persona 3 | `F2-07` |
| `F2-09` | Definir RNF-01 a RNF-09 para seguridad, rendimiento, usabilidad, compatibilidad y disponibilidad. | Requisitos no funcionales con forma de verificación. | Persona 3 | `F2-07` |
| `F2-10` | Definir RB-01 a RB-06 sobre estados, permisos, formatos y moderación. | Reglas de negocio claras y compatibles con el diseño técnico. | Persona 3 | `F2-07` |
| `F2-11` | Escribir criterios de aceptación por historia en lenguaje comprobable. | Cada historia debe indicar condiciones y resultado esperado. | Persona 3 | `F2-07`, `F2-08` |
| `F2-12` | Convertir las historias principales en casos de uso y flujos implementables. | Casos para iniciar sesión, buscar, publicar, descargar, guardar y moderar. | Persona 1 | `F2-08` |
| `F2-13` | Priorizar requisitos con MoSCoW. | Cada requisito queda como Must, Should, Could o Won't, con justificación. | Persona 3 | `F2-08`, `F2-09`, `F2-10` |
| `F2-14` | Construir la matriz que relacione requisito, diseño, tarea y prueba. | Primera matriz de trazabilidad sin requisitos Must huérfanos. | Persona 4 | `F2-11`, `F2-12` |
| `F2-15` | Convertir historias priorizadas en tarjetas de Jira con criterios y dependencias. | Backlog sin historias duplicadas y con IDs del plan. | Persona 4 | `F2-13` |
| `F2-16` | Revisar requisitos con las cuatro personas y resolver contradicciones. | Acta de revisión con cambios, decisiones y pendientes. | Persona 3 | `F2-14`, `F2-15` |
| `F2-17` | Aprobar la línea base de requisitos del MVP. | Versión fechada que servirá para diseño, desarrollo y pruebas. | Persona 3 | `F2-16` |

### Fase 3 — Análisis y diseño

En esta fase Persona 1 tiene la responsabilidad directa de definir los flujos funcionales y las decisiones de diseño que afectan al código. Las revisiones de negocio y QA no sustituyen esa responsabilidad.

| ID | Qué se debe hacer | Entregable y comprobación | Responsable | Dependencia |
|---|---|---|---|---|
| `F3-01` | Definir la arquitectura de información: secciones, jerarquía y navegación. | Mapa que conecte inicio, catálogo, detalle, cuenta, publicación y moderación. | Persona 1 | `F2-12` |
| `F3-02` | Diseñar el flujo de exploración: buscar, filtrar, ordenar y abrir un recurso. | Diagrama con entradas, estados, resultados y salida del flujo. | Persona 1 | `F2-06` |
| `F3-03` | Diseñar el flujo de publicación: formulario, metadatos, archivo, validación y estado pendiente. | Flujo aprobado que pueda implementarse sin decisiones pendientes. | Persona 1 | `F2-06` |
| `F3-04` | Diseñar el flujo de moderación: bandeja, revisión, aprobación, rechazo y motivo. | Flujo con roles permitidos, estados y consecuencias en el catálogo. | Persona 1 | `F2-10` |
| `F3-05` | Elaborar wireframes de inicio, catálogo, detalle, carga y moderación. | Wireframes relacionados con los requisitos y flujos definidos. | Persona 1 | `F3-01`, `F3-02` |
| `F3-06` | Definir colores, tipografía, espaciado, componentes y estados visuales. | Sistema visual reutilizable para que el frontend sea consistente. | Persona 1 | `F3-05` |
| `F3-07` | Actualizar el prototipo navegable con los flujos principales. | Prototipo que permita recorrer explorar, publicar y moderar. | Persona 1 | `F3-05`, `F3-06` |
| `F3-08` | Probar el prototipo con al menos tres personas y registrar observaciones. | Resultados de usabilidad, problemas y recomendaciones, sin rediseñar por cuenta propia. | Persona 4 | `F3-07` |
| `F3-09` | Diseñar el modelo entidad-relación de usuarios, perfiles, recursos, favoritos y estados. | Diagrama con relaciones, cardinalidades y reglas principales. | Persona 1 | `F2-08`, `F2-10` |
| `F3-10` | Convertir el modelo en un esquema lógico de PostgreSQL. | Tablas, campos, tipos, claves, índices y restricciones documentados. | Persona 1 | `F3-09` |
| `F3-11` | Definir la matriz de roles y permisos para estudiante, docente y administrador. | Tabla explícita de lectura, creación, modificación, aprobación y reporte. | Persona 1 | `F2-10` |
| `F3-12` | Diseñar la arquitectura React, Supabase Auth, PostgreSQL, Storage y Vercel. | Diagrama de componentes y explicación de las comunicaciones principales. | Persona 1 | `F0-09`, `F3-10` |
| `F3-13` | Definir contratos de datos para recurso, perfil, favoritos y errores. | Objetos, campos obligatorios, respuestas esperadas y estados de error. | Persona 1 | `F3-10`, `F3-12` |
| `F3-14` | Identificar riesgos de privacidad y seguridad y definir controles. | Lista de datos que no se guardan, políticas de acceso y protección de archivos. | Persona 1 | `F3-11`, `F3-12` |
| `F3-15` | Diseñar estados de carga, vacío, error y éxito para cada flujo importante. | Especificación de mensajes, botones, reintentos y comportamiento esperado. | Persona 1 | `F3-07` |
| `F3-16` | Revisar que cada requisito Must tenga una representación en el diseño. | Revisión de trazabilidad con hallazgos y correcciones solicitadas. | Persona 4 | `F2-14`, `F3-15` |
| `F3-17` | Aprobar la línea base de diseño y arquitectura después de incorporar revisiones. | Versión fechada y lista para iniciar la preparación técnica. | Persona 1 | `F3-08`, `F3-16` |

**Revisión del Sprint 2:** se debe demostrar que el equipo sabe qué construirá, cómo recorrerá el usuario los flujos y cómo se protegerán datos, roles y archivos.

## Sprint 3 — Plataforma y catálogo

### Fase 4 — Preparación técnica

| ID | Qué se debe hacer | Entregable y comprobación | Responsable | Dependencia |
|---|---|---|---|---|
| `F4-01` | Migrar la interfaz existente a React, TypeScript y Vite sin perder el diseño aprobado. | La aplicación arranca y muestra la base del prototipo sin errores bloqueantes. | Persona 1 | `F3-17` |
| `F4-02` | Definir carpetas, componentes, páginas, servicios y convenciones de importación. | Estructura documentada y entendible para las cuatro personas. | Persona 1 | `F4-01` |
| `F4-03` | Centralizar variables CSS, colores, tipografía, espaciado y estilos reutilizables. | Sistema visual implementable que evita estilos duplicados o contradictorios. | Persona 1 | `F4-01` |
| `F4-04` | Crear el proyecto de Supabase y configurar el acceso del equipo. | Proyecto accesible con credenciales manejadas mediante variables de entorno. | Persona 1 | `F3-17` |
| `F4-05` | Crear migraciones iniciales para las tablas y restricciones definidas. | La base de datos se puede crear de forma reproducible desde un entorno limpio. | Persona 1 | `F3-10`, `F4-04` |
| `F4-06` | Configurar autenticación de desarrollo para cuentas de prueba. | Una cuenta de prueba puede registrarse, iniciar sesión y cerrar sesión. | Persona 1 | `F4-04` |
| `F4-07` | Crear seed o datos ficticios para poblar el catálogo. | Recursos realistas de varias materias y tipos, sin datos personales reales. | Persona 1 | `F4-05` |
| `F4-08` | Confirmar convenciones de commits, ramas, revisiones y PRs. | Guía de colaboración accesible desde el repositorio. | Persona 4 | `F0-07` |
| `F4-09` | Configurar ESLint y Prettier con comandos reproducibles. | El proyecto puede revisar formato y errores básicos antes del PR. | Persona 1 | `F4-01` |
| `F4-10` | Configurar integración continua para compilar y ejecutar validaciones en cada PR. | Un PR muestra automáticamente si las validaciones básicas pasan o fallan. | Persona 1 | `F4-09` |
| `F4-11` | Crear `.env.example` y documentar las variables necesarias sin incluir secretos. | Otra persona puede configurar el proyecto siguiendo el ejemplo. | Persona 1 | `F4-04` |
| `F4-12` | Preparar una URL de preview o un procedimiento sencillo para ver cambios. | El equipo puede revisar la aplicación sin depender de la computadora del desarrollador. | Persona 1 | `F4-01` |
| `F4-13` | Documentar instalación, variables, migraciones, seed y ejecución local. | README que permita levantar el proyecto desde cero. | Persona 4 | `F4-01`, `F4-04` |
| `F4-14` | Revisar la preparación técnica completa y registrar bloqueadores. | Lista de verificación aprobada para comenzar el catálogo. | Persona 4 | `F4-05`, `F4-13` |

### Incremento 1 — Catálogo y exploración

| ID | Qué se debe hacer | Entregable y comprobación | Responsable | Dependencia |
|---|---|---|---|---|
| `I1-01` | Construir layout general, encabezado, navegación y contenedor de contenido. | La estructura se ve correctamente en escritorio y móvil. | Persona 2 | `F4-01` |
| `I1-02` | Construir la pantalla de inicio con resumen y acción principal hacia el catálogo. | El visitante entiende qué es TESI Hub y cómo comenzar a explorar. | Persona 2 | `I1-01` |
| `I1-03` | Construir la tarjeta de recurso con tipo, título, materia, autor y métricas. | Las tarjetas muestran datos consistentes y tienen acción hacia el detalle. | Persona 2 | `F4-07` |
| `I1-04` | Conectar el catálogo con la fuente de datos y evitar datos duplicados por pantalla. | Los recursos se cargan desde Supabase o la fuente definida por Persona 1. | Persona 1 | `F4-07`, `I1-03` |
| `I1-05` | Implementar búsqueda por título, materia y autor. | Los resultados cambian con el texto y pueden limpiarse. | Persona 1 | `I1-04` |
| `I1-06` | Implementar filtros por tipo de recurso. | Se pueden mostrar documentos, presentaciones e investigaciones por separado. | Persona 1 | `I1-04` |
| `I1-07` | Implementar ordenamiento por fecha, popularidad y título. | La opción seleccionada cambia el orden visible de forma comprobable. | Persona 2 | `I1-04` |
| `I1-08` | Construir la vista de detalle con descripción, autor, materia, formato y métricas. | El usuario puede identificar el recurso antes de abrirlo. | Persona 2 | `I1-03` |
| `I1-09` | Implementar estados de carga, catálogo vacío y error de consulta. | Cada estado tiene mensaje, acción posible y no deja la pantalla rota. | Persona 1 | `I1-04` |
| `I1-10` | Ajustar catálogo y detalle para móvil y tableta. | No hay desplazamiento horizontal, cortes ni controles inutilizables. | Persona 2 | `I1-05`, `I1-08` |
| `I1-11` | Revisar navegación con teclado, foco, nombres accesibles y orden lógico. | Elementos interactivos principales pueden utilizarse sin mouse. | Persona 4 | `I1-01`, `I1-08` |
| `I1-12` | Probar el catálogo con recursos de varias materias, tipos y longitudes de texto. | Resultados y errores quedan registrados con capturas o notas. | Persona 4 | `I1-09`, `I1-10` |
| `I1-13` | Corregir defectos detectados en la prueba del catálogo. | Defectos críticos corregidos o documentados con causa y decisión. | Persona 1 | `I1-12` |
| `I1-14` | Realizar una demostración del flujo explorar → buscar → filtrar → detalle. | El equipo observa el incremento y registra comentarios o pendientes. | Persona 4 | `I1-13` |
| `I1-15` | Aprobar el incremento 1 contra sus criterios de aceptación. | Acta o comentario de Jira con aceptación, pendientes y evidencia. | Persona 1 | `I1-14` |

**Revisión del Sprint 3:** una persona debe poder abrir TESI Hub, consultar el catálogo, buscar, filtrar, ordenar y ver el detalle de un recurso.

## Sprint 4 — Usuarios y moderación

### Incremento 2 — Usuarios y participación

| ID | Qué se debe hacer | Entregable y comprobación | Responsable | Dependencia |
|---|---|---|---|---|
| `I2-01` | Construir pantallas de registro e inicio de sesión con sus estados visuales. | Formularios con campos, validaciones visibles y mensajes claros. | Persona 2 | `I1-15`, `F4-06` |
| `I2-02` | Conectar registro, inicio y cierre de sesión con Supabase Auth. | Una cuenta de prueba puede entrar, mantener sesión y salir correctamente. | Persona 1 | `I2-01` |
| `I2-03` | Crear tabla y pantalla de perfil con nombre, rol y datos mínimos. | El perfil se guarda y se muestra asociado a la cuenta correcta. | Persona 1 | `I2-02`, `F4-05` |
| `I2-04` | Proteger rutas privadas y redirigir cuando no existe sesión. | Una persona sin sesión no puede abrir vistas privadas directamente. | Persona 1 | `I2-02` |
| `I2-05` | Implementar identificación de roles de estudiante, docente y administrador. | El rol se conserva y se usa para decidir acciones disponibles. | Persona 1 | `F3-11`, `I2-03` |
| `I2-06` | Crear políticas RLS para que cada rol solo lea o modifique lo permitido. | Las reglas funcionan desde la base de datos, no solo desde la interfaz. | Persona 1 | `I2-05` |
| `I2-07` | Crear tabla de favoritos con relación única usuario-recurso. | No se puede guardar dos veces el mismo favorito para la misma cuenta. | Persona 1 | `F3-10`, `I2-02` |
| `I2-08` | Construir guardar y quitar favoritos y reflejar el estado en pantalla. | El cambio se ve de inmediato y persiste al volver a entrar. | Persona 2 | `I2-07` |
| `I2-09` | Construir la vista “Mis recursos”. | El usuario ve separadas sus aportaciones del catálogo general. | Persona 2 | `I2-03`, `I2-04` |
| `I2-10` | Construir formulario de publicación y captura de título, descripción, materia y tipo. | El formulario coincide con el flujo diseñado por Persona 1. | Persona 2 | `F2-08`, `F3-03` |
| `I2-11` | Validar en la lógica los metadatos obligatorios y sus límites. | No se puede guardar un recurso incompleto o inválido. | Persona 1 | `I2-10` |
| `I2-12` | Guardar los metadatos y asociarlos con el usuario en estado pendiente. | La aportación aparece vinculada al autor correcto y no se publica todavía. | Persona 1 | `I2-10`, `I2-11` |
| `I2-13` | Implementar mensajes de éxito, error y cancelación del formulario. | La persona sabe qué ocurrió después de cada acción. | Persona 2 | `I2-10` |
| `I2-14` | Probar permisos y participación con cuentas de estudiante, docente y administrador. | Se registran resultados y cualquier acceso incorrecto. | Persona 4 | `I2-06`, `I2-08`, `I2-12` |
| `I2-15` | Corregir defectos del incremento de usuarios. | No quedan defectos críticos abiertos en autenticación, permisos o persistencia. | Persona 1 | `I2-14` |
| `I2-16` | Documentar flujo de usuarios y matriz de permisos real. | El manual coincide con el comportamiento observado en la aplicación. | Persona 4 | `I2-14` |
| `I2-17` | Aprobar el incremento 2. | El equipo valida que el usuario puede entrar, guardar y registrar una aportación. | Persona 3 | `I2-15`, `I2-16` |

### Incremento 3 — Archivos y moderación

| ID | Qué se debe hacer | Entregable y comprobación | Responsable | Dependencia |
|---|---|---|---|---|
| `I3-01` | Crear el bucket de Storage para documentos y definir su configuración. | El almacenamiento existe y la configuración está documentada. | Persona 1 | `I2-17` |
| `I3-02` | Conectar la carga de archivos al formulario de publicación. | El archivo se guarda y queda asociado al recurso correcto. | Persona 1 | `I3-01`, `I2-12` |
| `I3-03` | Validar extensiones permitidas antes de cargar el archivo. | Los formatos fuera del alcance se rechazan con mensaje claro. | Persona 1 | `I3-02` |
| `I3-04` | Validar el tamaño máximo documentado. | Un archivo demasiado grande no se guarda ni deja datos incompletos. | Persona 1 | `I3-02` |
| `I3-05` | Configurar acceso seguro al Storage y sus políticas. | Solo las operaciones permitidas pueden consultar o modificar archivos. | Persona 1 | `F3-14`, `I3-01` |
| `I3-06` | Construir la acción de descarga o apertura controlada desde el detalle. | Una cuenta autorizada puede abrir el recurso y una no autorizada recibe respuesta segura. | Persona 2 | `I3-05` |
| `I3-07` | Implementar estados pendiente, aprobado y rechazado en datos. | El estado se guarda y solo puede modificarse con el permiso correspondiente. | Persona 1 | `F2-10`, `I2-12` |
| `I3-08` | Construir bandeja de revisión para docente o administrador. | Se muestran publicaciones pendientes con metadatos relevantes. | Persona 2 | `I3-07`, `I2-05` |
| `I3-09` | Implementar aprobar y rechazar publicaciones con registro del cambio. | Un aprobado aparece en catálogo y un rechazado no se publica. | Persona 1 | `I3-08` |
| `I3-10` | Mostrar al autor el motivo de rechazo. | El autor puede consultar qué debe corregir sin exponer información indebida. | Persona 2 | `I3-09` |
| `I3-11` | Implementar reportes de contenido y su consulta por moderación. | Un usuario reporta y el moderador ve el reporte relacionado. | Persona 1 | `I3-08` |
| `I3-12` | Registrar actividad básica de publicaciones y revisiones. | La actividad incluye autor, acción y fecha, respetando permisos. | Persona 1 | `I3-09` |
| `I3-13` | Decidir si los comentarios pertenecen al MVP o se posponen. | Acta con argumentos, impacto y decisión; es una tarea P2. | Persona 3 | `I2-17` |
| `I3-14` | Implementar comentarios solo si fueron aprobados y no ponen en riesgo el MVP. | Comentarios validados y con moderación básica, o decisión documentada de posponer. | Persona 1 | `I3-13` |
| `I3-15` | Probar el flujo publicar → revisar → aprobar → abrir con archivos de prueba. | Evidencia del flujo completo y resultados por cada estado. | Persona 4 | `I3-02`, `I3-06`, `I3-09` |
| `I3-16` | Probar formatos, tamaños y permisos inválidos. | Cada caso rechaza correctamente y no deja información inconsistente. | Persona 4 | `I3-03`, `I3-04`, `I3-05` |
| `I3-17` | Corregir defectos del incremento de archivos y moderación. | Defectos críticos corregidos o justificados antes de la aprobación. | Persona 1 | `I3-15`, `I3-16` |
| `I3-18` | Aprobar el MVP funcional completo. | El equipo puede demostrar catálogo, cuenta, publicación y moderación. | Persona 3 | `I3-17` |

**Revisión del Sprint 4:** se debe demostrar el flujo completo de una aportación, desde el inicio de sesión y carga hasta la revisión, aprobación y consulta del recurso.

## Sprint 5 — Calidad y entrega

### Fase 8 — Pruebas y calidad

| ID | Qué se debe hacer | Entregable y comprobación | Responsable | Dependencia |
|---|---|---|---|---|
| `F8-01` | Definir alcance, tipos de prueba, ambiente, datos, responsables y criterios de salida. | Plan de pruebas que cubra el MVP y sus requisitos. | Persona 4 | `F2-17`, `I3-18` |
| `F8-02` | Preparar cuentas de estudiante, docente y administrador y recursos ficticios. | Datos reproducibles para probar cada rol y flujo. | Persona 4 | `I2-05`, `I3-01` |
| `F8-03` | Diseñar casos de prueba funcionales para los requisitos Must. | Casos con precondición, pasos, resultado esperado y resultado real. | Persona 4 | `F8-01` |
| `F8-04` | Seleccionar lógica que merece pruebas unitarias: filtros, validaciones y transformaciones. | Diseño de pruebas con entradas, salidas y casos límite. | Persona 1 | `F4-01` |
| `F8-05` | Implementar las pruebas unitarias seleccionadas. | Comando reproducible que ejecute las pruebas y reporte fallos. | Persona 1 | `F8-04` |
| `F8-06` | Probar registro, inicio, cierre, persistencia de sesión y rutas protegidas. | Evidencias de casos correctos e incorrectos. | Persona 4 | `I2-02` |
| `F8-07` | Probar catálogo con coincidencias, sin coincidencias, filtros y combinaciones. | Resultados registrados para búsqueda y filtros. | Persona 4 | `I1-15` |
| `F8-08` | Probar favoritos y perfiles con más de una cuenta. | Confirmación de que los datos pertenecen al usuario correcto y persisten. | Persona 4 | `I2-17` |
| `F8-09` | Probar carga, Storage y apertura de archivos permitidos e inválidos. | Evidencias de éxito, rechazo y mensajes de error. | Persona 4 | `I3-18` |
| `F8-10` | Verificar roles, RLS y permisos intentando operaciones autorizadas y no autorizadas. | Evidencia de que la protección funciona también desde la base de datos. | Persona 1 | `I2-06`, `I3-05` |
| `F8-11` | Automatizar con Playwright los flujos mínimos de explorar, iniciar sesión y publicar. | Pruebas E2E ejecutables desde el proyecto o CI. | Persona 1 | `F8-03` |
| `F8-12` | Revisar la interfaz en escritorio, tableta y móvil. | Lista de desbordamientos, cortes o controles inutilizables y su corrección. | Persona 2 | `I1-10`, `I3-18` |
| `F8-13` | Revisar etiquetas, foco, contraste y mensajes principales. | Evidencias de accesibilidad básica y problemas pendientes. | Persona 4 | `I1-11`, `I3-18` |
| `F8-14` | Diseñar protocolo de usabilidad con tareas, preguntas, consentimiento y registro. | Guion breve que se pueda aplicar a estudiantes o docentes. | Persona 4 | `F1-10`, `F3-08` |
| `F8-15` | Ejecutar la prueba de usabilidad y registrar tiempos, errores y comentarios. | Resultados anonimizados y oportunidades clasificadas. | Persona 4 | `F8-14` |
| `F8-16` | Crear registro de defectos con severidad, evidencia, responsable y estado. | Tabla o tablero de defectos reproducibles. | Persona 4 | `F8-06` |
| `F8-17` | Corregir defectos críticos y altos sin cambiar el alcance aprobado. | Correcciones integradas y verificadas. | Persona 1 | `F8-16` |
| `F8-18` | Ejecutar regresión sobre funciones aprobadas después de las correcciones. | Evidencia de que las correcciones no rompieron el MVP. | Persona 1 | `F8-17` |
| `F8-19` | Revisar carga inicial y respuesta de las operaciones principales. | Medición básica, contexto del ambiente y acciones recomendadas. | Persona 1 | `F8-18` |
| `F8-20` | Consolidar plan, casos, resultados, defectos, evidencias y conclusión. | Informe de calidad listo para anexarse a la entrega. | Persona 4 | `F8-18`, `F8-19` |

### Fase 9 — Cierre y presentación

| ID | Qué se debe hacer | Entregable y comprobación | Responsable | Dependencia |
|---|---|---|---|---|
| `F9-01` | Actualizar la matriz de trazabilidad con implementación y resultado de prueba. | Cada requisito tiene evidencia o una explicación de su estado. | Persona 4 | `F8-20` |
| `F9-02` | Comparar el alcance planeado con lo realmente construido. | Lista de cumplido, pospuesto y descartado, con razones. | Persona 3 | `I3-18` |
| `F9-03` | Actualizar costos y supuestos usando lo aprendido durante el proyecto. | Análisis económico final separado entre datos reales e hipótesis. | Persona 3 | `F1-15`, `F8-20` |
| `F9-04` | Actualizar riesgos con probabilidad, impacto, respuesta y estado. | Registro final de riesgos y decisiones de mitigación. | Persona 3 | `F8-16` |
| `F9-05` | Definir indicadores de uso, calidad, adopción y cumplimiento. | Indicadores con fórmula, fuente y forma de interpretación. | Persona 3 | `F1-10`, `F8-20` |
| `F9-06` | Redactar manual de usuario para registro, búsqueda, publicación, favoritos y moderación. | Guía con pasos, capturas y mensajes importantes. | Persona 4 | `I3-18` |
| `F9-07` | Redactar manual técnico con instalación, estructura, variables, datos y despliegue. | Documento suficiente para que otro integrante pueda mantener el proyecto. | Persona 1 | `F4-14`, `F8-20` |
| `F9-08` | Documentar el procedimiento de despliegue en Vercel y configuración de servicios. | Pasos reproducibles para publicar una versión. | Persona 1 | `F4-12`, `I3-18` |
| `F9-09` | Ejecutar un piloto controlado del MVP con participantes y tareas concretas. | Registro de participantes anonimizados, tareas, resultados y observaciones. | Persona 4 | `F8-20` |
| `F9-10` | Clasificar la retroalimentación del piloto y proponer acciones. | Hallazgos priorizados por impacto y esfuerzo. | Persona 3 | `F9-09` |
| `F9-11` | Aplicar ajustes finales aprobados y ejecutar una regresión breve. | Cambios de alta prioridad integrados sin romper el flujo. | Persona 1 | `F9-10` |
| `F9-12` | Preparar presentación de 10 a 12 diapositivas. | Presentación con problema, mercado, propuesta, metodología, MVP y resultados. | Persona 4 | `F9-01`, `F9-03`, `F9-10` |
| `F9-13` | Preparar guion de demostración con datos de respaldo y recorrido corto. | Demo ensayada que cubra catálogo, cuenta, publicación y moderación. | Persona 1 | `F9-11` |
| `F9-14` | Empaquetar repositorio, documentos, evidencias y presentación final. | Entrega con nombres, versiones y enlaces verificados. | Persona 4 | `F9-06`, `F9-07`, `F9-12`, `F9-13` |
| `F9-15` | Realizar retrospectiva del equipo sobre resultados, problemas y mejoras. | Acta final con aprendizajes y acciones para futuros proyectos. | Persona 3 | `F9-14` |

**Revisión del Sprint 5:** la entrega debe poder ser revisada por la profesora sin explicaciones ocultas: debe contener producto, pruebas, documentación, resultados, costos, riesgos y presentación.

## 7. Cómo registrar evidencias

Cada tarea debe dejar una evidencia proporcional a su naturaleza:

| Tipo de tarea | Evidencia esperada |
|---|---|
| Investigación | Formulario, respuestas, notas anonimizadas, tabla comparativa o análisis. |
| Requisito o decisión | Documento, tabla, acta, historia, criterio o matriz actualizada. |
| Diseño | Diagrama, wireframe, prototipo, captura o especificación de estados. |
| Código | PR, commit, preview, captura y comando de validación. |
| Configuración | Captura sin secretos, archivo de ejemplo, migración o procedimiento reproducible. |
| Prueba | Caso, resultado esperado/real, captura, video breve o reporte de ejecución. |
| Revisión | Comentario de Jira, checklist, aprobación o acta. |

No se deben subir contraseñas, tokens, datos personales reales ni archivos educativos con información sensible.

## 8. Cómo trabajar en Jira

Cada tarea debe conservar su ID entre corchetes, por ejemplo `[F0-01]`. Al actualizarla:

1. Mantener el título, Epic, prioridad y responsable correctos.
2. Asignar el sprint definido en `SPRINTS_TESI_HUB.md`.
3. Escribir en la descripción qué se hará y qué no se hará.
4. Añadir la dependencia o indicar que no existe.
5. Agregar enlace a PR, documento, preview o evidencia.
6. Mover el estado solo cuando el trabajo realmente cambie de etapa.
7. Si aparece un defecto, no ocultarlo: enlazarlo a la tarea o registrarlo con severidad.

La Persona 1 debe ser la asignada real en Jira para `F2-12`, `F3-01` a `F3-07`, `F3-09` a `F3-15`, `F3-17` y `F4-01` a `F4-03`, además de las tareas técnicas indicadas en el plan.

## 9. Reglas para decidir si una tarea está lista

Antes de mover una tarea a `Hecho`, la persona revisora debe responder afirmativamente:

- ¿El resultado corresponde al objetivo de la tarea?
- ¿Se cumplieron todos los criterios de aceptación?
- ¿Se respetó el flujo definido por Persona 1?
- ¿La evidencia permite comprobarlo?
- ¿Se actualizaron Jira y la documentación relacionada?
- ¿El cambio está integrado en la rama o PR correcto?
- ¿No quedaron secretos, datos personales o pasos sin documentar?

## 10. Riesgos y respuestas rápidas

| Riesgo | Respuesta |
|---|---|
| El alcance crece por querer agregar comentarios, IA o aplicación móvil. | Mantener esas funciones como P2 y proteger el flujo mínimo del MVP. |
| Se diseñan pantallas sin considerar datos o permisos. | Persona 1 aprueba los flujos y contratos antes de implementar. |
| Una persona trabaja sin conocer las decisiones del equipo. | Leer esta guía, revisar Jira y preguntar en la planificación del sprint. |
| Se pierde tiempo por demasiadas ramas y PRs. | Trabajar por paquete funcional y concentrar aportes en la rama del líder. |
| Las pruebas se dejan para el último día. | Persona 4 prepara casos desde requisitos y prueba cada incremento. |
| Se usan datos reales de estudiantes o docentes. | Usar datos ficticios y anonimizar resultados de investigación y usabilidad. |
| Las tareas no aparecen en el tablero. | Confirmar Sprint, filtro del tablero, estado y proyecto; los épicos no sustituyen al Sprint. |

## 11. Resultado final esperado

Al terminar los cinco sprints, TESI Hub debe contar con una aplicación web demostrable y un paquete académico completo:

- Producto funcional con catálogo, cuentas, favoritos, publicación y moderación.
- Repositorio organizado con historial, ramas y pull requests.
- Requisitos, diseño, arquitectura y matriz de trazabilidad.
- Estudio de mercado, FODA, Canvas, propuesta de valor y viabilidad.
- Plan de pruebas, resultados, defectos y evidencias.
- Manual de usuario, manual técnico y procedimiento de despliegue.
- Piloto, indicadores, presentación y retrospectiva.

La meta no es desarrollar todas las funciones posibles, sino demostrar con evidencia que el equipo puede identificar una necesidad, diseñar una solución, construir un MVP y evaluar su resultado mediante un proceso de ingeniería de software.
