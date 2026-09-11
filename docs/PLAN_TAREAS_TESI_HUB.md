# Plan de tareas — TESI Hub

**Versión:** 1.2
**Proyecto:** TESI Hub, banco de conocimiento escolar  
**Metodología:** híbrida incremental con Scrum  
**Equipo:** cuatro integrantes  
**Uso:** backlog base para Jira, Linear o GitHub Projects

**Guía para el equipo:** [GUIA_EJECUCION_TESI_HUB.md](GUIA_EJECUCION_TESI_HUB.md)

**Gestión de GitHub:** [GESTION_GIT_GITHUB_TESI_HUB.md](GESTION_GIT_GITHUB_TESI_HUB.md)

## 1. Cómo utilizar este archivo

Este documento divide el proyecto en fases académicas y en incrementos funcionales. Las fases ordenan la documentación que solicita la materia; los incrementos permiten construir el software por partes demostrables.

Cada tarea debe convertirse en una tarjeta del tablero. La persona responsable la ejecuta y otra persona la revisa. Las tareas marcadas como `P0` son necesarias para el MVP; las `P1` mejoran la entrega y las `P2` quedan como ampliaciones.

Estados recomendados:

```text
Backlog → Por hacer → En curso → Revisión → Pruebas → Hecho
                                      ↓
                                  Bloqueada
```

Límite recomendado: máximo tres tareas en `En curso` para evitar que el equipo empiece demasiadas cosas al mismo tiempo.

## 2. Roles sugeridos

Los roles no sustituyen la colaboración del equipo. Son responsables principales; cada tarea debe tener también una persona revisora.

| Código | Rol | Responsabilidades |
|---|---|---|
| `NEG` | Negocio y requisitos | Problema, usuarios, estudio de mercado, FODA, Canvas, requisitos y viabilidad. |
| `TL` | Liderazgo técnico y diseño funcional | Flujos funcionales, decisiones de interacción, arquitectura, contratos y criterios técnicos de implementación. |
| `UXFE` | UX/UI y frontend | Implementación visual, componentes sencillos, responsive y accesibilidad. Trabaja sobre los flujos aprobados por `TL`. |
| `BE` | Backend y datos | Supabase, base de datos, autenticación, roles, Storage y seguridad. |
| `QA` | Calidad y documentación | Plan de pruebas, evidencias, defectos, manuales, métricas y entrega final. |

## 3. Distribución acordada entre las cuatro personas

La distribución no busca ser equitativa. La Persona 1 concentra toda la complejidad técnica: backend, base de datos, arquitectura, integraciones, seguridad, automatización y las partes pesadas del frontend. La Persona 2 se concentra en frontend sencillo y pruebas manuales básicas. Las Personas 3 y 4 concentran negocio, requisitos, QA, evidencias y documentación, con apoyo puntual en frontend.

| Persona | Carga principal | Puede apoyar en | No debe ser su responsabilidad principal |
|---|---|---|---|
| **Persona 1** | Todo el backend, base de datos, arquitectura, autenticación, roles, permisos, Storage, integraciones, despliegue, pruebas avanzadas y definición de los flujos funcionales importantes. | Frontend pesado y diseño funcional: exploración, publicación, moderación, navegación, estados, contratos entre pantallas y datos. | No queda limitada a revisar: es la responsable técnica principal y aprueba los flujos antes de implementarlos. |
| **Persona 2** | Frontend sencillo: maquetación, componentes visuales, formularios, tarjetas y ajustes responsive básicos, siguiendo los flujos definidos por Persona 1. | Pruebas manuales de navegación, visuales y validaciones simples de interfaz. | Backend, base de datos, seguridad, integraciones, pruebas unitarias, pruebas automatizadas, CI, despliegue y definición de flujos funcionales. |
| **Persona 3** | Estudio de mercado, propuesta de valor, FODA, Canvas, requisitos y parte de QA/documentación. | Validación de que los flujos y pantallas representen las necesidades del usuario y el negocio. | Backend, infraestructura y definición técnica de los flujos de publicación, moderación o permisos. |
| **Persona 4** | QA, plan de pruebas, evidencias, riesgos, documentación, viabilidad y cierre. | Responsive, accesibilidad, estados de interfaz y manuales dentro del frontend. | Backend y decisiones técnicas de infraestructura. |

### 3.1 Paquetes de trabajo y asignación

Cada paquete agrupa varias tareas relacionadas. La persona indicada como **líder** es responsable de que el paquete termine; las personas de **apoyo** pueden aportar commits a la misma rama y no necesitan abrir un PR separado.

| Paquete | Tareas incluidas | Líder | Apoyo | Resultado |
|---|---|---|---|---|
| **WP-01 — Visión y validación** | `F0-01` a `F0-05`, `F0-10` a `F0-12`, `F1-01` a `F1-17` | Persona 3 | Persona 4 | Problema, usuarios, mercado, FODA, Canvas, viabilidad y acuerdos iniciales. |
| **WP-02 — Requisitos y backlog** | `F2-01` a `F2-17` | Persona 3 | Persona 1 en casos de uso y flujos; Persona 4 en revisión | Personas, historias, requisitos, prioridades, criterios y trazabilidad. |
| **WP-03 — UX, prototipo y arquitectura** | `F3-01` a `F3-17` | Persona 1 | Persona 3 en validación de negocio y requisitos; Persona 2 en piezas visuales sencillas; Persona 4 en evidencias | Flujos, wireframes, prototipo, modelo de datos, permisos y arquitectura aprobada. |
| **WP-04 — Plataforma base** | `F0-06` a `F0-09`, `F4-01` a `F4-14` | Persona 1 | Persona 2 en interfaz; Persona 4 en documentación | Proyecto React/Vite, Supabase, migraciones, datos de prueba, entorno y CI. |
| **WP-05 — Catálogo y exploración** | `I1-01` a `I1-15` | Persona 1 | Persona 2 en maquetación y componentes sencillos; Persona 4 en revisión y evidencias | Inicio, catálogo, búsqueda, filtros, detalle y estados de interfaz. |
| **WP-06 — Usuarios y participación** | `I2-01` a `I2-17` | Persona 1 | Persona 2 en pantallas; Persona 4 en pruebas; Persona 3 en revisión de flujo | Registro, sesión, perfiles, roles, RLS, favoritos y publicación de metadatos. |
| **WP-07 — Archivos y moderación** | `I3-01` a `I3-18` | Persona 1 | Persona 2 en UI; Persona 3 en validación de reglas de negocio; Persona 4 en QA | Storage, carga, descarga, estados, revisión, aprobación y reportes. |
| **WP-08 — Calidad y validación** | `F8-01` a `F8-20` | Persona 4 | Persona 1 en pruebas avanzadas, seguridad, automatización y correcciones; Persona 2 en pruebas manuales sencillas; Persona 3 en usabilidad | Plan, casos, resultados, defectos, pruebas de permisos, usabilidad e informe de calidad. |
| **WP-09 — Cierre y entrega** | `F9-01` a `F9-15` | Persona 4 | Persona 3 en negocio y presentación; Persona 1 en manual técnico; Persona 2 en evidencias visuales | Trazabilidad final, viabilidad, manuales, piloto, presentación y paquete final. |

