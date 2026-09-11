# Sprints de TESI Hub

**Versión:** 1.1  
**Proyecto:** TESI Hub, banco de conocimiento escolar  
**Metodología:** Scrum incremental  
**Duración propuesta:** 10 semanas, cinco sprints de dos semanas  
**Total planificado:** 162 tareas

## 1. Decisión de trabajo

El backlog de TESI Hub se trabajará con Scrum en cinco sprints de dos semanas. Las fases siguen representando el orden académico del proyecto, mientras que los sprints indican cuándo se ejecutará cada tarea.

Para compartir el procedimiento completo con el equipo, consultar también [GUIA_EJECUCION_TESI_HUB.md](GUIA_EJECUCION_TESI_HUB.md).

La asignación se hace a las tareas, no a los épicos. Los épicos funcionan como contenedores de fase y sirven para agrupar y consultar el avance; las tareas hijas son las que deben tener responsable, estado y sprint.

Persona 1 es la responsable de definir los flujos funcionales que afectan el desarrollo: navegación, exploración, publicación, moderación, permisos, estados de interfaz y contratos entre pantallas y datos. Las Personas 2, 3 y 4 pueden implementar piezas sencillas, aportar necesidades o validar resultados, pero no sustituyen a Persona 1 en esas decisiones.

No se deben colocar las 162 tareas en un solo sprint. Cada sprint tendrá un objetivo demostrable y una salida que debe revisarse antes de continuar.

## 2. Nombres de los sprints para Jira

Crear en Jira estos cinco sprints con estos nombres exactos:

| Sprint | Duración | Objetivo general |
|---|---:|---|
| `TESI Hub — Sprint 1 — Descubrimiento y viabilidad` | 2 semanas | Confirmar el problema, el mercado, la propuesta y la viabilidad. |
| `TESI Hub — Sprint 2 — Requisitos y diseño` | 2 semanas | Convertir las necesidades en requisitos, prototipo y arquitectura aprobada. |
| `TESI Hub — Sprint 3 — Plataforma y catálogo` | 2 semanas | Preparar la plataforma y entregar el catálogo explorable. |
| `TESI Hub — Sprint 4 — Usuarios y moderación` | 2 semanas | Entregar cuentas, participación, archivos y moderación. |
| `TESI Hub — Sprint 5 — Calidad y entrega` | 2 semanas | Probar, corregir, documentar y preparar la presentación final. |

Las fechas exactas se deben capturar en Jira según la fecha real de inicio del equipo. La duración de cada sprint debe ser de catorce días naturales o dos semanas académicas.

## 3. Asignación completa de tareas

Cada rango es inclusivo. Por ejemplo, `F0-01 a F0-12` significa todas las tareas desde `F0-01` hasta `F0-12`.

| Sprint | Tareas que deben recibir ese sprint | Cantidad | Salida del sprint |
|---|---|---:|---|
| **Sprint 1** | `F0-01` a `F0-12`; `F1-01` a `F1-17` | 29 | Acta, alcance, roles, estudio de mercado, FODA, Canvas, costos y decisión de viabilidad. |
| **Sprint 2** | `F2-01` a `F2-17`; `F3-01` a `F3-17` | 34 | Personas, requisitos, historias, criterios, prototipo, arquitectura, modelo de datos y permisos. |
| **Sprint 3** | `F4-01` a `F4-14`; `I1-01` a `I1-15` | 29 | Aplicación base preparada y flujo explorar → buscar → filtrar → detalle funcionando. |
| **Sprint 4** | `I2-01` a `I2-17`; `I3-01` a `I3-18` | 35 | Registro, perfiles, favoritos, publicación, carga de archivos y moderación. |
| **Sprint 5** | `F8-01` a `F8-20`; `F9-01` a `F9-15` | 35 | Pruebas, defectos corregidos, informe de calidad, manuales, piloto, presentación y entrega. |

**Comprobación:** 29 + 34 + 29 + 35 + 35 = **162 tareas**. Cada tarea del backlog queda asignada a un único sprint.

## 4. Detalle operativo por sprint

### Sprint 1 — Descubrimiento y viabilidad

**Objetivo:** demostrar que el problema de organizar y reutilizar materiales educativos existe y que TESI Hub tiene una oportunidad viable.

**Incluye:**

- Fase 0 completa: `F0-01` a `F0-12`.
- Fase 1 completa: `F1-01` a `F1-17`.

**Liderazgo:** Persona 3. Persona 4 apoya con acta, evidencias y viabilidad; Persona 1 confirma el stack y Persona 2 revisa las pantallas actuales.

**Revisión del sprint:** presentar el problema, usuarios, resultados de investigación, alternativas, FODA, Canvas, costos y decisión de continuar.

**Criterio de salida:** el equipo aprueba el alcance del MVP y no quedan decisiones de negocio críticas pendientes.

### Sprint 2 — Requisitos y diseño

