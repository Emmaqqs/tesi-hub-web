# Gestión de ramas y pull requests de TESI Hub

**Versión:** 1.0  
**Repositorio:** https://github.com/Emmaqqs/tesi-hub-web  
**Objetivo:** mantener un historial ordenado y reducir conflictos durante el desarrollo.

## 1. Modelo de ramas

Se utilizarán dos ramas permanentes:

| Rama | Propósito | Quién puede recibir cambios |
|---|---|---|
| `master` | Versión estable, revisada y lista para demostración o entrega. | Solo mediante PR aprobado desde `dev` o mediante un hotfix justificado. |
| `dev` | Rama de integración del trabajo del equipo. Aquí se integran las funcionalidades y documentos antes de liberarlos. | Mediante PR desde ramas de trabajo. |

El flujo principal es:

```text
master  ←──── PR de release ────  dev  ←──── PRs ────  ramas de trabajo
  ↑                                 ↑
  └──────── PR de hotfix ───────────┘
```

La regla más importante es: **las ramas de desarrollo salen de `dev` y sus pull requests apuntan a `dev`**. `master` no se utiliza como base para trabajo normal.

## 2. Ramas de trabajo por paquete

No se creará una rama por cada tarea. Las tareas relacionadas se agrupan por paquete para reducir PRs y conflictos.

| Rama | Paquetes | Líder | Base | Destino del PR |
|---|---|---|---|---|
| `docs/vision-requisitos` | WP-01 y WP-02 | Persona 3 | `dev` | `dev` |
| `design/ux-arquitectura` | WP-03 | Persona 1 | `dev` | `dev` |
| `feat/plataforma-base` | WP-04 | Persona 1 | `dev` | `dev` |
| `feat/catalogo-exploracion` | WP-05 | Persona 1 | `dev` | `dev` |
| `feat/usuarios-participacion` | WP-06 | Persona 1 | `dev` | `dev` |
| `feat/archivos-moderacion` | WP-07 | Persona 1 | `dev` | `dev` |
| `qa/validacion-mvp` | WP-08 | Persona 4 | `dev` | `dev` |
| `docs/cierre-entrega` | WP-09 | Persona 4 | `dev` | `dev` |

Si aparece una corrección aislada, se puede crear una rama temporal:

```text
fix/F8-17-error-permisos
```

Las ramas `release/*` no son necesarias para el flujo normal. La liberación se realiza mediante un PR directo de `dev` hacia `master`. Las ramas `hotfix/*` son la única excepción habitual: nacen de `master`, corrigen un problema urgente y después deben sincronizarse también con `dev`.

## 3. Relación con Jira y los sprints

Cada rama debe mencionar el paquete y las tareas que resuelve. El sprint se administra en Jira; la rama y el PR se utilizan para demostrar el trabajo técnico o documental.

| Situación | Acción en Jira | Acción en GitHub |
|---|---|---|
| Tarea pendiente | Mantenerla en `Por hacer`. | No comenzar una rama si no están claros alcance y dependencia. |
| Tarea en desarrollo | Moverla a `En curso` y agregar la rama. | Crear rama desde `dev` y trabajar en ella. |
| PR abierto | Mover a `En revisión`. | Abrir PR hacia `dev` y enlazar tareas. |
| PR en validación | Mover a `Pruebas`. | Ejecutar pruebas y agregar resultados al PR. |
| PR fusionado y criterio cumplido | Mover a `Hecho`. | Fusionar a `dev`, eliminar rama y conservar evidencia. |
| Incremento aprobado | Cerrar sprint o marcar el incremento validado. | Crear PR de `dev` hacia `master`. |

Un PR puede resolver varias tareas del mismo paquete. El título, la descripción y los commits deben mencionar los IDs, por ejemplo `[I1-04, I1-05, I1-06]`.

## 4. Crear una rama correctamente

Antes de trabajar, cada persona debe actualizar `dev`:

```bash
git switch dev
git pull origin dev
git switch -c feat/nombre-del-paquete
```