### 3.2 Carga estimada por persona

La mayor carga queda en la Persona 1 porque lidera `WP-04`, `WP-06` y `WP-07`, además de apoyar integraciones del catálogo y correcciones técnicas. La Persona 2 concentra una carga alta de implementación frontend y pruebas, pero no participa en negocio. Las Personas 3 y 4 concentran la documentación, validación y calidad; su apoyo frontend se limita a piezas concretas para que no se convierta en una cuarta línea de frontend independiente.

| Persona | Paquetes que lidera | Tipo de trabajo predominante |
|---|---|---|
| Persona 1 | `WP-03`, `WP-04`, `WP-05`, `WP-06`, `WP-07` + tareas técnicas de `WP-08` | Mayor carga: backend, datos, arquitectura, seguridad, integraciones, definición de flujos, frontend complejo y pruebas avanzadas. |
| Persona 2 | No lidera paquetes; contribuye a `WP-05`, `WP-06`, `WP-07` y `WP-08` | Frontend sencillo y pruebas manuales básicas bajo los flujos aprobados. |
| Persona 3 | `WP-01`, `WP-02` | Negocio, requisitos, entrevistas y validación del diseño, sin ser responsable de definir los flujos técnicos. |
| Persona 4 | `WP-08`, `WP-09` | QA, evidencias, riesgos, documentación y cierre. |

### 3.3 Asignación puntual para evitar tareas demasiado difíciles

En las tablas de cada fase se conserva el código de rol (`TL`, `BE`, `UXFE`, `QA` o `NEG`) para indicar el tipo de trabajo. La asignación puntual de esta sección tiene prioridad para repartir la carga entre personas.

#### Persona 1 — tareas difíciles y técnicas

Persona 1 debe encargarse directamente de las tareas que requieran mayor conocimiento técnico o puedan bloquear al equipo:

- Definir los casos de uso y los flujos funcionales principales: `F2-12`.
- Definir la arquitectura de información, exploración, publicación, moderación, wireframes, sistema visual, prototipo y estados de interfaz: `F3-01` a `F3-07`, `F3-15` y `F3-17`.
- Arquitectura técnica, modelo de datos, contratos, permisos y seguridad: `F3-09` a `F3-14`.
- Migración a React/Vite, estructura base, sistema visual implementable, Supabase, migraciones, autenticación de desarrollo, seed, entorno, CI, variables y preview: `F4-01` a `F4-07` y `F4-09` a `F4-12`.
- Integración del catálogo con datos, búsqueda, filtros, estados complejos y correcciones técnicas: `I1-04` a `I1-06`, `I1-09`, `I1-13` e `I1-15`.
- Registro, sesión, perfiles, protección de rutas, roles, RLS, favoritos en datos, validaciones y persistencia: `I2-02` a `I2-07`, `I2-11`, `I2-12` e `I2-15`.
- Storage, carga, validación de archivos, seguridad, estados, aprobación, rechazo, reportes, actividad y correcciones: `I3-01` a `I3-05`, `I3-07`, `I3-09`, `I3-11`, `I3-12` e `I3-17`.
- Pruebas avanzadas y correcciones de alta complejidad: `F8-04`, `F8-05`, `F8-10`, `F8-11`, `F8-17`, `F8-18` y `F8-19`.
- Manual técnico y procedimiento de despliegue: `F9-07` y `F9-08`.

#### Persona 2 — frontend sencillo y pruebas básicas

Persona 2 no realizará backend ni pruebas técnicas avanzadas. Sus tareas serán acotadas a componentes visuales y comprobaciones sencillas:

- Maquetar layout, inicio, tarjetas, detalle, ordenamiento y responsive básico: `I1-01` a `I1-03`, `I1-07`, `I1-08` e `I1-10`.
- Construir las pantallas de registro, favoritos, “Mis recursos”, formulario de publicación y mensajes de interfaz; Persona 1 hará la integración: `I2-01`, `I2-08` a `I2-10` e `I2-13`.
- Construir la interfaz de apertura de recurso, bandeja de moderación y motivo de rechazo; Persona 1 hará la lógica y los permisos: `I3-06`, `I3-08` e `I3-10`.
- Implementar únicamente las piezas visuales que Persona 1 le asigne a partir del prototipo y los flujos aprobados. Estas aportaciones se integran en la rama liderada por Persona 1 y no cambian la responsabilidad de diseño.
- Ejecutar pruebas manuales básicas: navegación, botones, formularios, mensajes, vistas móvil/escritorio y capturas de evidencia.

Quedan fuera del alcance de Persona 2: `F8-04`, `F8-05`, `F8-10`, `F8-11`, `F8-17`, `F8-18`, `F8-19`, RLS, Storage, autenticación real, migraciones, CI y despliegue.

#### Persona 3 — negocio, requisitos y UX

Persona 3 se encargará de `F0-01` a `F0-05`, `F0-10` a `F0-12`, toda la Fase 1 y la parte de negocio de la Fase 2, excepto `F2-12`. Persona 1 definirá los casos de uso y los flujos que se convertirán en software; Persona 3 aportará necesidades, reglas de negocio y validación de usuario. También revisará que el producto mantenga la propuesta de valor.

Apoyará en frontend únicamente con contenido, textos y validación de que las pantallas correspondan a las necesidades detectadas. No será responsable de definir técnicamente el flujo de publicación, moderación, permisos o navegación.

#### Persona 4 — QA, evidencias y cierre

Persona 4 liderará el plan de pruebas, casos, datos de prueba, pruebas manuales, usabilidad, registro de defectos, evidencias, documentación, riesgos, viabilidad y presentación. También podrá apoyar en responsive, accesibilidad visual, estados de interfaz y manual de usuario.

Persona 4 no implementará las pruebas automatizadas ni las correcciones técnicas complejas; esas tareas corresponden a Persona 1.

## 4. Definición de terminado

Una tarea pasa a `Hecho` únicamente cuando:

- El resultado está escrito, implementado o configurado.
- Cumple sus criterios de aceptación.
- Fue revisado por otro integrante.
- Tiene evidencia: captura, enlace, resultado de prueba, diagrama o documento.
- El cambio está guardado en GitHub.
- La documentación relacionada fue actualizada.