**Objetivo:** convertir los hallazgos en una especificación que pueda implementarse y probarse.

**Incluye:**

- Fase 2 completa: `F2-01` a `F2-17`.
- Fase 3 completa: `F3-01` a `F3-17`.

**Liderazgo:** Persona 3 lidera requisitos de negocio y Persona 1 define los casos de uso, flujos funcionales, prototipo y arquitectura. Persona 2 apoya con piezas visuales sencillas y Persona 4 revisa trazabilidad y evidencias.

**Revisión del sprint:** mostrar personas, historias de usuario, requisitos priorizados, criterios de aceptación, prototipo, modelo de datos y matriz de permisos.

**Criterio de salida:** existe una línea base aprobada de requisitos, UX y arquitectura. No se inicia el desarrollo funcional sin esta aprobación.

### Sprint 3 — Plataforma y catálogo

**Objetivo:** preparar la base técnica y entregar el primer incremento funcional del producto.

**Incluye:**

- Fase 4 completa: `F4-01` a `F4-14`.
- Incremento 1 completo: `I1-01` a `I1-15`.

**Liderazgo:** Persona 1. Persona 2 desarrolla maquetación y componentes sencillos; Persona 4 documenta instalación y prueba el catálogo; Persona 3 valida que el flujo corresponda a los requisitos.

**Revisión del sprint:** demostrar inicio, catálogo, búsqueda, filtros, ordenamiento, detalle, estados de carga/error y adaptación móvil.

**Criterio de salida:** una persona puede explorar y encontrar un recurso educativo, y el incremento está aprobado mediante evidencia.

### Sprint 4 — Usuarios y moderación

**Objetivo:** completar el flujo de participación: entrar, guardar, publicar, almacenar y moderar recursos.

**Incluye:**

- Incremento 2 completo: `I2-01` a `I2-17`.
- Incremento 3 completo: `I3-01` a `I3-18`.

**Liderazgo:** Persona 1 define e integra los flujos de publicación, almacenamiento y moderación. Persona 2 realiza las pantallas sencillas y pruebas manuales; Persona 3 valida las reglas de negocio y Persona 4 ejecuta pruebas con cuentas y archivos de prueba.

**Nota:** `I3-13` e `I3-14` son P2. Se mantienen en el sprint para que estén organizadas, pero solo se implementan si no ponen en riesgo el MVP.

**Revisión del sprint:** demostrar registro, inicio de sesión, perfil, favoritos, publicación, carga, aprobación, rechazo y apertura controlada de recursos.

**Criterio de salida:** el flujo mínimo publicar → revisar → aprobar → consultar funciona y el incremento queda aprobado.

### Sprint 5 — Calidad y entrega

**Objetivo:** demostrar la calidad del sistema y convertir el resultado en una entrega académica completa.

**Incluye:**

- Fase 8 completa: `F8-01` a `F8-20`.
- Fase 9 completa: `F9-01` a `F9-15`.

**Liderazgo:** Persona 4. Persona 1 atiende pruebas técnicas, seguridad, rendimiento y correcciones complejas; Persona 2 ejecuta pruebas manuales simples y aporta capturas; Persona 3 valida alcance, negocio y piloto.

**Revisión del sprint:** presentar casos y resultados de prueba, defectos, regresión, usabilidad, viabilidad actualizada, manuales, piloto, indicadores y presentación.

**Criterio de salida:** no existen defectos críticos abiertos, la documentación coincide con el producto y el equipo puede realizar la demostración final.

## 5. Reglas de asignación en Jira

Al cargar o actualizar las tareas:

1. Crear primero los cinco sprints con los nombres definidos en la sección 2.
2. Asignar cada tarea al sprint indicado en la tabla de la sección 3.
3. Mantener el **Epic** correspondiente a su fase; el Epic no sustituye al Sprint.
4. Conservar la persona responsable ya asignada, excepto en las tareas de diseño y decisiones funcionales que corresponden a Persona 1 según la sección 7.
5. No cambiar automáticamente el estado: las tareas nuevas deben permanecer en `Por hacer`.
6. Por defecto, mantener un solo sprint activo. Si el equipo decide usar sprints paralelos, activar como máximo dos y documentar sus objetivos, responsables y dependencias.
7. Las tareas P1 y P2 pueden estar dentro del sprint, pero el cumplimiento del objetivo se evalúa primero con las tareas P0.
8. Si una tarea no puede terminarse, se mueve al siguiente sprint durante la planificación o se deja como pendiente documentando la causa.

### 6.1 Ruta y trabajo paralelo

El orden se controla mediante las dependencias de cada tarea. Las puertas principales son: viabilidad aprobada (`F1-17`), requisitos aprobados (`F2-17`), diseño y arquitectura aprobados (`F3-17`), plataforma preparada (`F4-14`), catálogo aprobado (`I1-15`), participación aprobada (`I2-17`) y MVP funcional (`I3-18`).

