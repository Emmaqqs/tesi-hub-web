# TESI Hub

A veces recuerdas la materia o quién compartió unos apuntes, pero se te olvidó el nombre del archivo. TESI Hub reúne guías, presentaciones y ejercicios en una biblioteca que puedes buscar por título, materia, autor o descripción.

## Pruébalo con el catálogo incluido

Abre la [biblioteca](index.html) y busca **pruebas de software**. Guarda la guía en favoritos y luego busca **Ingeniería de software** para ver qué otros materiales hay de esa materia. Puedes filtrar por tipo y ordenar por título o por popularidad.

Después agrega una ficha propia y recarga la página. Aparecerá en *Mis recursos* y los favoritos seguirán ahí.

## Qué ocurre al guardar

La aplicación usa HTML, CSS y JavaScript sin una etapa de compilación. En [app.js](app.js), `getFilteredResources` combina la búsqueda con el tipo de material y la vista actual. El catálogo de ejemplo se mezcla con las aportaciones guardadas en el navegador.

El formulario conserva los datos de la ficha y el tipo de archivo. El contenido del documento queda fuera del almacenamiento. Los favoritos se guardan como identificadores en una lista aparte. Cada navegador mantiene su propia biblioteca.

## Uso local

Desde la carpeta del proyecto ejecuta el siguiente comando con Python 3 y abre [la página local](http://127.0.0.1:8080/).

```sh
python -m http.server 8080 --bind 127.0.0.1
```

<details>
<summary>English overview</summary>

A browser-based academic library built with plain JavaScript. Search the included resources by subject, author, title or description. Favorites and new catalog records stay in local storage. File contents are not uploaded or stored.

</details>