## 5. Estrategia de ramas y PRs

No se creará una rama por cada tarea. Se trabajará por funcionalidad o paquete de trabajo, con una rama y un PR principal por paquete. Las tareas individuales se identifican dentro del PR y en los commits.

`master` será la rama estable y `dev` la rama de integración. Todas las ramas normales se crearán desde `dev` y sus PRs apuntarán a `dev`. Solo los incrementos revisados se integrarán mediante un PR de `dev` hacia `master`.

| Rama | Paquetes incluidos | Líder de la rama | PR esperado |
|---|---|---|---|
| `docs/vision-requisitos` | `WP-01` + `WP-02` | Persona 3 | `dev` → `dev`: PR-01, investigación, negocio y requisitos. |
| `design/ux-arquitectura` | `WP-03` | Persona 1 | `dev` → `dev`: PR-02, flujos, prototipo, modelo de datos y arquitectura. Persona 3 valida necesidades de negocio y Persona 2 aporta piezas visuales sencillas bajo dirección de Persona 1. |
| `feat/plataforma-base` | `WP-04` | Persona 1 | `dev` → `dev`: PR-03, React, Supabase, migraciones, entorno y datos. |
| `feat/catalogo-exploracion` | `WP-05` | Persona 1 | `dev` → `dev`: PR-04, catálogo, búsqueda, filtros y detalle. Persona 2 aporta maquetación y componentes sencillos. |
| `feat/usuarios-participacion` | `WP-06` | Persona 1 | `dev` → `dev`: PR-05, autenticación, roles, favoritos y publicación de metadatos. |
| `feat/archivos-moderacion` | `WP-07` | Persona 1 | `dev` → `dev`: PR-06, Storage, carga, descarga y moderación. |
| `qa/validacion-mvp` | `WP-08` | Persona 4 | `dev` → `dev`: PR-07, pruebas, correcciones y reporte de calidad. Persona 1 integra automatización y correcciones complejas. |
| `docs/cierre-entrega` | `WP-09` | Persona 4 | `dev` → `dev`: PR-08, manuales, viabilidad, piloto y entrega final. |

### Reglas para reducir PRs

1. La rama de trabajo se crea desde `dev` cuando inicia el paquete.
2. El líder de la rama puede recibir commits de las personas de apoyo.
3. Cada commit menciona los IDs que resuelve, por ejemplo: `feat(auth): implementar inicio de sesión [I2-01, I2-02]`.
4. Se abre un único PR cuando el paquete está listo para revisión.
5. El PR debe incluir resumen, tareas resueltas, capturas o evidencias, pruebas ejecutadas y pendientes.
6. Se requieren dos revisiones: una técnica o de frontend y otra de negocio, QA o documentación, según el paquete.
7. No se mezclan dos paquetes grandes en el mismo PR.
8. Los hotfixes solo abren PR independiente cuando el error bloquea el trabajo o afecta una función ya aprobada.
9. Después de fusionar un paquete, se actualiza `dev` antes de iniciar el siguiente.

### Orden de integración recomendado

```text
PR-01 → PR-02 → PR-03 → PR-04 → PR-05 → PR-06 → PR-07 → PR-08 → PR de `dev` a `master`
```

El equipo puede trabajar en paralelo dentro de una fase, pero debe respetar las dependencias. Por ejemplo, Persona 2 puede avanzar con componentes visuales mientras Persona 1 prepara la base de datos; la integración se realiza en `feat/catalogo-exploracion` cuando ambos trabajos estén listos.

## 6. Fases y tareas

### Fase 0 — Inicio y organización

**Objetivo:** confirmar la identidad del proyecto, el alcance y la forma de trabajo.

| ID | Tarea | Prioridad | Responsable | Dependencias | Criterio de aceptación / salida |
|---|---|---:|---|---|---|
| `F0-01` | Confirmar el nombre TESI Hub y su descripción breve. | P0 | `NEG` | — | Existe un texto de una o dos frases aprobado por el equipo. |
| `F0-02` | Redactar el objetivo general y los objetivos específicos. | P0 | `NEG` | `F0-01` | Los objetivos son medibles y están alineados con la materia. |
| `F0-03` | Definir el problema que resolverá TESI Hub. | P0 | `NEG` | `F0-01` | El problema identifica usuarios, situación actual y consecuencia. |
| `F0-04` | Definir el alcance inicial y lo que queda fuera del MVP. | P0 | `NEG` | `F0-03` | Existe una lista de incluido / no incluido. |
| `F0-05` | Confirmar integrantes, disponibilidad y responsabilidades. | P0 | `NEG` | — | Cada integrante tiene un rol principal y uno de respaldo. |
| `F0-06` | Crear y revisar el repositorio de GitHub. | P0 | `QA` | — | El repositorio contiene el proyecto, la rama estable `master` y la rama de integración `dev`. |
| `F0-07` | Definir reglas de ramas, commits y pull requests. | P0 | `QA` | `F0-06` | Existe una guía breve de colaboración. |
| `F0-08` | Configurar el tablero Scrum y sus estados. | P0 | `QA` | `F0-06` | El tablero reproduce el flujo definido en este documento y permite trabajar con sprints. |
| `F0-09` | Confirmar el stack tecnológico. | P0 | `BE` | — | Queda registrado: React, TypeScript, Vite, CSS, Supabase, Vercel y GitHub. |
| `F0-10` | Revisar el prototipo visual actual y registrar sus pantallas. | P0 | `UXFE` | — | Se documentan inicio, catálogo, detalle y carga de recurso. |
| `F0-11` | Revisar la propuesta académica de TESI Hub y completar campos genéricos. | P0 | `NEG` | `F0-05` | Documento sin nombres o datos pendientes de completar. |
| `F0-12` | Registrar el acta de inicio y los acuerdos del equipo. | P0 | `QA` | `F0-05`, `F0-08` | Acta con fecha, asistentes, acuerdos y siguientes pasos. |

**Salida de la fase:** acta de inicio, alcance, roles, repositorio, tablero y propuesta base.

### Fase 1 — Estudio de mercado y viabilidad

**Objetivo:** validar el problema, conocer usuarios y justificar que TESI Hub es viable.