Mientras Persona 3 termina mercado y requisitos, Persona 4 puede preparar actas, trazabilidad y QA, y Persona 1 puede confirmar stack, arquitectura y decisiones técnicas que ya tengan insumos suficientes. Persona 2 puede preparar piezas visuales sencillas únicamente a partir del prototipo o flujo aprobado por Persona 1.

Si ya existe documentación o código previo, no se repite automáticamente: se revisa, se adjunta como evidencia, se actualiza la tarea y se mueve a `Hecho` cuando cumpla el criterio de aceptación.

### 6.2 Uso de dos sprints activos

Jira permite sprints paralelos cuando la función **Parallel Sprints** está habilitada. Puede ser válido separar un sprint de documentación/viabilidad y otro de requisitos/diseño, pero solo si los objetivos son independientes y no se usan para saltarse dependencias.

Para este equipo, la opción preferida es cerrar el Sprint 1 cuando sus evidencias estén listas y después iniciar el Sprint 2. Si ya hay trabajo avanzado y se necesita continuar en paralelo, se pueden activar ambos, con un máximo de dos, sin duplicar tareas y dejando claro qué persona trabaja en cada flujo.

## 7. Asignación de los flujos importantes

Para que Jira refleje la decisión del equipo, el campo **Asignado a** de estas tareas debe quedar en Persona 1 —Jesús Emmanuel Flores Alvarado—:

- Casos de uso principales: `F2-12`.
- Arquitectura de información, exploración, publicación, moderación, wireframes, sistema visual y prototipo: `F3-01` a `F3-07`.
- Modelo entidad-relación, esquema de base de datos, roles, arquitectura técnica, contratos y seguridad: `F3-09` a `F3-14`.
- Estados de carga, vacío, error y éxito, y aprobación de la línea base técnica: `F3-15` y `F3-17`.
- Migración, estructura de carpetas y estilos base que condicionan el desarrollo: `F4-01` a `F4-03`.

Persona 2 puede recibir tareas de construcción visual derivadas de esos diseños. Persona 3 conserva la responsabilidad de negocio y validación; Persona 4 conserva QA y evidencias. La definición y aprobación técnica de los flujos permanece con Persona 1.

## 8. Ceremonias mínimas

Cada sprint debe incluir:

- **Planificación:** seleccionar las tareas del sprint y confirmar responsables.
- **Seguimiento breve:** revisar avances, bloqueos y cambios de responsable.
- **Revisión:** demostrar la salida del sprint y guardar evidencias.
- **Retrospectiva:** registrar qué funcionó, qué falló y qué se ajustará.

No es necesario hacer reuniones largas. Basta con una planificación y una revisión al inicio y final de cada sprint, más seguimientos breves durante las dos semanas.

## 9. Prompt para el agente que cargará los sprints

```text
Lee el archivo docs/SPRINTS_TESI_HUB.md del repositorio https://github.com/Emmaqqs/tesi-hub-web y usa también docs/PLAN_TAREAS_TESI_HUB.md para validar los IDs.

En el proyecto de Jira de TESI Hub:

1. Crea estos cinco sprints, si todavía no existen, con estos nombres exactos:
   - TESI Hub — Sprint 1 — Descubrimiento y viabilidad
   - TESI Hub — Sprint 2 — Requisitos y diseño
   - TESI Hub — Sprint 3 — Plataforma y catálogo
   - TESI Hub — Sprint 4 — Usuarios y moderación
   - TESI Hub — Sprint 5 — Calidad y entrega

2. Asigna las tareas a los sprints así:
   - Sprint 1: F0-01 a F0-12 y F1-01 a F1-17.
   - Sprint 2: F2-01 a F2-17 y F3-01 a F3-17.
   - Sprint 3: F4-01 a F4-14 y I1-01 a I1-15.
   - Sprint 4: I2-01 a I2-17 y I3-01 a I3-18.
   - Sprint 5: F8-01 a F8-20 y F9-01 a F9-15.

3. Busca cada tarea por el ID entre corchetes de su título, por ejemplo [F0-01], y no la dupliques.
4. Conserva el responsable, prioridad, descripción, Epic y estado actuales, salvo estas reasignaciones obligatorias a Jesús Emmanuel Flores Alvarado:
   - F2-12.
   - F3-01 a F3-07.
   - F3-09 a F3-15.
   - F3-17.
   - F4-01 a F4-03.
5. Verifica la cuenta exacta de Jira de Jesús Emmanuel Flores Alvarado antes de reasignar. Si hay más de una coincidencia, solicita confirmación y no inventes una cuenta.
6. No asignes los Epics al sprint; asigna únicamente sus tareas.
7. No inicies el sprint. Solo crea los cinco sprints y asigna las tareas.
8. Verifica que las 162 tareas queden asignadas a un único sprint.

Al terminar, entrega una tabla con sprint, cantidad asignada, primera y última tarea, y cualquier tarea que no hayas podido localizar o actualizar.
```