Ejemplo:

```bash
git switch dev
git pull origin dev
git switch -c feat/catalogo-exploracion
```

No se debe crear la rama desde `master`, otra rama de trabajo o una copia vieja del proyecto.

## 5. Commits

Los commits deben ser pequeños, descriptivos y relacionados con las tareas del paquete.

Formato recomendado:

```text
tipo(area): descripción breve [ID-TAREA]
```

Tipos permitidos:

| Tipo | Uso |
|---|---|
| `feat` | Funcionalidad nueva. |
| `fix` | Corrección de defecto. |
| `docs` | Documentación, requisitos, diagramas o evidencias. |
| `test` | Casos o implementación de pruebas. |
| `refactor` | Cambio interno sin modificar el comportamiento esperado. |
| `chore` | Configuración, herramientas o mantenimiento. |

Ejemplos:

```text
docs(requisitos): agregar historias del catálogo [F2-07, F2-08]
feat(catalogo): conectar recursos con Supabase [I1-04]
fix(auth): corregir redirección de ruta protegida [I2-04]
test(permisos): validar acceso por rol [F8-10]
```

No se deben hacer commits genéricos como `cambios`, `avance`, `final` o `cosas nuevas`.

## 6. Abrir y revisar un pull request

Cuando el paquete esté listo para revisión:

```bash
git status
git add .
git commit -m "feat(area): descripción [ID-TAREA]"
git push -u origin nombre-de-la-rama
```

El PR debe cumplir lo siguiente:

1. Tener como destino la rama `dev`.
2. Tener un título con el paquete, por ejemplo `[WP-05] Catálogo y exploración`.
3. Enlazar todas las tareas de Jira que resuelve.
4. Explicar qué se hizo y qué quedó fuera.
5. Incluir dependencias, capturas, preview o documentos resultantes.
6. Indicar pruebas ejecutadas y sus resultados.
7. Informar defectos conocidos o pendientes.
8. Solicitar los revisores correspondientes.
9. Esperar que pasen las validaciones automáticas.
10. Fusionarse solo después de las aprobaciones.

## 7. Revisores por tipo de cambio

| Cambio | Revisor obligatorio | Revisor adicional recomendado |
|---|---|---|
| Backend, base de datos, Auth, RLS, Storage, arquitectura o flujos | Persona 1 | Persona 4 para evidencias o pruebas |
| Frontend sencillo y responsive | Persona 1 o líder del paquete | Persona 2 |
| Negocio, mercado, requisitos o costos | Persona 3 | Persona 4 |
| QA, evidencias, manuales o pruebas | Persona 4 | Persona 1 si incluye código o automatización |
| PR de `dev` hacia `master` | Persona 1 y Persona 4 | Persona 3 para confirmar alcance académico |

La revisión no significa que el autor no pueda revisar su propio trabajo; significa que otra persona debe verificarlo antes de fusionarlo.

## 8. Qué hacer cuando hay conflictos

Los conflictos suelen aparecer cuando varias ramas modifican los mismos archivos. Para reducirlos:

- La rama del paquete se actualiza desde `dev` antes de abrir el PR.
- Persona 1 coordina cambios en arquitectura, servicios, contratos, permisos y archivos compartidos.
- Persona 2 evita modificar lógica de backend o archivos que Persona 1 esté integrando.
- Los cambios de negocio se documentan primero y después se implementan.
- No se resuelve un conflicto aceptando todos los cambios sin revisar el comportamiento.

Procedimiento recomendado si `dev` avanzó mientras la rama estaba abierta:

```bash
git switch dev
git pull origin dev
git switch nombre-de-la-rama
git merge dev
```

Después se resuelven los archivos marcados, se revisa la aplicación y se ejecuta:

```bash
git add archivos-corregidos
git commit -m "chore: resolver conflictos con dev"
git push
```

Si el conflicto afecta un flujo, permiso, esquema de datos o contrato, Persona 1 debe decidir la solución antes de fusionar.