| ID | Tarea | Prioridad | Responsable | Dependencias | Criterio de aceptación / salida |
|---|---|---:|---|---|---|
| `F1-01` | Definir el segmento principal: estudiantes y docentes de nivel escolar. | P0 | `NEG` | `F0-03` | Segmento descrito con contexto, necesidades y límites. |
| `F1-02` | Identificar usuarios, clientes y beneficiarios. | P0 | `NEG` | `F1-01` | Se diferencian usuario, administrador, docente y coordinación. |
| `F1-03` | Formular las hipótesis del problema. | P0 | `NEG` | `F1-02` | Hay hipótesis verificables sobre dispersión, búsqueda y reutilización de materiales. |
| `F1-04` | Diseñar la encuesta para estudiantes. | P0 | `NEG` | `F1-03` | Encuesta con preguntas de situación actual, frecuencia, frustraciones y disposición de uso. |
| `F1-05` | Probar la encuesta con dos personas y corregirla. | P0 | `NEG` | `F1-04` | No hay preguntas ambiguas o duplicadas. |
| `F1-06` | Aplicar la encuesta a estudiantes. | P0 | `NEG` | `F1-05` | Se obtiene una muestra exploratoria y se registra el número de respuestas. |
| `F1-07` | Diseñar la guía de entrevista para docentes. | P0 | `NEG` | `F1-03` | Incluye preguntas de organización, permisos, moderación y utilidad académica. |
| `F1-08` | Realizar entrevistas a docentes o personas con experiencia educativa. | P0 | `NEG` | `F1-07` | Se documentan respuestas y observaciones sin datos personales innecesarios. |
| `F1-09` | Investigar alternativas actuales: Drive, WhatsApp, Moodle y carpetas personales. | P0 | `NEG` | `F1-02` | Se comparan función, ventaja, limitación y oportunidad para TESI Hub. |
| `F1-10` | Analizar los resultados de encuestas y entrevistas. | P0 | `NEG` | `F1-06`, `F1-08` | Se identifican patrones, necesidades y hallazgos relevantes. |
| `F1-11` | Elaborar el análisis FODA. | P0 | `NEG` | `F1-09`, `F1-10` | FODA con al menos cuatro elementos por cuadrante. |
| `F1-12` | Completar el Modelo Canvas. | P0 | `NEG` | `F1-10`, `F1-11` | Canvas con segmentos, propuesta, canales, recursos, actividades, costos e ingresos. |
| `F1-13` | Definir la propuesta de valor validada provisionalmente. | P0 | `NEG` | `F1-10`, `F1-12` | Una frase principal y beneficios diferenciadores. |
| `F1-14` | Estimar costos de desarrollo, hosting, almacenamiento y mantenimiento. | P0 | `NEG` | `F0-09` | Costos separados en iniciales, mensuales y variables. |
| `F1-15` | Definir un escenario económico académico. | P1 | `NEG` | `F1-14` | Se explica la fórmula de costos, ingresos hipotéticos y punto de equilibrio. |
| `F1-16` | Evaluar viabilidad técnica, económica, operativa y legal. | P0 | `NEG` | `F1-14`, `F1-15` | Cada dimensión tiene evidencia, riesgo y decisión. |
| `F1-17` | Redactar la decisión de continuar, ajustar o detener el proyecto. | P0 | `NEG` | `F1-16` | El equipo aprueba continuar con un MVP controlado. |

**Salida de la fase:** estudio de mercado, entrevistas, FODA, Canvas, propuesta de valor y viabilidad.

### Fase 2 — Levantamiento y especificación de requisitos

**Objetivo:** convertir las necesidades encontradas en requisitos claros y comprobables.

| ID | Tarea | Prioridad | Responsable | Dependencias | Criterio de aceptación / salida |
|---|---|---:|---|---|---|
| `F2-01` | Crear el mapa de partes interesadas. | P0 | `NEG` | `F1-02` | Cada parte tiene interés, influencia y necesidad. |
| `F2-02` | Crear la persona de estudiante. | P0 | `NEG` | `F1-10` | Persona con contexto, objetivo, frustraciones y comportamiento. |
| `F2-03` | Crear la persona de docente. | P0 | `NEG` | `F1-10` | Persona con objetivos de revisión, orden y acompañamiento. |
| `F2-04` | Crear la persona de administrador. | P0 | `NEG` | `F1-02` | Persona con permisos, moderación y control de contenido. |
| `F2-05` | Documentar el proceso actual de guardar y encontrar materiales. | P0 | `NEG` | `F1-10` | El proceso actual y sus problemas están representados. |
| `F2-06` | Documentar el proceso futuro con TESI Hub. | P0 | `NEG` | `F2-05` | El flujo incluye publicar, consultar, guardar y moderar. |
| `F2-07` | Redactar historias de usuario del MVP. | P0 | `NEG` | `F2-02`, `F2-03`, `F2-04` | Cada historia usa “Como / quiero / para”. |
| `F2-08` | Definir requisitos funcionales RF-01 a RF-12. | P0 | `NEG` | `F2-07` | Cada requisito tiene identificador y descripción no ambigua. |
| `F2-09` | Definir requisitos no funcionales RNF-01 a RNF-09. | P0 | `NEG` | `F2-07` | Se cubren seguridad, rendimiento, usabilidad, compatibilidad y disponibilidad. |
| `F2-10` | Definir reglas de negocio RB-01 a RB-06. | P0 | `NEG` | `F2-07` | Se documentan estados, permisos, formatos y moderación. |
| `F2-11` | Definir criterios de aceptación por historia. | P0 | `NEG` | `F2-07`, `F2-08` | Los criterios son observables y comprobables. |
| `F2-12` | Crear casos de uso principales. | P0 | `TL` | `F2-08` | Se cubren iniciar sesión, buscar, publicar, descargar, guardar y moderar. |
| `F2-13` | Priorizar requisitos con MoSCoW. | P0 | `NEG` | `F2-08`, `F2-09`, `F2-10` | Cada requisito queda clasificado como Must, Should, Could o Won't. |
| `F2-14` | Crear la matriz de trazabilidad. | P0 | `QA` | `F2-11`, `F2-12` | Cada requisito se vincula con diseño, tarea y prueba. |
| `F2-15` | Convertir historias en tarjetas del backlog. | P0 | `QA` | `F2-13` | Todas las historias prioritarias tienen tarjeta y criterios. |
| `F2-16` | Revisar requisitos con los cuatro integrantes. | P0 | `NEG` | `F2-14`, `F2-15` | Se eliminan contradicciones, duplicados y requisitos fuera de alcance. |
| `F2-17` | Aprobar la línea base de requisitos del MVP. | P0 | `NEG` | `F2-16` | Existe una versión fechada que se usará para diseño y pruebas. |

**Salida de la fase:** documento de requisitos, historias de usuario, casos de uso, reglas, prioridades y trazabilidad.

### Fase 3 — Análisis y diseño

**Objetivo:** definir cómo será la experiencia y cómo se organizará técnicamente el sistema.

