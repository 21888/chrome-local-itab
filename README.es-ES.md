# Local iTab

[简体中文](README.md) · [English](README.en.md) · [Español](README.es-ES.md)

Una página de nueva pestaña para Chrome centrada en tus datos locales. Reúne las búsquedas, tus sitios guardados y un pequeño panel personal para tener a mano lo que usas cada día.

**Uso sin conexión · Accesos directos por categorías · Diseño personalizable · Sincronización y copias opcionales**

No requiere compilación ni una cuenta de Local iTab. El reloj, la gestión de accesos directos, las imágenes locales y las tarjetas que completas manualmente funcionan sin conexión. Las búsquedas web, las visitas a sitios web y las funciones opcionales en la nube necesitan acceso a Internet.

[Vista previa](#preview) · [Instalación](#install) · [Funciones](#features) · [Privacidad y copias](#privacy) · [Desarrollo](#development)

**Un flujo de IA local:** organiza prompts y versiones del texto, revisa las variables y guarda resultados vinculados a la versión exacta. Puedes conectar opcionalmente tu propio proveedor, revisar el destino y el prompt, enviarlo y decidir si guardas la respuesta. [Uso](#local-ai)

<a id="preview"></a>

## Vista previa

### Interfaz actual · 1.1.162

Capturas del 2026-12-10 con el paquete 1.1.162 en un perfil aislado de Chrome for Testing (1440 × 900, sin recortes ni retoques). Los accesos y grupos son ejemplos sintéticos; los iconos son las letras integradas.

**Inicio · Chino, tema claro**: barra de categorías, reloj, búsqueda y la cuadrícula de accesos; Docs y Music son grupos de accesos.

![Inicio 1.1.162 en chino y tema claro, con categorías, búsqueda y una cuadrícula con grupos](docs/screenshots/release-1.1.162/dashboard-light-zh.png)

**Grupo de accesos · Chino, tema claro**: haz clic en un grupo para ver sus sitios. Arrastra accesos uno sobre otro para crear un grupo y arrastra sitios para sacarlos.

![1.1.162 en chino y tema claro: el grupo Docs abierto](docs/screenshots/release-1.1.162/group-light-zh.png)

**Inicio · Inglés, tema oscuro**: la interfaz sigue el modo claro u oscuro del sistema.

![Inicio 1.1.162 en inglés y tema oscuro](docs/screenshots/release-1.1.162/dashboard-dark-en.png)

**Grupo de accesos · Inglés, tema oscuro**

![1.1.162 en inglés y tema oscuro: el grupo Docs abierto](docs/screenshots/release-1.1.162/group-dark-en.png)

[Origen de las capturas y sumas de comprobación](docs/screenshots/release-1.1.162/capture-metadata.json)

<details>
<summary>Capturas anteriores de espacios, funciones y plantillas</summary>

### Interfaz histórica · 1.1.118

Capturas del 2026-10-13 con el paquete publicado 1.1.118 en Chrome for Testing para Linux, en un perfil aislado. Las cuatro imágenes originales de pantalla completa conservan el aviso del navegador, con zoom al 100%, sin recortes, retoques ni redibujado. 1364 × 1024 es el tamaño de la imagen, no una ventana móvil CSS verificada. Se indica el idioma de cada interfaz; los nombres y contenidos son ejemplos sintéticos, con textos de muestra en inglés.

**Inicio · Chino, tema claro**: la nueva marca L, la barra compacta y cinco accesos de demostración visibles a la vez.

![Inicio 1.1.118 en chino y tema claro, con un espacio de demostración y cinco tarjetas completas](docs/screenshots/release-1.1.118/dashboard-light-zh.jpg)

**Descubrir sitios · Chino, tema claro**: cantidades por categoría del catálogo completo y filtros de uso, ubicación del operador, empresa y precio.

![Catálogo 1.1.118 en chino con cantidades por categoría, filtros y tarjetas de sitios](docs/screenshots/release-1.1.118/navigation-overview-light-zh.jpg)

**Revisión local del prompt · Chino, tema claro**: fuentes junto a la pregunta y el texto completo preparado a partir de un extracto sintético. No se envió ninguna solicitud a un modelo ni se generó una respuesta.

![Revisión local 1.1.118 en chino con material sintético y el prompt completo sin enviar](docs/screenshots/release-1.1.118/ai-context-local-review-light-zh.jpg)

**Colecciones de IA · Inglés, tema oscuro**: filtro exacto de la etiqueta study, con el extracto sintético y su anotación.

![Colecciones 1.1.118 en inglés y tema oscuro, con filtro study, extracto y anotación](docs/screenshots/release-1.1.118/collections-tags-dark-en.jpg)

[Origen de las capturas y sumas de comprobación](docs/screenshots/release-1.1.118/capture-metadata.json) · [Versión correspondiente](https://github.com/21888/chrome-local-itab/releases/tag/v1.1.118)


Se conservan las versiones, la procedencia y el alcance de las pruebas de cada captura.

### Comparación de prompts y borradores de resultados

Estas capturas originales de la interfaz en inglés se tomaron el 2026-10-11 en Chrome for Testing para Linux en la nube, solo con datos sintéticos aislados. La comparación corresponde a 1.1.35 y el borrador sin guardar de una versión exacta, a 1.1.36. Documentan la interfaz y el alcance de las pruebas de esas versiones, no la versión actual ni una validación completa en todos los dispositivos.

![Comparación de versiones: líneas literales eliminadas, añadidas y sin cambios](docs/qa/prompt-version-comparison/diff-light.jpg)
![Borrador de resultado: vínculo a la versión exacta en otra pestaña, con texto vacío y sin guardar](docs/qa/exact-version-result-draft/unsaved-exact-v1-review.jpg)

[Validación y límites de la comparación (inglés)](docs/qa/prompt-version-comparison/native-acceptance.md) · [Validación y límites del borrador (inglés)](docs/qa/exact-version-result-draft/native-acceptance.md)


### Capturas anteriores de espacios · validación previa a 1.1.22

Capturadas en Chrome nativo de Linux el 2026-10-10 con datos de prueba. La versión fotografiada es 1.1.21 más la función de espacios independientes; la candidata local 1.1.22 de entonces solo cambiaba el número de versión y aún no se había enviado al repositorio remoto. Son imágenes originales, no capturas realizadas tras la publicación.

![Folio claro con selector de espacio](docs/qa/workspaces-native/screenshots/05-folio-workspace-bar.jpg)
![Gestión de espacios y papelera](docs/qa/workspaces-native/screenshots/15-workspace-manager-light.jpg)
![Panel oscuro](docs/qa/workspaces-native/screenshots/16-workspace-dashboard-dark.jpg)

<details><summary>Ventana estrecha y foco de teclado</summary>

![Selector oscuro en ventana nativa de 510 píxeles](docs/qa/workspaces-native/screenshots/18-workspace-picker-dark-narrow.jpg)

</details>

[Verificación y límites](docs/workspaces-native-validation.md) · [Origen de las capturas](docs/qa/workspaces-native/captures.json)

### Capturas de la versión publicada · 1.1.14

Capturadas el 2026-10-10 con el paquete publicado 1.1.14 en un perfil aislado de Chrome. Estas dos capturas originales a pantalla completa usan la interfaz en inglés, sin recortar, redimensionar ni redibujar. Los cinco sitios de ejemplo se añadieron con Create Starter Set. Las comprobaciones automáticas, los iconos en línea y la sincronización permanecieron desactivados; no se inició sesión.

**Versión y actualizaciones · Claro**: versión instalada, comprobación automática desactivada por defecto y accesos a las copias de ajustes y de la cuenta atrás.

![1.1.14 en inglés y tema claro: versión, recordatorio de copias y dos accesos a la exportación](docs/screenshots/release-1.1.14/updates-backup-light-en.jpg)

**Nueva pestaña · Oscuro**: categorías predeterminadas traducidas al inglés, cinco sitios de ejemplo e iconos locales de letras y emojis.

![Nueva pestaña 1.1.14 en inglés y tema oscuro con categorías traducidas y sitios de ejemplo](docs/screenshots/release-1.1.14/newtab-dark-en.jpg)

[Paquete publicado](https://github.com/21888/chrome-local-itab/releases/tag/v1.1.14) · [Origen y sumas de comprobación](docs/screenshots/release-1.1.14/capture-metadata.json) · [Alcance de validación de los accesos a copias](docs/upgrade-backup-navigation-validation.md)

<details>
<summary>Capturas anteriores de funciones y plantillas</summary>

Estos ejemplos históricos conservan sus propios registros de versión y recorte; no todos se capturaron con 1.1.14.

Capturas reales de distintas etapas del desarrollo de las funciones. Las plantillas muestran controles en inglés y categorías de ejemplo en chino; cada sección de funciones indica el idioma de sus capturas. La selección de sitios, los iconos y las tarjetas son ilustrativos; el tiempo, los temas y la película se introducen manualmente y no son datos en tiempo real.

[Verificación de plantillas estrechas, foco y conservación tras actualizar](docs/narrow-template-and-upgrade-validation.md)

### Interacciones anteriores · 1.1.7 Deshacer una finalización y notación científica

Puedes deshacer una finalización accidental sin volver a fijar la tarea automáticamente; se conservan el borrador y el filtro. Los resultados en notación científica pueden usarse en otro cálculo, por ejemplo `=1e-7*2`. Son capturas originales de escritorio de la versión de desarrollo 1.1.7, con el marco del navegador, sin recortar ni redibujar.

<details>
<summary>Ver Tareas oscuras en chino / inglés y la calculadora clara</summary>

![Tareas en chino: deshacer una finalización](docs/screenshots/completion-calculator-1.1.7/tasks-undo-dark-zh.jpg)

![Tareas en inglés: borrador y filtro conservados](docs/screenshots/completion-calculator-1.1.7/tasks-undo-dark-en.jpg)

![Calculadora en inglés: reutilizar notación científica](docs/screenshots/completion-calculator-1.1.7/calculator-scientific-light-en.jpg)

[Origen de las capturas](docs/screenshots/completion-calculator-1.1.7/capture-metadata.json)

</details>

### Capturas anteriores de funciones · 1.1.7 Tareas y concentración

Completa directamente la tarea fijada sin ampliar la lista. Iniciar permanece desactivado mientras los minutos no estén guardados; guardar la duración no inicia el temporizador. Capturas reales de la versión de desarrollo 1.1.7 con tareas de ejemplo en inglés: la interfaz clara en chino muestra 30 minutos guardados; el recorte oscuro en inglés muestra un borrador de 30 minutos mientras el temporizador conserva 25.

![Interfaz clara en chino: completar la tarea fijada y duración guardada](docs/screenshots/tasks-focus-1.1.7/tasks-focus-light-zh.png)

![Interfaz oscura en inglés: minutos sin guardar y botón Iniciar desactivado](docs/screenshots/tasks-focus-1.1.7/tasks-focus-draft-dark-en.png)

[Origen y recortes](docs/screenshots/tasks-focus-1.1.7/capture-metadata.json) · [Validación de tareas](docs/tasks-pinned-completion-validation.md) · [Protección del borrador](docs/focus-duration-draft-validation.md)

### Capturas anteriores · Más acciones

Cada sitio guardado incluye ahora un botón visible “⋯” para abrir el menú existente de apertura, edición, eliminación y orden, también accesible con teclado. Estas capturas reales usan la interfaz en inglés y seis sitios de prueba; solo se recortaron, sin redibujar.

![Interfaz clara amplia con el menú de acciones de un sitio](docs/screenshots/shortcut-menu/more-light-wide.png)

<details>
<summary>Menú oscuro en ventana estrecha</summary>

![Interfaz oscura estrecha con el menú dentro del área visible](docs/screenshots/shortcut-menu/more-dark-narrow.png)

</details>

[Uso y alcance de validación](docs/shortcut-order.md) · [Versiones y recortes](docs/screenshots/shortcut-menu/capture-metadata.json)

**A / Clarity · Claro · Cuadrícula**

![Plantilla Clarity clara de Local iTab con accesos por categorías, búsqueda y reloj](docs/screenshots/clarity-light-grid.png)

### Capturas anteriores · Doce plantillas adicionales · Claro / Oscuro

Capturas reales de las doce plantillas adicionales con la misma configuración de 18 sitios, controles en inglés y categorías en chino. Solo se recortaron el aviso de pruebas y la barra inferior del navegador; no se redibujó la interfaz. Las imágenes muestran el área visible al capturarlas; el contenido más largo continúa al desplazarse. El tiempo y las demás tarjetas contienen ejemplos introducidos manualmente, no datos en directo.

Los resúmenes siguientes son hojas de contacto de capturas reales reducidas proporcionalmente. Los enlaces incluyen las imágenes individuales y su procedencia y recorte.

![Doce plantillas claras: Atelier, Quiet, Studio, Console, Prism, Library, Horizon, Ledger, Meadow, Blueprint, Terrace y Column](docs/screenshots/templates/overview-light.png)

![Las doce plantillas oscuras en el mismo orden que la vista clara](docs/screenshots/templates/overview-dark.png)

[Ver las 24 capturas individuales y la guía en inglés](docs/template-gallery.en.md#screenshot-gallery) · [Origen y recorte de las capturas](docs/screenshots/templates/capture-manifest.json)

<details>
<summary>Más plantillas y capturas reales de funciones</summary>

### Capturas anteriores de funciones

Capturas reales con datos de ejemplo y controles en inglés. Las imágenes están recortadas, sin redibujar la interfaz. Las capturas de tareas se centran en las tarjetas; las demás muestran el área visible al capturarlas. Parte del contenido requiere desplazarse.

**Tareas locales y temporizador · Claro / Oscuro**: la captura clara muestra una coincidencia para `review` y el botón para quitar el filtro; la oscura muestra las dos tareas sin filtrar.

![Tarjetas claras con una tarea filtrada y el temporizador](docs/screenshots/current-features/tasks-filter-light.png)

![Tarjetas oscuras con dos tareas sin filtrar y el temporizador](docs/screenshots/current-features/tasks-filter-dark.png)

**Calculadora local**: al escribir `=(12+3)/2` en la búsqueda, aparece `7.5`.

![Resultado de un cálculo local en el cuadro de búsqueda](docs/screenshots/current-features/calculator.png)

**Vista previa de importación de marcadores**: revisa las cantidades, la correspondencia de carpetas y los ajustes de privacidad antes de guardar.

![Vista previa de importación HTML de marcadores y controles de confirmación](docs/screenshots/current-features/bookmark-preview.png)

[Capturas originales, revisión y detalles de recorte](docs/screenshots/current-features/capture-manifest.json)

### Plantillas originales A / B / C y disposición libre

**B / Graphite · Oscuro · Grupos por categoría**

![Plantilla Graphite oscura de Local iTab con accesos agrupados por categoría](docs/screenshots/graphite-dark-grid.png)

**C / Folio · Claro · Grupos por categoría**

![Plantilla Folio clara de Local iTab con los primeros dos grupos y tarjetas de tiempo y temas de ejemplo](docs/screenshots/folio-light-grid.png)

**A / Clarity · Oscuro · Cuadrícula**

![Plantilla Clarity oscura de Local iTab con la misma configuración de ejemplo](docs/screenshots/clarity-dark-grid.png)

**B / Graphite · Claro · Grupos por categoría**

![Plantilla Graphite clara de Local iTab con accesos agrupados por categoría](docs/screenshots/graphite-light-grid.png)

**C / Folio · Oscuro · Grupos por categoría**

![Plantilla Folio oscura de Local iTab con los primeros dos grupos y tarjetas de tiempo y temas de ejemplo](docs/screenshots/folio-dark-grid.png)

**A / Clarity · Claro · Disposición libre sin ajuste a la cuadrícula**

![Disposición libre de Clarity clara tras arrastrar GitHub, con el estado guardado visible](docs/screenshots/free-layout.png)

</details>

</details>

</details>

<a id="install"></a>

## Instalación y primeros pasos

1. Descarga y descomprime el código fuente del repositorio, o clona este repositorio. El código se puede cargar directamente, sin compilar.
2. Abre `chrome://extensions/` en Chrome y activa el **Modo de desarrollador**.
3. Haz clic en **Cargar descomprimida** y selecciona **la carpeta que contiene directamente `manifest.json`**, normalmente `chrome-local-itab/` o la carpeta del repositorio extraído. No selecciones el ZIP ni la carpeta superior.
4. Abre una nueva pestaña, añade tus sitios favoritos y entra en Configuración para ajustar el aspecto, la búsqueda y los módulos.

Usa Chrome con soporte para Manifest V3. La protección frente a escrituras simultáneas de accesos directos y de su colocación también utiliza `navigator.locks`; si la API necesaria no está disponible, estas escrituras fallan y se muestra un error.

**Recordatorio de copias:** El JSON de configuración y las instantáneas de Drive no incluyen Tareas, el temporizador, el bloc ni la cuenta atrás. Usa la [copia local completa](docs/complete-backup.es-ES.md) para los módulos guardados, o las exportaciones independientes. Los borradores sin guardar y las sesiones del temporizador no se pueden migrar. Las preferencias de relojes mundiales forman parte de los ajustes. Antes de desinstalar o borrar datos, guarda las copias necesarias siguiendo la [lista de migración en español](docs/migration.es-ES.md).

### Actualizar una instalación descomprimida existente

1. Guarda los cambios y descarga una [copia local completa](docs/complete-backup.es-ES.md), seleccionando los módulos guardados que necesites. El JSON de ajustes y Drive excluyen los módulos personales. Las versiones antiguas sin copia completa requieren las exportaciones independientes disponibles y anotar las preferencias de concentración. Los borradores sin guardar y las sesiones no se migran. Exporta el bloc desde la pestaña que contiene el texto que quieras conservar, especialmente un borrador sin guardar o en conflicto.
2. Descarga el ZIP de ejecución de la publicación de GitHub, descomprímelo y sustituye los archivos **dentro de la misma carpeta permanente cargada originalmente**, con `manifest.json` en la raíz de esa carpeta. No elimines la extensión ni cargues la nueva carpeta extraída como otra extensión; cambiar de carpeta puede cambiar su identidad y dejar los datos anteriores inaccesibles.
3. Busca Local iTab en `chrome://extensions/`, pulsa **Recargar**, actualiza las páginas abiertas de nueva pestaña y Configuración y verifica la versión instalada y los datos existentes.

Consulta la [guía de comprobación de versiones, copias separadas y actualización](docs/version-updates.md). La comprobación nunca descarga, sustituye archivos ni recarga automáticamente.

<a id="features"></a>

## Funciones

<a id="local-ai"></a>

### Bibliotecas de IA locales: del prompt al resultado guardado

La biblioteca de prompts y las colecciones de IA se guardan en este dispositivo y se comparten entre espacios de trabajo. No llaman a modelos ni suben contenido automáticamente. El [flujo de modelos opcional](docs/ai-model-workflow.md) permite elegir un endpoint HTTPS compatible con OpenAI, autorizar ese origen y enviar explícitamente el prompt revisado. El proveedor puede cobrar. La clave permanece solo en el diálogo y no entra en el almacenamiento ni las copias; guardar la respuesta es una acción separada.

1. **Guarda una plantilla y revisa la vista previa.** Crea un título y un texto, añade categorías, etiquetas y `{{variables}}` si lo deseas, y pulsa Guardar explícitamente. Completa las variables, revisa el texto y cópialo a la herramienta que elijas. Guardar cambios del texto conserva el historial de versiones. [Guía de prompts (inglés)](docs/prompt-library.md#english)
2. **Elige la versión que vas a usar.** Seleccionar una fila del historial solo muestra su texto; **Use this version** cambia la vista previa utilizable y **Return to current version** vuelve explícitamente a la actual. Cada versión exacta conserva valores temporales independientes en esta pestaña. Se pierden al recargar o cerrar y no entran en el texto guardado, el historial ni las copias. **Clear values** borra los valores de la versión en uso y de la actual, y vuelve a la actual. Compara dos versiones guardadas desde el historial para ver líneas añadidas, eliminadas y sin cambios, junto con un resumen de saltos de línea, sin restaurar ni editar textos. [Vistas previas históricas](docs/prompt-history-preview.md) · [Comparación (inglés)](docs/prompt-version-comparison.md)
3. **Revisa un fragmento antes de insertarlo.** Elige una colección guardada y no archivada, revisa su texto completo y el valor que sustituirá, y confirma el reemplazo de esa variable. Solo se inserta el texto revisado; se excluyen notas, origen y etiquetas de herramientas. La plantilla y las demás variables no cambian. [Guía de fragmentos y variables (inglés)](docs/prompt-excerpt-variables.md)
4. **Guarda manualmente un resultado con su versión exacta.** **Save a result for this version** abre otra pestaña con un borrador de colección vacío y sin guardar, vinculado a la versión que utiliza la vista previa. Introduce el resultado, revisa el vínculo y guarda explícitamente; no se lee el portapapeles ni se rellena el resultado. También puedes elegir un prompt y una versión exacta en el editor de colecciones, revisar y aplicar el vínculo, y guardar. Las listas de resultados de la vista previa y del historial solo muestran colecciones no archivadas vinculadas a ese prompt y esa versión. No siguen la última versión ni valoran la calidad; cada tarjeta se abre en otra pestaña. [Guía de colecciones (chino)](docs/ai-collections.zh-CN.md) · [Resultados vinculados (inglés)](docs/prompt-linked-results.md) · [Nuevos borradores (inglés)](docs/releases/1.1.36.md#english)
5. **Encuentra el contenido guardado.** La búsqueda unificada de la nueva pestaña busca en títulos, textos y etiquetas de prompts y colecciones, incluidas las notas de las colecciones. Puedes filtrar por tipo. Al reabrirla, conserva la consulta y el tipo de esta página y vuelve a leer los datos; Limpiar solo borra la consulta, mientras que recargar la página restablece ambos. [Alcance de búsqueda (inglés)](docs/ai-library-search.md#english)

En el detalle de una colección no archivada con un vínculo exacto, elige **Compare saved results** y selecciona explícitamente otro resultado guardado con los mismos ID de prompt y versión. Los textos actuales se muestran literalmente uno junto al otro (apilados en pantallas estrechas), con títulos, etiquetas de herramientas y un aviso si son iguales, sin puntuaciones ni clasificación. Se excluyen borradores, elementos archivados, otras versiones e instantáneas de recuperación. Si falta el prompt, se permite comparar por los ID guardados y se indica la disponibilidad del origen. La comparación es de solo lectura y no usa la red. Una actualización de los datos, escritura o error de lectura la borra; cierra y vuelve a abrir para elegir de nuevo. Nunca se sustituye un candidato automáticamente.

Las respuestas de contexto y los extractos sin vínculo a un prompt también ofrecen **Compare any saved excerpts**. Elige otro elemento actual no archivado para ver los textos literales con sus propios orígenes y versiones; no se presupone una entrada o modelo común. La comparación por prompt exacto sigue separada. Si falla una lectura o cambian los datos, hay que elegir de nuevo. [Comparación manual](docs/manual-saved-excerpt-comparison.md#español)

El menú contextual de una página web permite enviar texto seleccionado a un borrador de colección nuevo y sin guardar para revisarlo y guardarlo explícitamente. La URL de origen se excluye por defecto; si la incluyes, se eliminan la consulta y el fragmento. El navegador puede cambiar los saltos de línea. [Revisión de texto seleccionado (inglés)](docs/selection-capture.md) · [Validación nativa de la captura de selección](docs/selection-capture-native-validation.md) · [Registro histórico de cambios de 1.1.27](docs/releases/1.1.27.md#english)

**Exportación y copias:** revisa y descarga un elemento guardado como Markdown. Los prompts conservan los marcadores de variables; las colecciones incluyen el texto actual, notas y metadatos, con inclusión opcional de la URL de origen. Markdown es una copia legible, no un formato para restaurar el historial. Usa las exportaciones JSON de las bibliotecas o selecciónalas en una copia local completa; el JSON de ajustes, Chrome Sync y las instantáneas de Drive no las incluyen. Los borradores sin guardar y las variables temporales no entran en las copias. Los datos locales y archivos exportados no están cifrados. [Exportación Markdown (inglés)](docs/local-ai-markdown-export.md) · [Copia completa](docs/complete-backup.es-ES.md)

**Import / recover JSON** revisa el JSON independiente de la colección de este producto antes de sustituir explícitamente la colección global (sin combinar). La biblioteca anterior queda en recuperación y puede revisarse y restaurarse desde el mismo diálogo. Cancelar no escribe datos; los cambios requieren otra revisión y los resultados inciertos deben comprobarse en modo de lectura. [Importación JSON de colecciones](docs/collection-json-import.md#español)

### Contexto de IA: revisar y copiar primero en local

Abre **AI context Q&A** desde la nueva pestaña, escribe una pregunta y selecciona, si quieres, extractos guardados de la colección global de IA y la nota guardada del espacio actual. Ninguna fuente se selecciona automáticamente. Sin configurar endpoint, modelo ni clave, pulsa **Review prompt locally**, revisa el texto completo y después **Copy reviewed prompt**. El prompt incluye los extractos seleccionados; comprueba si contiene información privada o secretos antes de pegarlo en un servicio externo. Revisar y copiar localmente no llama a un modelo, no concede acceso al endpoint ni guarda contenido.

Para usar un modelo dentro de la extensión, configura tu conexión y revisa la solicitud completa, autoriza el acceso al endpoint y envíala explícitamente en pasos separados. La revisión local no sustituye estos pasos; el proveedor puede cobrar. Guarda la respuesta explícitamente, o revisa cada tarea extraída antes de confirmar que se añada a Tareas. Las tareas nunca se ejecutan automáticamente. [Flujo y privacidad (inglés)](docs/ai-context-workflow.md)

En el panel de contexto de IA, pulsa **Copy answer** o **Copy task JSON** para copiar solo la respuesta que se muestra. No se adjuntan la pregunta, las fuentes, el endpoint ni los campos de claves. Puedes copiar una respuesta anterior tras editar la solicitud; se conserva su aviso de solicitud anterior. Copiar no guarda contenido ni cambia la revisión de tareas. Si se bloquea, selecciona el texto y cópialo manualmente. Revisa antes el contenido: la respuesta puede repetir información privada de la entrada.

### Nueva pestaña y herramientas cotidianas

- **Exportar marcadores del navegador**: En Ajustes → Datos, exporta títulos, URL completas y carpetas de categorías guardadas a un archivo HTML local. Tras la confirmación de privacidad, revisa todos los marcadores o una categoría existente y sus cantidades antes de descargar el alcance revisado. Los cambios en los datos guardados requieren otra vista previa; se excluyen cambios sin guardar, iconos, ajustes y herramientas locales. [Alcance y límites](docs/bookmark-export.md).

- **Buscar y navegar**: Usa Google, Bing, DuckDuckGo o una URL de búsqueda personalizada, o abre un sitio directamente. En una plantilla personalizada, `%s` representa el término de búsqueda; por ejemplo, `https://example.com/search?q=%s`.
- **Accesos directos organizados**: Añade, edita y elimina sitios; filtra por categoría; elige Cuadrícula (predeterminada, con reordenación al arrastrar), colocación libre (sin ajuste) o colocación manual con ajuste a la cuadrícula desde la página principal o Configuración. Cambiar de modo conserva las posiciones guardadas. El menú contextual incluye acciones para cada acceso y una opción para abrir todos los sitios de una categoría. Con una categoría enfocada, usa Izquierda/Derecha en filas o Arriba/Abajo en columnas, además de Inicio/Fin; Intro/Espacio aplica el filtro. [Guía del teclado para categorías (en inglés)](docs/category-keyboard-validation.md).
- **Veintiuna plantillas de trabajo**: Elige A / Clarity, B / Graphite, C / Folio u otros dieciocho diseños, todos con colores claros y oscuros. Las seis incorporaciones más recientes, Dispatch, Today, Bookmark, Dock, Mosaic y Paper, ofrecen distintas estructuras, densidades y formas de navegación. [Guía de las seis composiciones (en inglés)](docs/dashboard-template-expansion.md). Una instalación nueva sigue usando A/claro. Cambiar de estilo solo guarda la apariencia: conserva sitios, categorías, tareas, fondos, colocación y coordenadas. Los estilos agrupados usan categorías reales; la disposición libre conserva su plano de coordenadas. [Guía de estilos (en inglés)](docs/template-gallery.en.md).
- **Diseño a tu gusto**: Usa el fondo de la plantilla, un color sólido o una imagen local. Ajusta las columnas, el espaciado, los iconos y los títulos, y muestra u oculta cada módulo.
- **Tarjetas locales sencillas**: Reloj, tiempo, temas de interés, película y una frase personal. Las tarjetas de tiempo, temas y películas se rellenan manualmente y están ocultas de forma predeterminada; no obtienen datos en tiempo real.
- **Copias locales en JSON**: Exporta la configuración y las imágenes locales, o importa una copia existente. La importación valida los datos y pide confirmación. Restaurar sustituye la configuración actual, así que conviene exportar una copia antes. Los archivos de más de 10 MiB muestran un aviso sobre el uso de memoria antes de leerlos y se pueden cancelar. La restauración de archivos grandes sigue dependiendo de la memoria disponible en el navegador. Se conserva el estado de sincronización del dispositivo actual.
- **Funciones opcionales en la nube**: Chrome Sync sincroniza ajustes ligeros; Google Drive guarda instantáneas manuales agrupadas por nombre del equipo. Su funcionamiento y sus límites se explican a continuación.

- **Buscar ajustes**: Busca nombres de ajustes en las seis pestañas y abre la sección con un clic o el teclado. La consulta es temporal y local; se excluyen el contenido guardado y los valores de los campos. [Guía en inglés](docs/settings-search.md#english).

Configuración guarda solo los campos modificados y conserva los borradores en conflicto para revisarlos. El selector de buscador y los controles para mostrar u ocultar el panel conservan la URL personalizada, los estilos de accesos directos y las demás preferencias guardadas más recientes. Abre páginas nuevas de Configuración y del panel después de una restauración completa, un restablecimiento o la aplicación de una instantánea de Chrome Sync. [Protección del guardado y alcance (en inglés)](docs/settings-save-safety.md#english).

### Copia local completa

En Configuración → Datos puedes elegir siete módulos guardados: configuración (sitios e imágenes), tareas e historial, bloc de notas, cuenta atrás, preferencias de concentración y las bibliotecas globales de prompts y colecciones de IA. Con colecciones se usa schema 4; con prompts sin colecciones, schema 3; solo con módulos de espacios, schema 2. Revisa los módulos y confirma cada destino global antes de sustituir datos. Los borradores y las sesiones no se migran; una sesión de concentración en curso, pausada o interrumpida impide restaurar sus preferencias. El alcance de Chrome Sync y Drive no cambia. [Guía y recuperación](docs/complete-backup.es-ES.md).

## Búsqueda y gestión de sitios

Los editores de accesos directos y tareas conservan el diálogo y el borrador al pulsar Escape durante la composición con un IME. Escape vuelve a cerrar el diálogo cuando termina la composición. [Comportamiento y alcance de las pruebas](docs/dialog-ime-validation.md#español).

Si el título o la URL de un acceso directo no son válidos, el foco pasa al primer campo que requiere corrección y su mensaje de error queda asociado al campo. Se conserva el borrador; un fallo posterior al guardar no cambia el foco. [Validación y alcance de las pruebas](docs/shortcut-validation-focus.md).

Al recargar o cerrar una pestaña, se solicita el aviso nativo de Chrome si un acceso directo tiene campos modificados o un guardado pendiente. Los formularios intactos o completamente revertidos no avisan. Cancelar, ×, el fondo y Escape normal siguen descartando el borrador; guardar correctamente libera la protección. Chrome puede omitir el aviso y los borradores sin guardar no se conservan tras salir. [Alcance y verificación](docs/shortcut-departure-validation.md#español).

[Pruebas locales sin conexión y su alcance](docs/offline-local-validation.md).

### Descubrir y añadir sitios

Pulsa **Discover sites** en el área de accesos directos de la nueva pestaña para explorar 149 sitios integrados, 18 categorías y 218 etiquetas de uso. Busca por nombre o uso y combina filtros de categoría, uso, ubicación del operador, organización, precio y **All / Not added / Added**. La ubicación del operador no indica desde dónde es accesible un sitio. Los precios y requisitos de cuenta pueden cambiar; consulta las fuentes de la tarjeta y la web oficial. La interfaz sigue disponible en inglés y chino.

Selecciona sitios individualmente o con **Select current results**, hasta un máximo de 20. Elige una categoría de destino existente o escribe el nombre de una nueva; después pulsa **Review selected**. Comprueba la lista completa y el destino; pulsa **Confirm and add** para una categoría existente o **Create category and add (N)** para una nueva. Los sitios ocultos por los filtros siguen seleccionados y se incluyen en la revisión. **Deselect current results (N)** solo deselecciona los resultados visibles, conservando las selecciones ocultas, los filtros, el destino y el borrador de nueva categoría; no guarda accesos directos.

Explorar, buscar y filtrar funciona sin conexión; ningún sitio se añade automáticamente. Al añadir se utilizan y comprueban los ajustes existentes de Sync e iconos en línea. Abrir una web o un enlace de fuente requiere conexión. [Biblioteca de sitios y privacidad (inglés)](docs/navigation-library.md)

### Buscar sitios guardados

El buscador local encuentra títulos, direcciones y categorías guardados en el espacio actual; puedes elegir explícitamente todos los espacios activos de este dispositivo. También permite explorar una categoría exacta y combinarla con texto sin enviar consultas a la web. Comprueba el registro actual antes de abrirlo y no modifica la disposición ni las tareas. [Guía del buscador (en inglés)](docs/shortcut-finder.en.md).

### Importar marcadores del navegador

Previsualiza y añade marcadores desde una exportación HTML local de Chrome, Edge o Firefox sin reemplazar el panel guardado. Revisa duplicados, categorías y preferencias actuales de sincronización e iconos antes de aplicar. [Guía de importación](docs/bookmark-import.es-ES.md).

Después de eliminar un acceso directo, **Undo delete** permite deshacer la última eliminación en esa misma página. Recargar la página borra esta opción; los cambios posteriores pueden impedir la restauración. [Alcance y seguridad](docs/shortcut-undo.md).

### Calculadora local

Empieza la búsqueda con `=` y pulsa Enter o Calcular, por ejemplo `=(12 + 3) / 2` → `7.5`. Admite decimales, signos unarios `+`/`-`, `+ - * /` y paréntesis. Las expresiones, resultados y errores permanecen en esta pestaña, sin búsquedas ni escrituras en el almacenamiento, incluso sin configurar la URL del buscador personalizado. Quita `=` para volver a buscar. Al editar se borra el resultado actual.

Tras un cálculo correcto, “Use result” reemplaza la búsqueda por `=` seguido del resultado completo y sitúa el cursor al final. Añade `+`, `-`, `*` o `/` y envía explícitamente el siguiente cálculo. Se borran el resultado anterior y el aviso de copia, sin calcular, buscar, copiar ni guardar automáticamente. El texto sigue siendo un borrador sin guardar en esta pestaña. [Alcance de la validación](docs/calculator-continue-result-validation.md).

“Recent calculations on this page” aparece plegado y conserva los 5 últimos cálculos enviados explícitamente y completados correctamente, del más reciente al más antiguo, con la expresión original y el resultado completo. “Use result” en cada entrada reemplaza el borrador de búsqueda actual, le da el foco y coloca el cursor al final; el siguiente cálculo requiere otro envío explícito. Editar, los errores, las búsquedas normales y ocultar el buscador conservan las entradas. “Clear recent calculations” elimina solo las entradas, sin cambiar el texto ni el resultado actuales. No se guardan, sincronizan ni exportan; se descartan al volver a montar el componente de búsqueda o recargar la página. Las entradas por sí solas no bloquean una recarga por sincronización si no queda texto sin guardar. [Alcance de la validación de cálculos recientes](docs/calculator-recent-results-validation.md).

Tras calcular, usa Tab para llegar al campo de resultado de solo lectura y seleccionar el valor exacto; pulsa Ctrl/Cmd+C para copiarlo con el navegador. El cálculo mantiene el foco en la expresión; editar o iniciar composición IME borra el campo. El resultado puede mostrarse en notación científica y pegarse en otro cálculo, por ejemplo `=1e-7 * 2`.

<details>
<summary>Alcance y precisión de la calculadora</summary>

Límites: 256 caracteres después de `=` y 32 niveles combinados de paréntesis y signos unarios. Usa números de coma flotante de JavaScript: hay redondeo decimal, subdesbordamiento y límites de precisión para enteros grandes (`=0.1 + 0.2` da `0.30000000000000004`). No sirve para cálculos financieros exactos. La división por cero y los resultados no finitos muestran errores locales. Los decimales admiten `e`/`E` opcional, un signo `+`/`-` opcional y uno o más dígitos de exponente, sin espacios dentro del número (por ejemplo `.5E+2`). Los dígitos del exponente cuentan dentro del límite de 256 caracteres; el desbordamiento produce un error y el subdesbordamiento puede dar cero. No admite porcentajes, variables ni conversiones. La recarga por sincronización de ajustes se aplaza mientras haya una expresión; una recarga explícita puede descartarla.

</details>

## Herramientas locales de productividad

### Tareas locales

Activa la tarjeta opcional de Tareas en los ajustes de visibilidad de módulos. Está desactivada de forma predeterminada y comienza vacía. Permite añadir, editar y completar tareas, filtrar por texto en todos los estados, fijar una como siguiente acción y recuperar elementos eliminados. El filtro es local y no busca en la web.

Las tareas y sus copias de recuperación permanecen en este dispositivo. Las exportaciones de ajustes, Chrome Sync y las copias de Google Drive no las incluyen. Restablecer, importar o restaurar los ajustes conserva las tareas. Usa la exportación e importación independiente de tareas, o selecciona Tareas en una copia local completa para cambiar de dispositivo. Desinstalar la extensión o borrar sus datos puede eliminar las tareas locales. [Guía de tareas (en inglés)](docs/local-tasks.en.md).

Usa **Añadir varias tareas** para pegar una tarea por línea no vacía, revisar una vista numerada y confirmar el lote completo. Se conservan espacios, viñetas y líneas duplicadas; la entrada habitual mantiene Shift+Enter dentro de una sola tarea. Vista previa y Cancelar no escriben datos. Siguen los límites de 500 registros (incluidos completados/eliminados), 1.000 caracteres Unicode por tarea y 2 MiB para la colección/archivo. Una validación fallida no añade tareas; los guardados inciertos reintentan el mismo lote de forma segura.

### Temporizador de concentración local

Activa la tarjeta opcional en Ajustes. Está oculta de forma predeterminada y propone 25 minutos de concentración y 5 de descanso. Antes de iniciar, cada fase admite entre 1 y 180 minutos enteros. Iniciar, pausar/reanudar y detener/restablecer son acciones manuales; elegir la siguiente fase no la inicia.

Cada espacio de trabajo tiene su propia sesión local del dispositivo, compartida entre sus páginas de nueva pestaña. Ocultar la tarjeta conserva la sesión. Restablecer solo los ajustes conserva su estado exacto; cambiar de plantilla o importar la configuración no la inicia ni la reemplaza. Las exportaciones de configuración, Chrome Sync y las copias de Drive excluyen el temporizador. No tiene asociación con tareas, historial, sonido, solicitudes de red ni notificaciones del sistema y no requiere nuevos permisos.

<details>
<summary>Límites de tiempo y recuperación</summary>

Con una página activa, el tiempo transcurrido se comprueba con un reloj monotónico. Tras cerrar todas las páginas, al volver se estima el tiempo restante con el reloj del dispositivo; un cambio del reloj durante ese intervalo no se puede distinguir del tiempo transcurrido. Si se detecta una discrepancia, se pide restablecer. La finalización se muestra localmente, sin prometer avisos puntuales cuando todas las páginas están cerradas. Si falla el almacenamiento, usa la opción de leer el estado más reciente: un fallo de confirmación puede ocurrir después de guardar, así que comprueba el estado antes de reintentar.

</details>

### Bloc de notas local

Activa Scratchpad en Ajustes → Visibilidad de módulos para guardar texto, enlaces o fragmentos. Está desactivado de forma predeterminada y guarda automáticamente en este dispositivo al dejar de escribir. Si hay cambios en otra pestaña, conserva el borrador y permite elegir entre el texto guardado y tu versión. Puedes exportar el borrador actual como TXT o seleccionar un archivo TXT UTF-8 para previsualizarlo y reemplazar explícitamente la nota guardada. La importación requiere una nota sin cambios pendientes y admite hasta 32.000 caracteres Unicode / 128 KiB; cancelar no modifica nada. [Importación, límites y recuperación (en inglés)](docs/local-scratchpad.en.md).

El bloc no se incluye en la exportación de configuración, Chrome Sync ni las copias de Google Drive. Antes de desinstalar o borrar datos, incluye el texto guardado en una copia local completa o expórtalo por separado; los borradores sin guardar o en conflicto deben exportarse desde su pestaña original. [Alcance y validación](docs/local-scratchpad-validation.md).

<details>
<summary>Capturas de importación TXT del bloc</summary>

![Vista previa de importación TXT: interfaz real clara en inglés](docs/screenshots/scratchpad-import/scratchpad-import-light-wide.png)

![Vista previa de importación TXT: interfaz real oscura en inglés](docs/screenshots/scratchpad-import/scratchpad-import-dark-wide.png)

[Procedencia y recorte de capturas](docs/screenshots/scratchpad-import/capture-metadata.json)

</details>

### Calendario mensual local

Abre **Calendar** debajo de la fecha del reloj para consultar los meses sin conexión. **Previous / Next / Today** cambian la vista; las fechas son solo de consulta, sin eventos ni recordatorios. No guarda el mes consultado ni tiene estado que copiar o sincronizar. [Guía en inglés](docs/month-calendar.en.md) · [Alcance de la validación](docs/month-calendar-validation.md).

<details>
<summary>Capturas y dimensiones del calendario</summary>

La captura clara amplia usa chino simplificado; la oscura estrecha usa inglés.

![Calendario real en chino simplificado, en ventana clara amplia con la fecha localizada](docs/screenshots/month-calendar/calendar-light-wide.png)

![Calendario real en inglés, en ventana oscura estrecha con la fecha y el calendario desplegado](docs/screenshots/month-calendar/calendar-dark-narrow.png)

[Capturas y dimensiones del calendario](docs/screenshots/month-calendar/capture-metadata.json)

</details>

### Relojes mundiales sin conexión

Añade hasta cuatro zonas horarias IANA en Ajustes → Apariencia. Puedes asignar una etiqueta, ver su hora y saber si allí es hoy, ayer o mañana respecto a tu fecha local. No requiere ubicación, servicios externos ni permisos nuevos; la lista empieza vacía.

Usa **Move up / Move down** para reordenar el borrador y pulsa Guardar relojes o Guardar ajustes para aplicar la lista. Los cambios guardados actualizan directamente los paneles abiertos. Estas preferencias forman parte de la configuración; sus copias y la sincronización opcional conservan el orden guardado. Si otra pestaña cambia el reloj, el guardado obsoleto se rechaza conservando tu borrador. [Guía en inglés](docs/world-clocks.en.md).

Pulsa **Compare times** en la tarjeta de relojes mundiales para previsualizar la hora de una llamada. El control va de −24 a +24 horas en pasos de 15 minutos reales desde el instante capturado al abrir la comparación. La vista previa permanece fija; el reloj principal, el calendario y los temporizadores siguen en tiempo real. La referencia local muestra fecha, hora y abreviatura de zona; Same day / Previous day / Next day (o días con signo) se calculan respecto a esa fecha. Cada fila de comparación también muestra su propia fecha gregoriana como `YYYY-MM-DD`, incluso al cruzar el año o la línea de cambio de fecha. El navegador aplica el horario de verano y las zonas de media hora o cuarto de hora. Usa las flechas o Inicio/Fin en el control y **Back to now** para volver a la hora actual. La comparación solo existe en esta página: no se guarda, sincroniza ni incluye en copias, y no añade solicitudes de red ni permisos. Los cambios de ajustes del reloj o plantilla conservan la vista previa mientras exista la tarjeta; quitar todos los relojes o recargar la borra. Al volver a la hora actual desaparecen las fechas adicionales. **Copy comparison** conserva exactamente las fechas mostradas. [Comprobaciones y límites de pruebas nativas](docs/world-clock-comparison-dates-validation.md). La interfaz sigue disponible en inglés y chino.

También puedes introducir **Device-local date and time** y pulsar **Preview**, o Intro sin modificadores en el campo. Editar no cambia la vista previa. Se usa la zona IANA del dispositivo indicada en la ayuda; los segundos omitidos pasan a `00` y los milisegundos a cero. Las fechas inválidas y las horas locales omitidas por cambios de horario se rechazan; las horas repetidas eligen la primera aparición. La referencia aplicada muestra la zona IANA y el desfase GMT numérico real. La nueva base empieza con ambos desplazamientos a cero; el control de 15 minutos y **Back 24 hours** / **Forward 24 hours** siguen usando tiempo transcurrido. Se reservan fechas extremas dentro de los años 0001–9999 para mantener seguro todo el control. Los cambios de zona conservan el instante aplicado y los borradores editados requieren otra edición antes de reinterpretarlos. **Copy comparison** copia solo el resultado mostrado, nunca el borrador. No se guardan datos ni se crean eventos o invitaciones. [Verificación y límites nativos](docs/world-clock-time-entry-validation.md); la interfaz sigue disponible en inglés y chino.

### Cuenta atrás local

Guarda un evento y una fecha para ver los días que faltan, «Hoy» o los días transcurridos según el calendario local del dispositivo. La tarjeta está oculta de forma predeterminada. Usa Ajustes → Search & cards para editarla, guardar o cancelar; ocultarla conserva sus datos.

El título y la fecha se guardan por separado en este dispositivo y quedan fuera de las exportaciones de configuración, Chrome Sync y Google Drive. Puedes exportarlos como texto, incluido un borrador sin guardar. No necesita servicios externos ni notificaciones. [Guía en inglés](docs/local-countdown.en.md).

<details>
<summary>Capturas de la cuenta atrás</summary>

Tarjeta real de cuenta atrás en modo claro y oscuro, con controles en inglés:

![Cuenta atrás local: interfaz clara real](docs/screenshots/countdown/countdown-en-light-wide.png)

![Cuenta atrás local: interfaz oscura real](docs/screenshots/countdown/countdown-en-dark-wide.png)

[Procedencia de las capturas](docs/screenshots/countdown/capture-metadata.json)

</details>

## Apariencia y espacios de trabajo

### Espacios independientes

Separa sitios, categorías, diseño, apariencia, tareas, notas, cuenta atrás y estado del temporizador. Puedes crear, renombrar, duplicar y recuperar espacios desde la papelera. Las pestañas abiertas mantienen su espacio y los borradores requieren una decisión antes de cambiar. La migración conserva los datos originales en Default; las copias completas incluyen espacios activos y eliminados. Chrome Sync y Drive mantienen su alcance original de configuración de Default. No son cuentas ni barreras de seguridad. [Guía de uso y recuperación en inglés](docs/workspaces.en.md).

Las recomendaciones siguientes solo ajustan la visibilidad de módulos y son distintas de los espacios con datos independientes.

### Espacios de trabajo recomendados

Revisa y aplica la visibilidad local de Tareas y del temporizador por separado de la plantilla visual, conservando contenido y sesiones. [Guía](docs/workspace-presets.es-ES.md).

<a id="privacy"></a>

## Datos, privacidad y conexiones de red

**Recordatorio de copias:** El JSON de configuración y las instantáneas de Drive no incluyen Tareas, el temporizador, el bloc ni la cuenta atrás. Usa la [copia local completa](docs/complete-backup.es-ES.md) para los módulos guardados, o las exportaciones independientes. Los borradores sin guardar y las sesiones del temporizador no se pueden migrar. Las preferencias de relojes mundiales forman parte de los ajustes. Antes de desinstalar o borrar datos, guarda las copias necesarias siguiendo la [lista de migración en español](docs/migration.es-ES.md).

### Cambiar de navegador o dispositivo

Las copias de configuración no incluyen Tasks, Focus timer, Scratchpad ni Countdown. Antes de desinstalar o borrar datos, guarda una copia local completa o exportaciones independientes siguiendo la [lista de migración en español](docs/migration.es-ES.md).

La configuración, los accesos directos y las imágenes cargadas se guardan principalmente en `chrome.storage.local`. Los iconos de sitios usan una caché local en IndexedDB, y parte del estado de la interfaz se guarda en el almacenamiento local del navegador. La extensión no incluye scripts de analítica ni publicidad.

- **Búsqueda**: Escribir no envía el texto de búsqueda. Al enviar una búsqueda o abrir una URL, se visita el proveedor elegido o el sitio de destino.
- **Iconos de sitios**: Su descarga en línea está desactivada de forma predeterminada. Para activarla también debes conceder el permiso opcional `https://www.google.com/*` en el dispositivo actual. La extensión envía entonces los nombres de dominio al servicio de favicons de Google para obtener sus iconos. Los iconos válidos de la caché se pueden reutilizar sin conexión; la caché caduca actualmente a los siete días.
- **Tarjetas y fondos locales**: El contenido de tiempo, temas y películas, así como los fondos cargados, no depende de fuentes remotas.
- **Chrome Sync**: La configuración predeterminada lo mantiene desactivado. Al activarlo, los ajustes se comparten mediante `chrome.storage.sync`. Una instalación nueva puede leer y aplicar automáticamente una configuración de sincronización ya activada en la misma cuenta de Chrome.
- **Google Drive**: Requiere autorización de Google por separado. Conectar, actualizar la lista, crear copias, descargar, restaurar y eliminar instantáneas implica acceder a las API de Google. No hay copias automáticas programadas.

Priorizar el uso sin conexión significa que la página principal puede funcionar localmente. Al activar funciones en la nube o visitar un sitio, el servicio correspondiente recibe los datos necesarios para esa acción.

### Chrome Sync: ajustes ligeros

Sincroniza accesos directos y ajustes entre navegadores que usan la misma cuenta de Chrome, según la disponibilidad de la sincronización y sus cuotas de almacenamiento. Las imágenes incrustadas de fondos, carteles e iconos se omiten o se sustituyen por valores predeterminados en los datos sincronizados. Usa la exportación JSON o las instantáneas de Drive si necesitas incluir las imágenes.

Las URL duplicadas pueden tener posiciones independientes sin perder las coordenadas anteriores. Las copias con identidades usan el esquema 2 y requieren una versión actualizada para importarlas. Los clientes antiguos pueden eliminar estos campos; Chrome Sync conserva los datos locales y pide revisión si las copias son incompatibles. Consulta [posiciones independientes, compatibilidad y recuperación](docs/layout-identities.md).

### Google Drive: instantáneas manuales

- Conecta Google Drive desde Configuración y elige un nombre de equipo para las copias.
- Las instantáneas incluyen la configuración y las imágenes locales. Se guardan en la carpeta oculta `appDataFolder` de Drive, con el ámbito de autorización `drive.appdata`.
- Puedes consultar, descargar, restaurar o eliminar instantáneas por nombre de equipo. Tras una copia normal, la extensión intenta eliminar las más antiguas de ese equipo y conservar las 20 últimas.
- Cada instantánea tiene un límite de 25 MiB. Las que superan los 5 MiB requieren una confirmación adicional.
- Antes de restaurar desde Drive, la extensión intenta subir la configuración actual como instantánea de seguridad. Si falla, pregunta si quieres continuar. La restauración sustituye la configuración actual de este dispositivo.

Esta función depende de la API Chrome Identity, de una configuración OAuth válida y de la autorización de Google. Comprueba esa configuración en instalaciones de desarrollo o empaquetadas por tu cuenta. El uso local y la importación o exportación JSON no dependen de Drive.

### Permisos de la extensión

Los permisos declarados en [manifest.json](manifest.json) incluyen:

- `contextMenus`: revisión explícita del texto seleccionado en un borrador nuevo sin guardar.
- `storage` y `unlimitedStorage`: configuración e imágenes locales.
- `identity` y `https://www.googleapis.com/*`: autorización y copias opcionales en Google Drive.
- El permiso opcional `https://www.google.com/*`: descarga de iconos de sitios.
- El permiso opcional `https://*/*`: proveedores de modelos HTTPS elegidos por el usuario. En ejecución se solicita solo el host y puerto revisados; conceder acceso por sí solo no envía contenido.

## Idiomas de la documentación y de la interfaz

El README predeterminado está en [chino simplificado](README.md), con versiones en [inglés](README.en.md) y español.

La extensión incluye actualmente recursos de interfaz en chino simplificado (`_locales/zh_CN`) e inglés (`_locales/en`). Usa el idioma del navegador mediante `chrome.i18n`, con el inglés como alternativa predeterminada. El español solo está disponible en la documentación por ahora.

La fecha completa del reloj principal, incluido el orden de la fecha y los nombres del día y del mes, sigue una etiqueta de idioma explícita en los mensajes chinos o ingleses mostrados, con el mensaje predefinido de Chrome `@@ui_locale`, el idioma de la interfaz de Chrome, el idioma preferido del navegador y la configuración regional del entorno como alternativas si no está disponible o es inválido. Las etiquetas del día del año y de la semana ISO también usan el idioma de la interfaz. No cambian el formato de la hora ni los marcadores de fecha de las frases personalizadas. El texto de bienvenida recién generado se localiza; las frases guardadas o importadas (incluida la bienvenida anterior en inglés) no se traducen ni migran. Se conserva la validación existente, incluido el recorte de espacios y la bienvenida en inglés para cadenas vacías. Si falta el campo de frase, se usa el nuevo valor predeterminado localizado.

Los nombres de las categorías predeterminadas nuevas siguen el catálogo chino o inglés que Chrome selecciona realmente; otros idiomas o mensajes no disponibles usan el inglés. Se mantienen los ID, los iconos y el orden. Los nombres guardados o importados no cambian con el idioma de la interfaz, incluidos los que coinciden con los valores predeterminados anteriores y las categorías personalizadas. Si falta el campo de categorías o después de un restablecimiento explícito, se generan valores predeterminados localizados; una lista guardada vacía sigue vacía.

<a id="development"></a>

## Desarrollo y comprobaciones locales

El proyecto utiliza Manifest V3, JavaScript sin bibliotecas externas y CSS. No requiere instalar dependencias ni generar un paquete. Con Node.js instalado, ejecuta estos comandos desde la raíz del repositorio:

```bash
# Ejecutar todas las pruebas de regresión
node --test tests/*.test.js

# Comprobar la sintaxis JavaScript
for file in *.js shared/*.js tests/*.js tests/helpers/*.js assets/*.js; do
  node --check "$file" || exit 1
done

# Validar el manifiesto y los archivos JSON de idiomas
node -e 'const fs = require("node:fs"); for (const file of ["manifest.json", ...fs.readdirSync("_locales").map(locale => "_locales/" + locale + "/messages.json")]) JSON.parse(fs.readFileSync(file, "utf8")); console.log("JSON OK");'

git diff --check
```

Estas comprobaciones cubren regresiones de lógica, sintaxis JavaScript y validez de JSON; no sustituyen las pruebas en un navegador real. Antes de publicar, carga la extensión descomprimida y comprueba ambos idiomas de la interfaz, el uso del teclado, el arrastre, la edición entre pestañas, la restauración de copias y los flujos opcionales en línea. Consulta también la [lista de comprobación para publicar](docs/release-checklist.md).

### Crear y verificar un ZIP de la extensión

El desarrollo con la extensión descomprimida no requiere compilación. Para crear un ZIP sin conexión con solo los archivos de ejecución, usa Python 3.10+ (solo la biblioteca estándar) desde la raíz del repositorio:

```bash
python3 tools/package_extension.py --output dist/local-itab-current.zip
python3 tools/package_extension.py --verify dist/local-itab-current.zip
python3 -m unittest discover -s tests -p '*_test.py'
```

Los comandos anteriores usan explícitamente `dist/local-itab-current.zip`, ignorado por Git. Sin `--output`, el nombre usa la versión de `manifest.json`: `dist/local-itab-<versión>.zip`. Nunca se sobrescriben archivos existentes; usa `--output /path/to/new-package.zip` para otro destino. Las salidas dentro del repositorio deben estar en `dist/`. Los archivos históricos `release/*.zip` se conservan y no se usan para generar el paquete actual.

La lista explícita incluye los módulos compartidos, ambos idiomas de la interfaz y los iconos utilizados. La comprobación falla si falta un archivo de la lista o una referencia local de script/link/image en HTML, `url()`/`@import` en CSS o entradas/iconos del manifest. Añade las dependencias nuevas a `RUNTIME_FILES` en la herramienta; las rutas generadas por JavaScript y las importaciones dinámicas aún necesitan revisión manual. Se excluyen pruebas, documentación, capturas, herramientas, archivos fuera de la lista y paquetes antiguos. El ZIP usa rutas ordenadas, fechas fijas y bytes sin compresión para ser reproducible.

El comando muestra la revisión Git y el estado de los cambios locales (o indica que no están disponibles en una descarga del código), el número de archivos y el SHA256 del ZIP. `--verify` compara el ZIP con los bytes del código actual y sus metadatos canónicos; un paquete de otra revisión puede fallar. Esto verifica el empaquetado, no las pruebas en el navegador ni la aprobación de publicación. Antes de subirlo, extrae el nuevo ZIP en otro directorio, cárgalo en Chrome y completa la [lista de publicación](docs/release-checklist.md). El empaquetado no cambia la versión del manifest ni publica la extensión.

**Política de commits y publicaciones:** Prepara un commit completo por función o corrección, aumenta en uno el componente de parche de `manifest.json` antes del commit y envía inmediatamente ese único commit versionado a `master`. GitHub Actions solo se ejecuta para pushes a master en este repositorio público. Tras superar las pruebas, empaqueta el SHA exacto del push y crea el tag, Release, ZIP de ejecución y sumas de verificación correspondientes. Rechaza una versión que ya apunte a otro SHA y nunca sobrescribe archivos publicados. El hash abreviado de un paquete de prueba sirve para rastrear el código, no como versión de la extensión. `master` y GitHub Releases pueden adelantarse a la aprobación de la tienda. Los envíos a Chrome Web Store siguen limitados a una versión consolidada por día natural UTC+08, solo con cambios nuevos probados y ninguna versión en revisión; de lo contrario, se omite el envío. CI no crea commits para aumentar versiones ni envía paquetes a la tienda. No se garantiza disponibilidad diaria ni plazos de revisión. Cada versión requiere `docs/releases/<versión>.md` con cambios reales, correcciones, advertencias y un resumen en inglés; los cambios aparecen antes de la instalación. Consulta el [flujo de publicación y recuperación](docs/github-releases.md).

### Estructura del código

- `newtab.html` / `newtab.css` / `newtab.js`: interfaz e interacciones de la nueva pestaña.
- `options.html` / `options.css` / `options.js`: configuración y gestión de datos.
- `storage.js`: almacenamiento local, validación, importación, exportación y Chrome Sync.
- `drive-backup.js`: instantáneas de copia de seguridad en Google Drive.
- `favicon-cache.js`: caché de iconos de sitios.
- `shared/`: lógica compartida para plantillas de búsqueda y diálogos.
- `_locales/`: traducciones de la interfaz; `assets/`: iconos y capturas; `tests/`: pruebas locales de regresión.

### Versión y actualizaciones

Ajustes → Privacidad → Versión y actualizaciones muestra la versión instalada y permite consultar manualmente la última versión publicada en GitHub. La consulta automática es opcional, como máximo una vez cada 24 horas al usar la nueva pestaña, con avisos discretos y la posibilidad de ignorar una versión. Está desactivada por defecto; las consultas explícitas conectan con GitHub, que recibe la dirección IP y datos normales de conexión, sin marcadores, tareas ni ajustes. No instala archivos ni recarga la extensión. [Guía y límites de verificación](docs/version-updates.md).

Antes de actualizar, los accesos de esta sección llevan a los apartados existentes de exportación de ajustes y de cuenta atrás sin salir de Ajustes, guardar borradores ni descargar archivos. Las tareas y el bloc de notas se exportan desde sus tarjetas de nueva pestaña; se indican las rutas exactas. Las preferencias guardadas de concentración se migran con la copia local completa; las sesiones no se pueden migrar.


**Vista previa de origen no disponible:** al continuar una pregunta desde la colección, la vista previa inválida ofrece cargar las fuentes guardadas más recientes. Las fuentes recargadas quedan sin seleccionar para revisarlas de nuevo; la vista previa anterior no cambia ni vuelve a habilitarse. Se conservan la pregunta, los fragmentos temporales y la respuesta anterior. Reemplazar selecciones o ediciones de fuentes guardadas requiere confirmación; cancelar o fallar la lectura las conserva. [Comportamiento y límites de verificación](docs/ai-context-source-recovery.md).

## Licencia

La documentación existente identifica la licencia como MIT. El repositorio todavía no incluye un archivo `LICENSE` independiente.