## 9. Cómo se fusionan los PRs

Para mantener un historial sencillo se utilizará **Squash and merge** hacia `dev`, salvo que el equipo decida conservar commits separados para una razón académica. Al fusionar:

1. Se comprueba que las aprobaciones estén completas.
2. Se revisan las pruebas y evidencias.
3. Se utiliza `Squash and merge`.
4. Se elimina la rama remota después de fusionar.
5. Se actualizan las tareas de Jira.
6. Se registra en el PR qué tareas quedaron resueltas.

No se debe hacer push directo a `dev` ni `master`. Tampoco se debe forzar el historial con `git push --force` en ramas compartidas.

## 10. Liberar un incremento hacia master

Al terminar un sprint o incremento:

1. Todas las tareas del incremento tienen evidencia y estado correcto en Jira.
2. Los defectos críticos están corregidos o existe una decisión documentada.
3. `dev` compila y pasa las validaciones.
4. Persona 4 confirma las pruebas y Persona 1 confirma la integración técnica.
5. Se abre un PR de `dev` hacia `master` con un título como `[Release] Sprint 3 — Plataforma y catálogo`.
6. Se revisan cambios, documentación, demo y criterios de aceptación.
7. Se fusiona el PR a `master`.
8. Se crea una etiqueta de versión.
9. Se sincroniza `dev` con `master` si hubo ajustes durante la liberación.

Etiquetas sugeridas:

```text
v0.1.0-sprint-1
v0.2.0-sprint-2
v0.3.0-sprint-3
v0.4.0-sprint-4
v1.0.0-final
```

Después de fusionar el release:

```bash
git switch master
git pull origin master
git tag -a v0.3.0-sprint-3 -m "Release Sprint 3"
git push origin v0.3.0-sprint-3
git switch dev
git pull origin dev
git merge master
git push origin dev
```

## 11. Hotfixes

Solo se utiliza un hotfix cuando existe un problema urgente en `master` que no puede esperar al siguiente incremento:

```bash
git switch master
git pull origin master
git switch -c hotfix/descripcion-corta
```

El hotfix se somete a PR hacia `master`, se prueba y se etiqueta. Después se integra también en `dev` para que el problema no reaparezca en el siguiente release.

## 12. Protección recomendada en GitHub

Configurar reglas de protección para `master` y `dev`:

- Requerir pull request para cualquier cambio.
- Requerir al menos una aprobación; para `master`, dos aprobaciones cuando sea posible.
- Requerir que pasen las validaciones automáticas.
- Bloquear push directo.
- Bloquear force push.
- No permitir eliminar las ramas permanentes.
- Activar la eliminación automática de ramas de trabajo después del merge.
- Revisar que no se incluyan archivos `.env`, tokens o contraseñas.

## 13. Transición desde la rama main actual

El repositorio actualmente puede tener `main` como rama histórica. Si el equipo decide utilizar exactamente `master` y `dev`, se debe hacer una migración controlada:

1. Confirmar que el contenido actual de `main` está correcto.
2. Crear `master` apuntando al mismo commit estable.
3. Crear `dev` a partir de `master`.
4. Configurar `master` como rama predeterminada en GitHub.
5. Actualizar los enlaces, README y documentación.
6. Mantener `main` temporalmente como referencia hasta confirmar que nadie la usa.
7. Eliminar o archivar `main` únicamente después de la confirmación del equipo.

No se debe borrar `main` de forma inmediata porque el repositorio y documentos existentes pueden tener enlaces hacia ella.

## 14. Regla resumida para el equipo

```text
1. Actualizar dev.
2. Crear rama desde dev.
3. Trabajar por paquete y mencionar IDs de Jira.
4. Abrir PR hacia dev.
5. Revisar, probar y corregir.
6. Fusionar con Squash and merge.
7. Cerrar tareas y eliminar rama.
8. Cuando el incremento esté validado, hacer PR dev → master.
```