| ID | Tarea | Prioridad | Responsable | Dependencias | Criterio de aceptación / salida |
|---|---|---:|---|---|---|
| `F3-01` | Diseñar la arquitectura de información. | P0 | `TL` | `F2-12` | Secciones, navegación y jerarquía de contenido definidas. |
| `F3-02` | Diseñar el flujo de exploración de recursos. | P0 | `TL` | `F2-06` | El usuario puede buscar, filtrar, ordenar y abrir un recurso. |
| `F3-03` | Diseñar el flujo de publicación. | P0 | `TL` | `F2-06` | El usuario puede capturar metadatos y adjuntar un archivo. |
| `F3-04` | Diseñar el flujo de moderación. | P0 | `TL` | `F2-10` | El administrador puede revisar, aprobar o rechazar. |
| `F3-05` | Elaborar wireframes de las pantallas principales. | P0 | `TL` | `F3-01`, `F3-02` | Existen wireframes de inicio, catálogo, detalle, carga y moderación. |
| `F3-06` | Definir el sistema visual: colores, tipografía, espaciado y estados. | P1 | `TL` | `F3-05` | Hay reglas reutilizables para mantener consistencia. |
| `F3-07` | Actualizar el prototipo navegable. | P0 | `TL` | `F3-05`, `F3-06` | El prototipo permite recorrer el flujo principal. |
| `F3-08` | Realizar una revisión de usabilidad del prototipo. | P0 | `QA` | `F3-07` | Al menos tres personas prueban el flujo y se registran hallazgos. |
| `F3-09` | Diseñar el modelo entidad-relación. | P0 | `BE` | `F2-08`, `F2-10` | Se modelan usuarios, perfiles, recursos, favoritos y estados. |
| `F3-10` | Definir el esquema lógico de la base de datos. | P0 | `BE` | `F3-09` | Tablas, campos, tipos, claves e índices iniciales documentados. |
| `F3-11` | Crear la matriz de roles y permisos. | P0 | `BE` | `F2-10` | Estudiante, docente y administrador tienen permisos explícitos. |
| `F3-12` | Diseñar la arquitectura técnica. | P0 | `BE` | `F0-09`, `F3-10` | Diagrama de React, Supabase Auth, PostgreSQL, Storage y hosting. |
| `F3-13` | Definir contratos de datos del frontend. | P1 | `BE` | `F3-10`, `F3-12` | Se documentan objetos de recurso, perfil y respuesta de error. |
| `F3-14` | Identificar riesgos de privacidad y seguridad. | P0 | `BE` | `F3-11`, `F3-12` | Se define qué datos no se almacenan y cómo se protegerán los archivos. |
| `F3-15` | Diseñar estados de carga, vacío, error y éxito. | P0 | `TL` | `F3-07` | Cada flujo importante tiene respuesta visible para el usuario. |
| `F3-16` | Revisar diseño contra la matriz de requisitos. | P0 | `QA` | `F2-14`, `F3-15` | No hay requisito Must sin una representación en el diseño. |
| `F3-17` | Aprobar la línea base de diseño y arquitectura. | P0 | `TL` | `F3-08`, `F3-16` | Se registra la versión aprobada y las decisiones pendientes del equipo. |

**Salida de la fase:** prototipo, diagramas, modelo de datos, matriz de permisos y arquitectura.

### Fase 4 — Preparación técnica

**Objetivo:** preparar el proyecto para que los cuatro integrantes puedan desarrollar de forma consistente.

| ID | Tarea | Prioridad | Responsable | Dependencias | Criterio de aceptación / salida |
|---|---|---:|---|---|---|
| `F4-01` | Migrar la interfaz actual a React + TypeScript + Vite. | P0 | `TL` | `F3-17` | La aplicación arranca con el diseño base sin errores. |
| `F4-02` | Definir la estructura de carpetas y componentes. | P0 | `TL` | `F4-01` | La estructura se documenta y se entiende por todo el equipo. |
| `F4-03` | Configurar CSS global, variables y estilos reutilizables. | P0 | `TL` | `F4-01` | Colores, tipografía y componentes principales están centralizados. |
| `F4-04` | Crear el proyecto de Supabase. | P0 | `BE` | `F3-17` | El proyecto existe y las credenciales se manejan por variables de entorno. |
| `F4-05` | Configurar migraciones iniciales de PostgreSQL. | P0 | `BE` | `F3-10`, `F4-04` | Las tablas base se pueden crear de forma reproducible. |
| `F4-06` | Configurar autenticación de desarrollo. | P0 | `BE` | `F4-04` | Existe un método de inicio de sesión para pruebas. |
| `F4-07` | Crear datos de prueba o seed del catálogo. | P0 | `BE` | `F4-05` | El catálogo muestra recursos realistas sin depender de datos personales. |
| `F4-08` | Definir convenciones de commits, ramas y revisiones. | P0 | `QA` | `F0-07` | La guía incluye nombre de rama, commit y PR. |
| `F4-09` | Configurar ESLint y Prettier. | P1 | `QA` | `F4-01` | El proyecto tiene comandos de revisión y formato. |
| `F4-10` | Configurar integración continua básica. | P1 | `QA` | `F4-09` | Cada pull request ejecuta compilación y validaciones básicas. |
| `F4-11` | Configurar variables de entorno y archivo de ejemplo. | P0 | `BE` | `F4-04` | Existe `.env.example` sin secretos reales. |
| `F4-12` | Preparar una vista previa de desarrollo. | P1 | `UXFE` | `F4-01` | El equipo puede abrir la aplicación desde una URL local o de preview. |
| `F4-13` | Documentar instalación y ejecución local. | P0 | `QA` | `F4-01`, `F4-04` | Un integrante nuevo puede levantar el proyecto siguiendo el README. |
| `F4-14` | Realizar revisión técnica de preparación. | P0 | `QA` | `F4-05`, `F4-13` | No quedan bloqueadores para iniciar el Incremento 1. |

**Salida de la fase:** aplicación React base, Supabase configurado, datos de prueba y guía de desarrollo.

### Fase 5 — Incremento 1: catálogo y exploración

**Objetivo:** permitir que una persona consulte y encuentre recursos educativos.

