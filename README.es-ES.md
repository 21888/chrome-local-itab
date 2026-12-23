# Local iTab

[简体中文](README.md) · [English](README.en.md) · [Español](README.es-ES.md)

Una página de nueva pestaña para Chrome centrada en tus datos locales: búsqueda, tus sitios favoritos y un pequeño panel personal en un solo lugar.

**Sin conexión primero · Accesos directos por categorías y grupos · Veintiuna plantillas · Biblioteca de IA local · Sincronización y copias opcionales**

Sin compilación y sin cuenta. El reloj, los accesos directos, las imágenes locales y las tarjetas que rellenas a mano funcionan sin conexión; solo la búsqueda web, abrir sitios y las funciones opcionales en la nube o con modelos necesitan red.

[Vista previa](#preview) · [Instalación](#install) · [Funciones](#features) · [Privacidad y copias](#privacy) · [Desarrollo](#development)

> La interfaz de la extensión está en chino y en inglés; los nombres de botones de este documento se muestran en inglés.

<a id="preview"></a>

## Vista previa

Capturas de 1.1.162 (Chrome for Testing, 1440 × 900, sin recortes ni retoques; los accesos directos son ejemplos sintéticos).

| Chino, claro | Inglés, oscuro |
| --- | --- |
| ![1.1.162 en chino, claro: categorías, búsqueda y cuadrícula con grupos](docs/screenshots/release-1.1.162/dashboard-light-zh.png) | ![1.1.162 en inglés, oscuro](docs/screenshots/release-1.1.162/dashboard-dark-en.png) |
| ![1.1.162 en chino, claro: grupo Docs abierto](docs/screenshots/release-1.1.162/group-light-zh.png) | ![1.1.162 en inglés, oscuro: grupo Docs abierto](docs/screenshots/release-1.1.162/group-dark-en.png) |

Arriba, el panel (barra de categorías, reloj, búsqueda y cuadrícula de accesos directos). Abajo, un grupo de accesos directos abierto. La interfaz sigue el modo claro / oscuro del sistema. [Origen y sumas de comprobación](docs/screenshots/release-1.1.162/capture-metadata.json)

<details>
<summary>Capturas anteriores (plantillas, biblioteca de IA, espacios de trabajo, herramientas)</summary>

Cada captura conserva la versión en la que se tomó y no muestra la interfaz actual. Cada grupo enlaza a su registro de captura.

**1.1.118 · Panel, Discover sites, revisión local de prompts, colecciones de IA** · [Origen](docs/screenshots/release-1.1.118/capture-metadata.json)

![1.1.118 panel en chino, claro](docs/screenshots/release-1.1.118/dashboard-light-zh.jpg)
![1.1.118 Discover sites en chino](docs/screenshots/release-1.1.118/navigation-overview-light-zh.jpg)
![1.1.118 revisión local de prompts en chino](docs/screenshots/release-1.1.118/ai-context-local-review-light-zh.jpg)
![1.1.118 filtro por etiqueta en colecciones, inglés oscuro](docs/screenshots/release-1.1.118/collections-tags-dark-en.jpg)

**1.1.35 / 1.1.36 · Comparación de versiones de prompts y borrador de resultado** · [Validación de la comparación](docs/qa/prompt-version-comparison/native-acceptance.md) · [Validación del borrador](docs/qa/exact-version-result-draft/native-acceptance.md)

![Comparación de versiones de prompts](docs/qa/prompt-version-comparison/diff-light.jpg)
![Borrador de resultado con versión exacta](docs/qa/exact-version-result-draft/unsaved-exact-v1-review.jpg)

**Antes de 1.1.22 · Espacios de trabajo independientes** · [Alcance de la validación](docs/workspaces-native-validation.md) · [Origen](docs/qa/workspaces-native/captures.json)

![Folio claro: espacios independientes](docs/qa/workspaces-native/screenshots/05-folio-workspace-bar.jpg)
![Ajustes claros: gestor de espacios y papelera](docs/qa/workspaces-native/screenshots/15-workspace-manager-light.jpg)
![Panel oscuro: espacios independientes](docs/qa/workspaces-native/screenshots/16-workspace-dashboard-dark.jpg)
![Ventana estrecha de 510 px: selector de espacios](docs/qa/workspaces-native/screenshots/18-workspace-picker-dark-narrow.jpg)

**1.1.14 · Version & updates, nueva pestaña** · [Origen](docs/screenshots/release-1.1.14/capture-metadata.json)

![1.1.14 Version & updates](docs/screenshots/release-1.1.14/updates-backup-light-en.jpg)
![1.1.14 nueva pestaña oscura](docs/screenshots/release-1.1.14/newtab-dark-en.jpg)

**Doce plantillas adicionales · vista general clara / oscura** · [24 capturas individuales](docs/template-gallery.en.md#screenshot-gallery) · [Origen](docs/screenshots/templates/capture-manifest.json)

![Doce plantillas, vista general clara](docs/screenshots/templates/overview-light.png)
![Doce plantillas, vista general oscura](docs/screenshots/templates/overview-dark.png)

**A Clarity / B Graphite / C Folio · plantillas originales y disposición libre**

![A Clarity claro](docs/screenshots/clarity-light-grid.png)
![A Clarity oscuro](docs/screenshots/clarity-dark-grid.png)
![B Graphite claro](docs/screenshots/graphite-light-grid.png)
![B Graphite oscuro](docs/screenshots/graphite-dark-grid.png)
![C Folio claro](docs/screenshots/folio-light-grid.png)
![C Folio oscuro](docs/screenshots/folio-dark-grid.png)
![A Clarity con disposición libre](docs/screenshots/free-layout.png)

**Herramientas (en torno a 1.1.7)** · [Tareas / concentración](docs/screenshots/tasks-focus-1.1.7/capture-metadata.json) · [Deshacer / calculadora](docs/screenshots/completion-calculator-1.1.7/capture-metadata.json) · [Funciones](docs/screenshots/current-features/capture-manifest.json) · [Menú de sitio](docs/screenshots/shortcut-menu/capture-metadata.json)

![Tareas y temporizador](docs/screenshots/tasks-focus-1.1.7/tasks-focus-light-zh.png)
![Duración de concentración sin guardar](docs/screenshots/tasks-focus-1.1.7/tasks-focus-draft-dark-en.png)
![Deshacer finalización (chino)](docs/screenshots/completion-calculator-1.1.7/tasks-undo-dark-zh.jpg)
![Deshacer finalización (inglés)](docs/screenshots/completion-calculator-1.1.7/tasks-undo-dark-en.jpg)
![Calculadora con notación científica](docs/screenshots/completion-calculator-1.1.7/calculator-scientific-light-en.jpg)
![Filtro de tareas, claro](docs/screenshots/current-features/tasks-filter-light.png)
![Tareas, oscuro](docs/screenshots/current-features/tasks-filter-dark.png)
![Cálculo local en el cuadro de búsqueda](docs/screenshots/current-features/calculator.png)
![Vista previa de importación de marcadores](docs/screenshots/current-features/bookmark-preview.png)
![Menú de más acciones del sitio](docs/screenshots/shortcut-menu/more-light-wide.png)
![Menú de sitio en ventana estrecha oscura](docs/screenshots/shortcut-menu/more-dark-narrow.png)

**Importación de notas, calendario mensual, cuenta atrás** · [Notas](docs/screenshots/scratchpad-import/capture-metadata.json) · [Calendario](docs/screenshots/month-calendar/capture-metadata.json) · [Cuenta atrás](docs/screenshots/countdown/capture-metadata.json)

![Importación TXT de notas (claro)](docs/screenshots/scratchpad-import/scratchpad-import-light-wide.png)
![Importación TXT de notas (oscuro)](docs/screenshots/scratchpad-import/scratchpad-import-dark-wide.png)
![Calendario mensual, ventana ancha clara](docs/screenshots/month-calendar/calendar-light-wide.png)
![Calendario mensual, ventana estrecha oscura](docs/screenshots/month-calendar/calendar-dark-narrow.png)
![Cuenta atrás, claro](docs/screenshots/countdown/countdown-en-light-wide.png)
![Cuenta atrás, oscuro](docs/screenshots/countdown/countdown-en-dark-wide.png)

</details>

<a id="install"></a>

## Instalación

1. Descarga y descomprime el código (o clona este repositorio). No hay que compilar nada.
2. Abre `chrome://extensions/` y activa el **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y elige **la carpeta que contiene directamente `manifest.json`** (no el ZIP ni una carpeta superior).
4. Abre una pestaña nueva, añade tus sitios y ajusta la apariencia, la búsqueda y los módulos en los ajustes.

Requiere un Chrome con Manifest V3 y `navigator.locks`.

### Actualizar una instalación descomprimida

1. Guarda las ediciones de todas las páginas abiertas y descarga una [copia local completa](docs/complete-backup.es-ES.md), seleccionando los módulos guardados que necesites. El JSON de ajustes y Drive excluyen los módulos personales. Las versiones antiguas sin copia completa requieren las exportaciones independientes disponibles y anotar las preferencias de concentración. Los borradores sin guardar y las sesiones no se migran. Exporta el bloc desde la pestaña que contiene el texto que quieras conservar, especialmente un borrador sin guardar o en conflicto.
2. Descarga el ZIP de ejecución de una Release de GitHub, descomprímelo y sustituye los archivos **dentro de la misma carpeta permanente cargada originalmente**. No elimines la extensión ni cargues otra carpeta: una carpeta distinta puede implicar otra identidad de extensión y tus datos dejarían de estar accesibles.
3. Pulsa **Volver a cargar** en Local iTab dentro de `chrome://extensions/` y actualiza las pestañas nuevas y la página de ajustes abiertas; después verifica la versión instalada y los datos existentes.

**Settings → Privacy → Version & updates** comprueba en GitHub si hay versión nueva de forma manual (o como mucho una vez al día), pero nunca descarga ni instala nada. [Comprobación y pasos de actualización (inglés)](docs/version-updates.md)

<a id="features"></a>

## Funciones

Salvo que se indique otra cosa, las guías enlazadas están en inglés.

### Nueva pestaña

- **Buscar e ir**: Google, Bing, DuckDuckGo o una plantilla propia (`%s` representa la consulta); también puedes escribir una dirección directamente.
- **Calculadora local**: empieza el cuadro de búsqueda con `=`, p. ej. `=(12+3)/2` → `7.5`. Admite notación científica y `×÷−`, permite copiar y seguir calculando con un resultado y guarda los 5 últimos en la página; sin red y sin guardar nada. Usa coma flotante de JavaScript (`=0.1+0.2` da `0.30000000000000004`), así que no sirve para cálculos financieros exactos; no admite porcentajes, variables ni conversión de unidades. [Flujo](docs/calculator-native-flow-validation.md)
- **Accesos directos por categorías**: filtra sitios por categoría; disposición en cuadrícula (arrastrar para ordenar), libre o con ajuste a la cuadrícula. Cada sitio tiene un menú **⋯** y las eliminaciones se pueden deshacer. [Menú y orden](docs/shortcut-order.md) · [Deshacer eliminación](docs/shortcut-undo.md)
- **Grupos de accesos directos**: en la cuadrícula, suelta un sitio sobre otro para crear un grupo; saca sitios de un grupo o mételos en uno existente. Obtén el icono de un sitio o de todo el grupo, elige el tuyo y reordena los sitios; abre todos a la vez o deshaz el grupo.
- **Obtener iconos automáticamente**: lee el icono que declara el sitio (también en direcciones de red local), con permiso por sitio.
- **Discover sites**: 149 sitios integrados, 18 categorías y 218 etiquetas de uso; busca, filtra, revisa las fuentes y añade varios a la vez. La exploración no usa la red. [Biblioteca de sitios](docs/navigation-library.md)
- **Buscar sitios guardados**: por título, dirección o categoría, en el espacio actual o en todos. [Guía](docs/shortcut-finder.en.md)
- **Importar / exportar marcadores**: previsualiza y añade el HTML de marcadores de Chrome, Edge o Firefox; exporta tus sitios como HTML de marcadores. [Importar (español)](docs/bookmark-import.es-ES.md) · [Exportar](docs/bookmark-export.md)

### Apariencia y disposición

- **Veintiuna plantillas**, todas con modo claro y oscuro; pruébalas con tu contenido real antes de aplicarlas. Cambiar de plantilla solo cambia el aspecto, nunca tus sitios ni tus datos. [Plantillas](docs/template-gallery.en.md) · [Vista previa en vivo](docs/template-live-preview.md) · [Seis diseños nuevos](docs/dashboard-template-expansion.md)
- **Orden y ancho de tarjetas**: reordena las tarjetas o usa una cuadrícula propia con tarjetas de 1 a 4 columnas. [Guía](docs/dashboard-card-layout.md)
- **Fondo y estilo**: fondo de la plantilla, color sólido o imagen local; columnas, espaciado, iconos y títulos ajustables, y cada módulo se puede mostrar u ocultar.
- **Buscar en los ajustes**: encuentra una opción en las seis pestañas de ajustes. [Guía](docs/settings-search.md#english)

### Relojes, calendario y cuenta atrás

- **Zona horaria del reloj principal**: pulsa la hora en el panel para cambiar su zona horaria y añadir hasta cuatro relojes a su lado.
- **Tarjeta de relojes mundiales**: hasta cuatro zonas, totalmente sin conexión. **Compare times** permite mover un control deslizante, avanzar o retroceder 24 horas o introducir una hora local, y copiar un resumen. [Guía](docs/world-clocks.en.md) · [Introducir una hora](docs/world-clock-time-entry-validation.md)
- **Calendario mensual**: pulsa **Calendar** bajo el reloj para ver meses, con calculadora de diferencia entre fechas. [Guía](docs/month-calendar.en.md)
- **Cuenta atrás**: días que faltan o que han pasado desde un hito; rellena la fecha como «N días desde hoy», cópiala o expórtala como texto. [Guía](docs/local-countdown.en.md)

### Herramientas de productividad (desactivadas por defecto; actívalas en Module Visibility)

- **Tareas**: añadir, editar, filtrar, fijar la «siguiente», reordenar; añadir / completar / reabrir / restaurar por lotes; copiar el texto original; los errores se pueden deshacer. [Guía de tareas](docs/local-tasks.en.md)
- **Temporizador de concentración**: 25 / 5 minutos por defecto, de 1 a 180; muestra el progreso y la hora prevista de fin. Todo se inicia a mano: sin notificaciones ni red. [Progreso](docs/focus-stage-progress-validation.md) · [Hora de fin](docs/focus-expected-end-validation.md)
- **Notas**: se guardan solas en este dispositivo y conservan tu borrador si hay conflicto entre pestañas; búsqueda, recuento de líneas, copiar la selección e importar / exportar TXT. [Guía de notas](docs/local-scratchpad.en.md)
- **Tarjetas ligeras**: tiempo, temas populares, películas y una frase. El contenido lo rellenas tú; no se obtiene nada en tiempo real.

<a id="local-ai"></a>

### Biblioteca de IA local

La biblioteca de prompts y las colecciones de IA se guardan en este dispositivo y las comparten todos los espacios. **Por defecto no se llama a ningún modelo ni se sube nada.**

1. **Biblioteca de prompts**: guarda título, texto, categoría, etiquetas y `{{variables}}`. El texto conserva un historial de versiones; compara dos versiones línea a línea o crea un borrador desde una versión antigua. [Guía](docs/prompt-library.md#english) · [Comparar versiones](docs/prompt-version-comparison.md)
2. **Rellenar variables**: escribe los valores o revisa el texto de una colección guardada y úsalo. Los valores solo se conservan en la página actual. [Rellenar desde extractos](docs/prompt-excerpt-variables.md)
3. **Guardar resultados**: guarda un resultado como colección de IA vinculada a la versión exacta del prompt que usó; compara varios resultados de la misma versión en paralelo. [Guía de colecciones (chino)](docs/ai-collections.zh-CN.md) · [Resultados vinculados](docs/prompt-linked-results.md)
4. **Volver a encontrarlo**: una sola búsqueda en la nueva pestaña cubre prompts y colecciones. [Alcance](docs/ai-library-search.md#english)

Las colecciones también permiten guardar como borrador el texto seleccionado en una web desde el menú contextual ([guía](docs/selection-capture.md)), leer en paralelo dos versiones guardadas de un extracto ([guía](docs/collection-history-reading.md)), exportar los resultados filtrados en un único Markdown ([guía](docs/collection-result-markdown-validation.md)) e importar / restaurar JSON de colecciones ([guía en español](docs/collection-json-import.md#español)).

**AI context Q&A**: elige extractos de colecciones o notas, escribe una pregunta y usa **Review prompt locally** para revisar y copiar el prompt completo y usarlo en cualquier IA externa. No hace falta configurar ningún servicio. El JSON de tareas que devuelva una IA externa se puede pegar de vuelta y añadir a Tareas elemento a elemento tras confirmarlo. [Flujo y privacidad](docs/ai-context-workflow.md) · [JSON de tareas externo](docs/ai-context-external-tasks.md)

**Opcional: conecta tu propio modelo**. Cualquier servicio HTTPS compatible con OpenAI. Siempre ves antes el destino y la solicitud completa, concedes acceso a ese host por separado y envías a mano. La clave solo vive en el cuadro de diálogo, nunca en el almacenamiento ni en las copias; tu proveedor puede cobrar.

- [Flujo con modelos](docs/ai-model-workflow.md): respuestas progresivas opcionales; solo se guardan si tú lo decides.
- [Comparar modelos](docs/ai-model-comparison.md): envía un prompt a una o dos conexiones y compáralas en paralelo.
- [Mejora revisada de prompts](docs/ai-prompt-refinement.md): compara las sugerencias y guarda la aceptada como versión nueva.

### Espacios de trabajo

- **Espacios independientes**: separa trabajo, estudios y lo personal, cada uno con sus sitios, disposición, apariencia, tareas, notas, cuenta atrás y estado de concentración; se pueden duplicar o enviar a la papelera. No son cuentas ni una barrera de seguridad. [Guía y recuperación](docs/workspaces.en.md)
- **Espacios recomendados**: solo una combinación de visibilidad de módulos (tareas / temporizador activados o no), distinta de los espacios de datos anteriores. [Guía (español)](docs/workspace-presets.es-ES.md)

<a id="privacy"></a>

## Datos, privacidad y copias

Los datos se guardan sobre todo en `chrome.storage.local` y los iconos en caché en IndexedDB. Sin scripts de analítica ni publicidad.

| Qué | Cuándo usa la red |
| --- | --- |
| Búsqueda | Solo al enviar una búsqueda o abrir una dirección |
| Iconos de sitios | **Auto-fetch** consulta el sitio directamente tras el permiso por sitio; la actualización en segundo plano de sitios sin permiso usa el servicio de favicons de Google (**Online favicon fetching**, desactivado por defecto) |
| Chrome Sync | Desactivado por defecto; al activarlo sincroniza la configuración ligera sin imágenes incrustadas |
| Google Drive | Autorización aparte; instantáneas manuales, sin copias programadas |
| Servicios de modelos | Solo a un host que hayas autorizado, después de revisar y pulsar enviar |

### Qué incluye cada copia

| Contenido | JSON de ajustes | Chrome Sync | Instantánea de Drive | [Copia local completa](docs/complete-backup.es-ES.md) |
| --- | :-: | :-: | :-: | :-: |
| Sitios, categorías, apariencia, relojes mundiales | ✓ | ✓ (sin imágenes) | ✓ | ✓ |
| Imágenes locales | ✓ | — | ✓ | ✓ |
| Tareas, notas, cuenta atrás, preferencias de concentración | — | — | — | ✓ |
| Biblioteca de prompts, colecciones de IA | — | — | — | ✓ |

Los borradores sin guardar y una sesión de concentración en curso no están en ninguna copia, y los datos locales y las exportaciones no están cifrados. Antes de desinstalar o borrar datos, sigue la [lista de migración](docs/migration.es-ES.md).

- **Google Drive**: las instantáneas van a la carpeta oculta de la aplicación `appDataFolder` (ámbito `drive.appdata`), se organizan por nombre de equipo, se conservan las 20 más recientes por equipo y cada una admite hasta 25 MiB. Antes de restaurar se intenta guardar primero la configuración actual.
- **Compatibilidad**: las copias con posiciones independientes usan el formato 2, y las versiones antiguas pueden descartar esos campos al importar. [Detalles](docs/layout-identities.md) La copia local completa usa schema 4 con colecciones de IA, schema 3 con prompts sin colecciones y schema 2 solo con módulos de espacios.
- **Edición en varias pestañas**: solo se guardan los campos modificados; ante un conflicto se conserva tu borrador para revisarlo. [Protección al guardar](docs/settings-save-safety.md)

### Permisos de la extensión

Consulta [manifest.json](manifest.json):

- `storage`, `unlimitedStorage`: configuración e imágenes locales.
- `contextMenus`: guardar el texto seleccionado como borrador de colección desde el menú contextual.
- `identity` y `https://www.googleapis.com/*`: la copia opcional en Google Drive.
- Opcional `https://www.google.com/*`: iconos de sitios en línea.
- Opcionales `https://*/*`, `http://*/*`: obtener iconos de sitios y conectar el servicio de modelos que elijas. Se solicitan por host al usarlos; conceder acceso no envía nada por sí solo.
- Opcional `scripting` (solo para `https://claude.ai/*`): la [página experimental de uso de Claude](docs/claude-usage/EXPERIMENT.md).

## Idiomas de la interfaz

La interfaz de la extensión está en chino simplificado e inglés (`_locales/`), sigue el idioma del navegador y recurre al inglés; el español solo existe por ahora en la documentación. Las categorías y saludos predeterminados nuevos se localizan; el contenido guardado o importado nunca se traduce.

<a id="development"></a>

## Desarrollo

JavaScript y CSS sin frameworks, Manifest V3, sin dependencias ni compilación.

```bash
# Pruebas de regresión
node --test tests/*.test.js

# Comprobación de sintaxis de JavaScript
for file in *.js shared/*.js tests/*.js tests/helpers/*.js assets/*.js; do node --check "$file" || exit 1; done

# Validar el manifiesto y los JSON de idiomas
node -e 'const fs=require("node:fs");for(const f of ["manifest.json",...fs.readdirSync("_locales").map(l=>"_locales/"+l+"/messages.json")])JSON.parse(fs.readFileSync(f,"utf8"));console.log("JSON OK")'

git diff --check
```

Las comprobaciones automáticas no sustituyen a un navegador real: antes de publicar, recorre a mano la [lista de publicación](docs/release-checklist.md).

### Generar un ZIP

Requiere Python 3.10+ (solo biblioteca estándar):

```bash
python3 tools/package_extension.py --output dist/local-itab-current.zip
python3 tools/package_extension.py --verify dist/local-itab-current.zip
python3 -m unittest discover -s tests -p '*_test.py'
```

Sin `--output` escribe `dist/local-itab-<versión>.zip` y nunca sobrescribe un archivo existente. Solo se empaquetan los archivos de ejecución listados en `RUNTIME_FILES` de la herramienta, así que añade ahí las dependencias nuevas. El resultado es reproducible (marcas de tiempo fijas, rutas ordenadas). Que `--verify` pase significa que el paquete es correcto, no que se haya probado en el navegador.

### Commits y publicaciones

- Cada función o corrección es un commit propio enviado a `master`; los commits normales no cambian la versión de `manifest.json`.
- Tras 2–3 commits de funciones, un commit de publicación aparte sube la versión de parche y añade `docs/releases/<versión>.md` (notas en chino + resumen en inglés).
- La CI ejecuta todas las pruebas en cada push; solo los commits de publicación generan etiqueta, Release y ZIP. Los envíos a Chrome Web Store son manuales, como mucho uno al día (UTC+08).

Consulta el [flujo de publicación en GitHub](docs/github-releases.md).

### Estructura del código

| Ruta | Contenido |
| --- | --- |
| `newtab.html/.css/.js` | Nueva pestaña |
| `options.html/.css/.js` | Ajustes y gestión de datos |
| `collections.*`, `ai-context.js` | Colecciones de IA y AI context Q&A |
| `storage.js` | Almacenamiento, validación, importación / exportación, Chrome Sync |
| `drive-backup.js` | Instantáneas de Google Drive |
| `favicon-cache.js` | Caché de iconos |
| `shared/` | Módulos compartidos |
| `_locales/` · `tests/` · `tools/` · `docs/` | Traducciones · pruebas · empaquetado · documentación |

## Licencia

La documentación anterior del proyecto indica la licencia MIT; el repositorio todavía no incluye un archivo `LICENSE` independiente.