| ID | Tarea | Prioridad | Responsable | Dependencias | Criterio de aceptación / salida |
|---|---|---:|---|---|---|
| `I1-01` | Crear el layout general de TESI Hub. | P0 | `UXFE` | `F4-01` | Navegación, encabezado y contenido se muestran en escritorio y móvil. |
| `I1-02` | Implementar la pantalla de inicio. | P0 | `UXFE` | `I1-01` | Se muestran resumen, acceso al catálogo y acción principal. |
| `I1-03` | Implementar el componente de tarjeta de recurso. | P0 | `UXFE` | `F4-07` | La tarjeta muestra tipo, título, materia, autor y métricas. |
| `I1-04` | Conectar el catálogo con los datos de prueba. | P0 | `BE` | `F4-07`, `I1-03` | Los recursos se obtienen desde la fuente definida, sin datos duplicados en cada pantalla. |
| `I1-05` | Implementar búsqueda por título, materia y autor. | P0 | `UXFE` | `I1-04` | La búsqueda actualiza los resultados y permite limpiar el texto. |
| `I1-06` | Implementar filtros por tipo de recurso. | P0 | `UXFE` | `I1-04` | Se pueden filtrar documentos, presentaciones e investigaciones. |
| `I1-07` | Implementar ordenamiento por fecha, popularidad y título. | P1 | `UXFE` | `I1-04` | La selección cambia el orden visible de las tarjetas. |
| `I1-08` | Implementar la vista de detalle. | P0 | `UXFE` | `I1-03` | El detalle muestra descripción, autor, materia, formato y métricas. |
| `I1-09` | Implementar estados de carga, vacío y error del catálogo. | P0 | `UXFE` | `I1-04` | El usuario recibe una respuesta clara en cada estado. |
| `I1-10` | Adaptar catálogo a móvil y tableta. | P0 | `UXFE` | `I1-05`, `I1-08` | No hay desplazamiento horizontal ni contenido cortado. |
| `I1-11` | Revisar navegación con teclado y etiquetas accesibles. | P0 | `QA` | `I1-01`, `I1-08` | Elementos interactivos tienen foco, nombre y orden razonable. |
| `I1-12` | Probar el incremento con datos representativos. | P0 | `QA` | `I1-09`, `I1-10` | Se registran resultados y defectos del catálogo. |
| `I1-13` | Corregir defectos del incremento 1. | P0 | `UXFE` | `I1-12` | Los defectos críticos quedan resueltos o documentados. |
| `I1-14` | Hacer demostración del incremento 1. | P0 | `QA` | `I1-13` | El flujo explorar → buscar → filtrar → detalle funciona frente al equipo. |
| `I1-15` | Aprobar el incremento 1. | P0 | `NEG` | `I1-14` | Se registra la aceptación contra sus criterios. |

**Resultado del incremento:** una persona puede explorar, buscar, filtrar y consultar recursos educativos.

### Fase 6 — Incremento 2: usuarios y participación

**Objetivo:** permitir que las personas tengan una cuenta y participen en la biblioteca.

| ID | Tarea | Prioridad | Responsable | Dependencias | Criterio de aceptación / salida |
|---|---|---:|---|---|---|
| `I2-01` | Crear las pantallas de registro e inicio de sesión. | P0 | `UXFE` | `I1-15`, `F4-06` | Hay formularios, validaciones y mensajes de error. |
| `I2-02` | Implementar registro e inicio de sesión con Supabase Auth. | P0 | `BE` | `I2-01` | Un usuario de prueba puede entrar y salir correctamente. |
| `I2-03` | Crear la tabla y pantalla de perfiles. | P0 | `BE` | `I2-02`, `F4-05` | El perfil guarda nombre, rol y datos mínimos. |
| `I2-04` | Implementar protección de rutas. | P0 | `BE` | `I2-02` | Las vistas privadas no son accesibles sin sesión. |
| `I2-05` | Implementar roles de estudiante, docente y administrador. | P0 | `BE` | `F3-11`, `I2-03` | Cada rol se identifica y se aplica en la interfaz. |
| `I2-06` | Crear políticas RLS iniciales para perfiles y recursos. | P0 | `BE` | `I2-05` | Un usuario solo puede modificar lo permitido por su rol. |
| `I2-07` | Crear la tabla de favoritos. | P0 | `BE` | `F3-10`, `I2-02` | Un favorito relaciona usuario y recurso sin duplicarse. |
| `I2-08` | Implementar guardar y quitar favoritos. | P0 | `UXFE` | `I2-07` | El estado se refleja al instante y persiste al volver a entrar. |
| `I2-09` | Crear la vista “Mis recursos”. | P1 | `UXFE` | `I2-03`, `I2-04` | El usuario ve sus aportaciones separadas del catálogo general. |
| `I2-10` | Crear el formulario de publicación y metadatos. | P0 | `UXFE` | `F2-08`, `F3-03` | Título, descripción, materia y tipo son capturables. |
| `I2-11` | Validar metadatos obligatorios. | P0 | `BE` | `I2-10` | No se guarda un recurso incompleto. |
| `I2-12` | Guardar los metadatos de una aportación. | P0 | `BE` | `I2-10`, `I2-11` | El recurso queda asociado al usuario y en estado pendiente. |
| `I2-13` | Implementar mensajes de éxito, error y cancelación. | P0 | `UXFE` | `I2-10` | El usuario sabe qué ocurrió después de cada acción. |
| `I2-14` | Probar permisos y participación con cuentas de prueba. | P0 | `QA` | `I2-06`, `I2-08`, `I2-12` | Se validan al menos un estudiante, un docente y un administrador. |
| `I2-15` | Corregir defectos del incremento 2. | P0 | `BE` | `I2-14` | No quedan defectos críticos abiertos. |
| `I2-16` | Documentar el flujo de usuarios y permisos. | P0 | `QA` | `I2-14` | Manual y matriz de permisos coinciden con el sistema. |
| `I2-17` | Aprobar el incremento 2. | P0 | `NEG` | `I2-15`, `I2-16` | Se registra la aceptación del incremento. |

**Resultado del incremento:** un usuario puede iniciar sesión, guardar favoritos y registrar una aportación.

### Fase 7 — Incremento 3: archivos y moderación

**Objetivo:** permitir el flujo completo de publicación y control de documentos.

| ID | Tarea | Prioridad | Responsable | Dependencias | Criterio de aceptación / salida |
|---|---|---:|---|---|---|
| `I3-01` | Crear el bucket de almacenamiento para recursos. | P0 | `BE` | `I2-17` | El almacenamiento existe con configuración documentada. |
| `I3-02` | Implementar carga de archivos desde el formulario. | P0 | `BE` | `I3-01`, `I2-12` | El archivo se guarda y se asocia al recurso correcto. |
| `I3-03` | Validar extensiones permitidas. | P0 | `BE` | `I3-02` | Solo se aceptan formatos definidos por el alcance. |
| `I3-04` | Validar tamaño máximo de archivo. | P0 | `BE` | `I3-02` | El sistema rechaza archivos que superan el límite documentado. |
| `I3-05` | Configurar acceso seguro al almacenamiento. | P0 | `BE` | `F3-14`, `I3-01` | El archivo no queda expuesto fuera de las políticas definidas. |
| `I3-06` | Implementar descarga o apertura controlada. | P0 | `UXFE` | `I3-05` | Un usuario autorizado puede abrir el recurso desde su detalle. |
| `I3-07` | Implementar estados pendiente, aprobado y rechazado. | P0 | `BE` | `F2-10`, `I2-12` | El estado se almacena y modifica mediante permisos. |
| `I3-08` | Crear la bandeja de revisión para docente o administrador. | P0 | `UXFE` | `I3-07`, `I2-05` | Se muestran recursos pendientes con sus metadatos. |
| `I3-09` | Implementar aprobar y rechazar publicaciones. | P0 | `BE` | `I3-08` | El cambio de estado queda registrado y afecta al catálogo. |
| `I3-10` | Mostrar el motivo de rechazo al autor. | P1 | `UXFE` | `I3-09` | El autor puede consultar por qué su recurso no fue publicado. |
| `I3-11` | Implementar reportes de contenido. | P1 | `BE` | `I3-08` | Un usuario puede reportar un recurso y el moderador puede verlo. |
| `I3-12` | Registrar actividad básica de publicaciones y revisiones. | P1 | `BE` | `I3-09` | La actividad muestra autor, acción y fecha. |
| `I3-13` | Definir si comentarios serán parte del MVP. | P2 | `NEG` | `I2-17` | El equipo toma una decisión argumentada de incluir o posponer. |
| `I3-14` | Implementar comentarios, si fueron aprobados. | P2 | `BE` | `I3-13` | Comentarios con validación y moderación básica. |
| `I3-15` | Probar publicación completa con archivos de prueba. | P0 | `QA` | `I3-02`, `I3-06`, `I3-09` | Se prueba publicar → revisar → aprobar → abrir. |
| `I3-16` | Probar errores de formato, tamaño y permisos. | P0 | `QA` | `I3-03`, `I3-04`, `I3-05` | Cada error tiene mensaje y no deja datos inconsistentes. |
| `I3-17` | Corregir defectos del incremento 3. | P0 | `BE` | `I3-15`, `I3-16` | Los defectos críticos quedan corregidos. |
| `I3-18` | Aprobar el MVP funcional. | P0 | `NEG` | `I3-17` | El flujo mínimo completo se puede demostrar. |

**Resultado del incremento:** un usuario puede publicar un archivo y un moderador puede aprobarlo antes de mostrarlo.

### Fase 8 — Pruebas y calidad

**Objetivo:** demostrar que TESI Hub cumple los requisitos y funciona con calidad suficiente.

| ID | Tarea | Prioridad | Responsable | Dependencias | Criterio de aceptación / salida |
|---|---|---:|---|---|---|
| `F8-01` | Elaborar el plan de pruebas. | P0 | `QA` | `F2-17`, `I3-18` | Incluye alcance, tipos, ambiente, datos, responsables y criterios de salida. |
| `F8-02` | Preparar usuarios y datos de prueba. | P0 | `QA` | `I2-05`, `I3-01` | Existen cuentas y recursos suficientes para probar cada rol. |
| `F8-03` | Diseñar casos de prueba funcionales. | P0 | `QA` | `F8-01` | Cada requisito Must tiene al menos un caso. |
| `F8-04` | Diseñar pruebas unitarias de lógica. | P1 | `QA` | `F4-01` | Se cubren filtros, validaciones y transformaciones importantes. |
| `F8-05` | Implementar pruebas unitarias. | P1 | `UXFE` | `F8-04` | Las pruebas se ejecutan desde un comando del proyecto. |
| `F8-06` | Probar autenticación y sesiones. | P0 | `QA` | `I2-02` | Registro, entrada, salida y ruta protegida funcionan. |
| `F8-07` | Probar catálogo, búsqueda y filtros. | P0 | `QA` | `I1-15` | Resultados correctos con coincidencias, sin coincidencias y filtros combinados. |
| `F8-08` | Probar favoritos y perfiles. | P0 | `QA` | `I2-17` | Los datos pertenecen al usuario correcto y persisten. |
| `F8-09` | Probar carga, almacenamiento y descarga. | P0 | `QA` | `I3-18` | Archivo permitido funciona y archivo inválido se rechaza. |
| `F8-10` | Probar roles, RLS y permisos. | P0 | `QA` | `I2-06`, `I3-05` | No se puede leer o modificar una operación no autorizada. |
| `F8-11` | Ejecutar pruebas de flujo completo con Playwright. | P1 | `QA` | `F8-03` | Se automatiza al menos explorar, iniciar sesión y publicar. |
| `F8-12` | Revisar responsive en escritorio, tableta y móvil. | P0 | `UXFE` | `I1-10`, `I3-18` | No hay desbordamientos ni controles inutilizables. |
| `F8-13` | Revisar accesibilidad básica. | P0 | `QA` | `I1-11`, `I3-18` | Etiquetas, foco, contraste y mensajes principales son correctos. |
| `F8-14` | Diseñar protocolo de prueba de usabilidad. | P0 | `QA` | `F1-10`, `F3-08` | Hay tareas, preguntas, consentimiento y forma de registrar hallazgos. |
| `F8-15` | Realizar prueba de usabilidad con estudiantes o docentes. | P0 | `QA` | `F8-14` | Se registran tiempo, errores, comentarios y oportunidades. |
| `F8-16` | Crear el registro de defectos. | P0 | `QA` | `F8-06` | Cada defecto tiene severidad, evidencia, responsable y estado. |
| `F8-17` | Corregir defectos críticos y altos. | P0 | `UXFE` | `F8-16` | No quedan defectos críticos abiertos para la entrega. |
| `F8-18` | Ejecutar pruebas de regresión. | P0 | `QA` | `F8-17` | Las correcciones no rompen funciones previamente aprobadas. |
| `F8-19` | Revisar rendimiento básico. | P1 | `BE` | `F8-18` | Se documenta carga inicial y respuesta de operaciones principales. |
| `F8-20` | Elaborar el informe de calidad y pruebas. | P0 | `QA` | `F8-18`, `F8-19` | Incluye casos, resultados, defectos, evidencias y conclusión. |

**Salida de la fase:** plan de pruebas, evidencias, defectos, pruebas de usabilidad e informe de calidad.

### Fase 9 — Cierre y presentación

**Objetivo:** integrar la documentación empresarial, técnica y académica para entregar el proyecto.

| ID | Tarea | Prioridad | Responsable | Dependencias | Criterio de aceptación / salida |
|---|---|---:|---|---|---|
| `F9-01` | Actualizar la matriz de trazabilidad final. | P0 | `QA` | `F8-20` | Cada requisito tiene implementación y resultado de prueba. |
| `F9-02` | Revisar el alcance real contra el alcance planeado. | P0 | `NEG` | `I3-18` | Se reporta qué se cumplió, qué se pospuso y por qué. |
| `F9-03` | Actualizar el análisis económico con supuestos finales. | P0 | `NEG` | `F1-15`, `F8-20` | Los costos y supuestos están diferenciados de datos reales. |
| `F9-04` | Actualizar riesgos y respuestas. | P0 | `NEG` | `F8-16` | Cada riesgo tiene probabilidad, impacto, respuesta y estado. |
| `F9-05` | Definir indicadores del proyecto y del producto. | P1 | `NEG` | `F1-10`, `F8-20` | Hay indicadores de uso, calidad, adopción y cumplimiento. |
| `F9-06` | Elaborar el manual de usuario. | P0 | `QA` | `I3-18` | Explica registro, búsqueda, publicación, favoritos y moderación. |
| `F9-07` | Elaborar el manual técnico. | P0 | `QA` | `F4-14`, `F8-20` | Explica instalación, estructura, variables, base de datos y despliegue. |
| `F9-08` | Documentar el procedimiento de despliegue. | P1 | `BE` | `F4-12`, `I3-18` | Otra persona puede publicar una versión siguiendo los pasos. |
| `F9-09` | Realizar un piloto controlado del MVP. | P0 | `QA` | `F8-20` | Participantes completan tareas y se registran resultados. |
| `F9-10` | Analizar retroalimentación del piloto. | P0 | `NEG` | `F9-09` | Hallazgos clasificados por prioridad y acción recomendada. |
| `F9-11` | Aplicar ajustes finales aprobados. | P0 | `UXFE` | `F9-10` | Se corrigen los ajustes de alta prioridad y se prueba regresión. |
| `F9-12` | Preparar la presentación de 10 a 12 diapositivas. | P0 | `QA` | `F9-01`, `F9-03`, `F9-10` | Presenta problema, mercado, propuesta, metodología, MVP y resultados. |
| `F9-13` | Preparar el guion de demostración. | P0 | `UXFE` | `F9-11` | El flujo de demo dura pocos minutos y tiene datos de respaldo. |
| `F9-14` | Empaquetar entrega final. | P0 | `QA` | `F9-06`, `F9-07`, `F9-12`, `F9-13` | Repositorio, documentos, evidencias y presentación tienen versiones finales. |
| `F9-15` | Realizar retrospectiva del equipo. | P0 | `NEG` | `F9-14` | Se registran logros, problemas y mejoras para el siguiente proyecto. |

**Salida de la fase:** paquete final, manuales, presentación, demo, resultados y retrospectiva.

## 7. Priorización del MVP

### Obligatorio — P0

- Estudio de mercado y viabilidad.
- Requisitos funcionales y no funcionales.
- Prototipo y arquitectura.
- Catálogo, búsqueda, filtros y detalle.
- Registro e inicio de sesión.
- Roles básicos.
- Publicación de metadatos y archivo.
- Moderación básica.
- Pruebas funcionales, responsive y de permisos.
- Documentación y presentación.

### Deseable — P1

- Ordenamiento avanzado.
- Colecciones personales.
- Reportes de contenido.
- Actividad reciente.
- Integración continua.
- Pruebas automatizadas más amplias.
- Indicadores de uso.

### Futuro — P2

- Comentarios.
- Calificaciones.
- Recomendaciones con inteligencia artificial.
- Aplicación móvil.
- Notificaciones.
- Integración con Google Drive o Moodle.

## 8. Cronograma sugerido de diez semanas

| Semana | Trabajo principal | Fases / tareas clave |
|---:|---|---|
| 1 | Inicio, organización y comienzo del estudio de mercado | Fase 0; `F1-01` a `F1-05` |
| 2 | Encuestas, entrevistas y viabilidad | `F1-06` a `F1-17` |
| 3 | Requisitos y backlog | Fase 2 completa |
| 4 | Prototipo, arquitectura y preparación técnica | Fase 3; `F4-01` a `F4-07` |
| 5 | Base técnica y catálogo inicial | `F4-08` a `I1-05` |
| 6 | Filtros, detalle y aprobación del Incremento 1 | `I1-06` a `I1-15` |
| 7 | Usuarios, autenticación y favoritos | `I2-01` a `I2-08` |
| 8 | Publicación, Storage y moderación | `I2-09` a `I3-18` |
| 9 | Pruebas funcionales, seguridad y usabilidad | Fase 8 |
| 10 | Cierre, documentación y presentación | Fase 9 |

## 9. Reuniones y ritmo Scrum

### Durante cada sprint

1. Realizar la planificación del sprint y confirmar las tareas seleccionadas.
2. Confirmar responsable, revisor y criterios de aceptación.
3. Mantener seguimientos breves para revisar avances y bloqueos.
4. Mover tareas a revisión y pruebas tan pronto estén listas.
5. Registrar bloqueos en lugar de ocultarlos.
6. Cerrar el sprint con una demostración, evidencias y retrospectiva.

### Al finalizar cada sprint

- Revisar el incremento construido.
- Compararlo con los requisitos de aceptación.
- Mostrarlo al equipo o a la profesora si corresponde.
- Hacer una retrospectiva corta.
- Repriorizar el backlog sin aumentar el alcance sin justificación.

## 10. Etiquetas sugeridas para Jira, Linear o GitHub

```text
fase-0-inicio
fase-1-mercado
fase-2-requisitos
fase-3-diseno
fase-4-preparacion
incremento-1-catalogo
incremento-2-usuarios
incremento-3-archivos
fase-8-pruebas
fase-9-cierre

area-negocio
area-requisitos
area-ux
area-frontend
area-backend
area-base-datos
area-qa
area-documentacion

P0
P1
P2
```

## 11. Primeras tareas al iniciar el siguiente chat

1. Completar `F0-05`: nombres y responsabilidades reales de los cuatro integrantes.
2. Completar `F0-08`: conectar el backlog con Jira, Linear o GitHub Projects.
3. Ejecutar `F1-04`: preparar la encuesta para estudiantes.
4. Ejecutar `F1-07`: preparar la entrevista para docentes.
5. Ejecutar `F2-07`: convertir los hallazgos iniciales en historias de usuario.

Este archivo es el backlog de trabajo. Los resultados reales de encuestas, entrevistas, costos, pruebas y decisiones deben agregarse como evidencias en cada tarea, no inventarse por anticipado.
