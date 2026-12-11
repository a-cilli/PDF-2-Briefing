# Briefing File

## Español

Herramienta para convertir un catálogo en PDF en una tabla de productos, revisarla, resolver los productos con varias coincidencias en el feed, capturar sus imágenes y exportar todo en el formato de briefing.

---

### ⚠️ Aviso importante

Este proyecto **no es un producto de iPaper**. iPaper no se hace responsable de su uso, mantenimiento, funcionamiento ni de los resultados que produzca.

- El código se entrega tal cual.
- Es responsabilidad de quien lo use **ejecutarlo, modificarlo, agregarle funciones y depurarlo**.
- Revisa que el uso que le des cumpla con los términos de las páginas y fuentes de datos que consulta.

---

### Requisitos

**Programas**

- Visual Studio Code (VS Code)
- Python 3.12 o más reciente
- Google Chrome o Microsoft Edge

**Extensiones de VS Code**

- Python (de Microsoft)
- Live Server (de Ritwick Dey)

---

### Instalación

Esto se hace **una sola vez** en cada computadora. Si ya tienes algo de la lista, sáltate su paso.

#### 1. VS Code

1. Entra a **code.visualstudio.com** y descarga la versión para tu sistema.
2. Instálalo:
   - **Windows:** ejecuta el instalador con las opciones por defecto.
   - **Mac:** abre el archivo descargado y arrastra **Visual Studio Code** a la carpeta **Aplicaciones**.

#### 2. Python

1. Entra a **python.org/downloads** y descarga la última versión.
2. Instálalo:
   - **Windows:** en la primera pantalla, marca **Add python.exe to PATH** y haz clic en **Install Now**.
   - **Mac:** abre el archivo `.pkg` descargado y sigue los pasos con las opciones por defecto.
3. **Solo en Mac: instala los certificados de Python.** Sin ellos, el servidor del feed no puede descargar el feed y muestra un error `CERTIFICATE_VERIFY_FAILED`. Abre la terminal de VS Code (Windows: menú **Terminal → New Terminal** o **Ctrl + &#96;**; Mac: menú **Terminal → New Terminal** en la barra de arriba de la pantalla, o **Ctrl + &#96;**) y ejecuta esto, cambiando `3.15` por la versión que instalaste:

   ```
   /Applications/Python\ 3.15/Install\ Certificates.command
   ```

   Espera a que termine. Hazlo una vez por cada versión de Python que instales. Si dice "No such file or directory", ejecuta `ls /Applications | grep -i python` para ver el nombre exacto de la carpeta. También puedes abrir esa carpeta en Finder y hacer doble clic en **Install Certificates.command**.

#### 3. Chrome o Edge

La captura de imágenes solo funciona en estos dos navegadores. Descarga Chrome desde **google.com/chrome**. Edge viene con Windows.

#### 4. Extensiones de VS Code

1. Abre VS Code y haz clic en el ícono de **Extensiones** en la barra izquierda (**Ctrl + Shift + X** en Windows, **Cmd + Shift + X** en Mac).
2. Busca **Python** e instala la publicada por **Microsoft**.
3. Busca **Live Server** e instala la publicada por **Ritwick Dey**.

#### 5. Comprobar que Python funciona

Abre la terminal de VS Code (Windows: menú **Terminal → New Terminal** o **Ctrl + &#96;**; Mac: menú **Terminal → New Terminal** en la barra de arriba de la pantalla, o **Ctrl + &#96;**) y ejecuta:

| Windows | Mac |
|---|---|
| `py --version` | `python3 --version` |

Debe aparecer `Python 3.12` o una versión más reciente. Si aparece un error, ver [Si algo falla](#si-algo-falla).

#### 6. Descargar el proyecto

1. Entra a **https://github.com/a-cilli/PDF-2-Briefing**.
2. Haz clic en el botón verde **Code** y luego en **Download ZIP**. Se descarga `PDF-2-Briefing-main.zip`.
3. Descomprímelo:
   - **Windows:** haz clic derecho sobre el archivo ZIP, elige **Extraer todo** y luego **Extraer**.
   - **Mac:** haz doble clic sobre el archivo ZIP.
4. Mueve la carpeta `PDF-2-Briefing-main` a un lugar fácil de encontrar y donde no la borres, como **Documentos** o el **Escritorio**. No la dejes en **Descargas**.

Para tener una versión nueva del proyecto, repite estos pasos y usa la carpeta nueva.

---

### Cómo ejecutarla

Haz esto **cada vez** que quieras usar la aplicación.

Dos cosas tienen que funcionar al mismo tiempo:

- El **servidor del feed** (Python), en **http://127.0.0.1:8000**. Descarga el feed de productos.
- La **aplicación** (Live Server), normalmente en **http://127.0.0.1:5500**.

#### Paso 1: abrir la carpeta del proyecto

En VS Code, ve a **File → Open Folder** (Archivo → Abrir carpeta) y elige la carpeta `PDF-2-Briefing-main` que descargaste (ver [Descargar el proyecto](#6-descargar-el-proyecto)). Es la carpeta que contiene `index.html` y `feed_server.py`.

#### Paso 2: iniciar el servidor del feed

1. Abre la terminal de VS Code (Windows: menú **Terminal → New Terminal** o **Ctrl + &#96;**; Mac: menú **Terminal → New Terminal** en la barra de arriba de la pantalla, o **Ctrl + &#96;**). Se abre dentro de la carpeta del proyecto.
2. Ejecuta:

   | Windows | Mac |
   |---|---|
   | `py feed_server.py` | `python3 feed_server.py` |

3. Debe aparecer `Servidor en http://127.0.0.1:8000`.
4. **Deja esta terminal abierta.** Si la cierras, se detiene el feed.

La primera carga tarda uno o dos minutos. Mientras tanto puedes seguir con el paso 3: la aplicación espera al feed. Para revisarlo, abre **http://127.0.0.1:8000/status**. Cuando aparezca `"loaded": true`, el feed está listo.

#### Paso 3: abrir la aplicación con Live Server

1. En el panel de archivos de VS Code, a la izquierda, haz clic derecho sobre **index.html** y elige **Open with Live Server** (Abrir con Live Server).
2. El navegador abre la aplicación. Si se abre en un navegador que no es Chrome ni Edge, copia la dirección en Chrome o Edge.

No hagas doble clic en `index.html`. La aplicación solo funciona si la abre Live Server.

#### Para detener todo

- En la terminal del servidor del feed, presiona **Ctrl + C** (también **Ctrl** en Mac, no Cmd).
- Para detener Live Server, haz clic en **Port: 5500** en la barra inferior de VS Code.

Si cambias `feed_server.py`, detén el servidor y vuelve a iniciarlo.

#### Si algo falla

**`py` o `python3` "no se reconoce como un comando" o "command not found".**
Cierra VS Code por completo y vuelve a abrirlo. En Windows, prueba `python` en lugar de `py`. Si sigue fallando, vuelve a instalar Python: en Windows, marca **Add python.exe to PATH**.

**Windows: `python` abre la Microsoft Store o dice "Python was not found".**
Usa `py feed_server.py`. Para quitar ese atajo, ve a **Configuración → Aplicaciones → Configuración avanzada de aplicaciones → Alias de ejecución de aplicaciones** y desactiva `python.exe` y `python3.exe`.

**Mac: la terminal muestra `CERTIFICATE_VERIFY_FAILED`.**
La línea completa se ve así:

```
Error al cargar el feed: <urlopen error [SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed: unable to get local issuer certificate (_ssl.c:...)>
```

El feed nunca termina de cargar, porque los certificados de Python no están instalados (paso 3 de [Python](#2-python)). Para solucionarlo:

1. Presiona **Ctrl + C** para detener el servidor.
2. Ejecuta esto, cambiando `3.15` por tu versión de Python:

   ```
   /Applications/Python\ 3.15/Install\ Certificates.command
   ```

3. Vuelve a ejecutar `python3 feed_server.py`.

Repítelo cada vez que instales una versión nueva de Python.

**`can't open file ... feed_server.py: No such file or directory`.**
La terminal no está en la carpeta del proyecto. Abre la carpeta con **File → Open Folder** y abre una terminal nueva.

**`Address already in use` (Mac) o `WinError 10048` (Windows).**
El servidor del feed ya está funcionando en otra terminal. Usa esa, o presiona **Ctrl + C** ahí y vuelve a iniciarlo.

**No aparece la opción "Open with Live Server".**
La extensión Live Server no está instalada. Instálala (ver [Extensiones de VS Code](#4-extensiones-de-vs-code)) y vuelve a abrir VS Code.

**La aplicación dice "Esperando el servidor del feed…".**
El servidor del feed no está funcionando. Inícialo (paso 2).

---

### Qué puede hacer

#### 1. Subir un PDF

La pantalla de inicio tiene dos botones debajo de la pastilla de estado del feed: **Proyecto nuevo** (elegido por defecto) y **Continuar un proyecto**. Para un proyecto nuevo, arrastra el PDF del catálogo a la caja, o haz clic para elegirlo. La aplicación lee cada página y busca los códigos de 6 dígitos. Para retomar un trabajo guardado, ver [17. Guardar y continuar un proyecto](#17-guardar-y-continuar-un-proyecto).

Cuando termina de leer el PDF, la pantalla muestra **"PDF listo. Esperando el feed…"** hasta que el servidor del feed esté listo. Luego aparece la tabla. Si el servidor está apagado, el mensaje cambia a **"Esperando el servidor del feed…"** y la aplicación sigue revisando cada segundo.

El PDF se lee en tu computadora. No se sube a ningún servidor.

#### 2. Revisar la tabla

Cada fila es un producto. Las columnas son:

| Columna | Qué muestra |
|---|---|
| **Activo** | Casilla para incluir o excluir la fila |
| **#** | Número de fila. Al hacer clic, muestra el producto en la vista previa del PDF |
| **SKU** | Código de 6 dígitos del PDF |
| **ID en feed** | El ID del feed elegido para la fila |
| **Título** | Nombre que se encontró en el PDF |
| **Nombre en feed** | Nombre del producto según el feed |
| **Precio original / final** | Precios encontrados en el PDF |
| **URL** | Enlace del producto en el feed |
| **Página** | Página del PDF donde aparece |

Los productos que aparecen en varias páginas tienen una fila por página.

#### 3. Entender los colores

| Color de la fila | Significado |
|---|---|
| **Amarillo** | No se encontró el título en el PDF |
| **Barra roja a la izquierda** | Solo se encontró el código, sin título ni precio |
| **Naranja** | Multimatch sin elegir (varios IDs del feed coinciden) |
| **Azul claro** | Multimatch con una elección hecha |
| **Lila** | Fila manual (agregada por ti) |
| **Verde azulado** | Fila manual encontrada en el feed |
| **Coral** | Fila manual que no se encontró en el feed |
| **Gris tachado** | Fila desactivada. No se exporta |

Las filas normales alternan dos tonos de azul o verde por página.

#### 4. Vista previa del PDF

A la izquierda aparecen las páginas del catálogo. Cada código encontrado tiene un recuadro con su número de fila arriba a la derecha. El color indica el estado: azul = ok, amarillo = sin título, naranja = varios resultados, gris = no está en el feed, morado = producto manual que dibujaste (ver la sección 6).

- **Haz clic en el número de una fila** para desplazar la vista previa a ese producto.
- **Haz clic en un recuadro** para desplazar la tabla a esa fila.
- **Arrastra la línea gris** entre la vista previa y la tabla para cambiar su tamaño. El ancho mínimo es 154 px.
- **Colapsar la vista previa:** arrastra la línea a menos de 154 px. La vista previa se pinta de rojo mientras arrastras. Al soltar se colapsa en una columna de 20 px. Haz clic en **›**, arriba de esa columna, para abrirla otra vez a 154 px. El estado colapsado no se guarda; al recargar vuelve a abrirse.

#### 5. Editar y botones

- **Doble clic** en el título para cambiarlo. Enter guarda, Escape cancela.
- **Botón de copiar** al pasar el mouse sobre el título o el nombre del feed.
- **Botón de pegar** al lado del de copiar, en la columna **Título**. Reemplaza el título por el texto del portapapeles (los saltos de línea pasan a ser espacios). La primera vez el navegador puede pedir permiso para leer el portapapeles.
- **Botón de leer del PDF** (marco punteado con una T), a la izquierda del de pegar en la columna **Título**. Abre la vista previa en esa fila y pinta su borde de azul. Hasta que dibujes o canceles, el recuadro numerado de la fila en el PDF y su fila en la tabla laten despacio, para que veas a qué fila irá el texto. Arrastra un rectángulo sobre el texto que quieras: al soltar, ese texto reemplaza el título. Las palabras que el rectángulo corta por la mitad no se incluyen, y las palabras partidas con guion al final de una línea se unen. **Esc** cancela. Si el texto es parte de una imagen, no se encuentra nada y un mensaje lo indica.
- **Botón de enlace** al pasar el mouse sobre la URL. Abre la página del producto en una pestaña nueva, sin el querystring. El UTM nunca se incluye.
- En las filas manuales también puedes editar el SKU y la página.

#### 6. Agregar productos manuales

Hay dos formas.

**Desde la tabla (línea +)**

1. Pasa el mouse entre dos filas. Aparecerá un **signo +**.
2. Haz clic. Se crea una fila lila debajo de la fila de arriba.
3. Haz doble clic en el SKU y escribe el código. Escribe el título si lo conoces.

La fila nueva toma la página de la fila de arriba y no tiene posición en el PDF.

**Dibujando en el PDF**

1. Pasa el mouse sobre la vista previa del PDF. Aparece un botón **Dibujar** arriba a la derecha. Haz clic: se pinta de morado y dice **Terminar**.
2. Arrastra un rectángulo sobre el producto en cualquier página. Queda en la página en **morado**, con su número de fila.
3. Se crea una fila manual en esa página, colocada en la tabla según su posición: de arriba a abajo y, entre los códigos de la misma línea, de izquierda a derecha. Se abre su celda SKU para que escribas el código.
4. Puedes dibujar varios seguidos. Haz clic en **Terminar** o pulsa **Esc** para dejar de dibujar.

El rectángulo se guarda en el JSON del proyecto (sección 17).

**Para los dos tipos**

Cambia la página con doble clic en la columna Página. En una fila dibujada eso quita su rectángulo, porque era de la página anterior. Para eliminar una fila manual, usa el ícono de **papelera**; también quita el rectángulo.

#### 7. Revisar productos manuales contra el feed

Haz clic en **Herramientas** y luego en **Buscar manuales en feed**. Las filas manuales se pintan de verde azulado si están en el feed, o de coral si no.

Puedes escribir el SKU de dos formas:

- **Código de 6 dígitos**, por ejemplo `421804`.
- **ID completo**, por ejemplo `pm-4218043`, tal como aparece en el feed.

#### 8. Multimatch: resolver productos con varias coincidencias

Cuando el código de 6 dígitos del PDF aparece en más de un ID del feed, la fila no puede elegir uno sola. La aplicación busca el código **en cualquier parte del ID del feed**. Por ejemplo, `409062` coincide con `pm-4090623`, `pr-3409062-1` y `pr-3409062-2`.

- **Una sola coincidencia:** la fila se llena automáticamente, como antes.
- **Varias coincidencias:** la columna ID muestra **Elegir (N)**, donde N es el número de opciones, y la fila se pinta de naranja.

**Elegir dentro de la fila**

1. Haz clic en **Elegir (N)**. Se abre una mini tabla debajo de la fila. Su primera línea muestra el código y el título del PDF, y cada línea siguiente es una opción del feed, con su ID, título, número y página.
2. Haz clic en **Elegir** en la opción que quieras. La fila toma ese ID, nombre, URL e imágenes, la mini tabla se cierra y la fila se pinta de azul claro.
3. Para cambiar una elección después, pasa el mouse sobre el ID o el nombre de la fila y haz clic en el ícono de cambiar.

**Elegir en lote**

Haz clic en **Selección de multimatch** en **Herramientas**. Ver la sección 9.

#### 9. Selección de multimatch (ventana de selección)

Una ventana grande que lista todas las filas con multimatch y permite resolverlas rápido.

- **Columna izquierda:** cada fila con multimatch, con su SKU del PDF, su ID y nombre elegidos (si ya hay elección) y una etiqueta de estado. Haz clic en una fila para abrirla.
- **Badges:** **Multimatch sin elegir** y **Multimatch elegido** filtran la columna izquierda. Ambos empiezan activos. Haz clic en uno para ocultar o mostrar ese grupo.
- **Arriba: "Elegir en … (N)" y dos botones** eligen en bloque. Actúan sobre las filas que muestran los badges, y el texto indica cuáles y cuántas:
  - Los dos badges activos: todas las filas con multimatch. Las ya elegidas también cambian.
  - Solo **Multimatch sin elegir**: solo las filas sin elegir.
  - Solo **Multimatch elegido**: solo las filas ya elegidas.

  | Botón | Elige, en cada fila | Ejemplo para `882091` |
  |---|---|---|
  | **pm-{código}#** | La opción `pm-` + 7 dígitos que contienen el código del PDF | `pm-8820913` |
  | **1ª pr-{código}#-#** | La **primera** opción (en el orden de la lista) `pr-` + 7 dígitos que contienen el código + `-número` | `pr-8820912-1` |

  El dígito extra puede ir antes o después del código (`pr-3409062-1` cuenta para `409062`). Las filas sin ese tipo de opción quedan como estaban. Un botón se deshabilita si ninguna fila visible tiene ese tipo de opción. La línea de estado indica cuántas filas se llenaron y cuántas se saltaron.

  Ejemplo: con los dos badges activos, haz clic en **pm-{código}#**. Luego desactiva **Multimatch elegido** y haz clic en **1ª pr-{código}#-#**: solo las filas que no tenían opción `pm-` reciben una `pr-`.
- **Centro, tabla de arriba:** el dato del PDF de la fila actual, con el SKU resaltado.
- **Centro, tabla de abajo:** todas las opciones del feed, con el SKU del PDF resaltado en las columnas ID y SKU. Haz clic en **Elegir** para elegir una opción para esta fila. La ventana pasa a la siguiente fila visible.

**Teclado**

| Tecla | Acción |
|---|---|
| **1** a **9** | Elige esa opción para la fila actual |
| **↑ ↓** | Resalta otra opción |
| **← →** | Pasa a la fila anterior o siguiente |
| **Esc** | Cierra la ventana |

#### 10. Imágenes

Cada producto con ID en el feed tiene un botón de imagen al inicio de su fila. Haz clic para abrir sus imágenes debajo de la fila. Haz clic en una imagen para activarla o desactivarla.

- **Activa:** se ve a color y se incluye en la captura.
- **Inactiva:** blanco y negro con borde rojo, y no se captura.

Arrastra la barra gris debajo de las imágenes para cambiar su alto.

Abre **Herramientas** y haz clic en la pastilla **Imágenes**, a la izquierda (ver la sección 12). Su panel tiene estos botones:

| Botón | Qué hace |
|---|---|
| **Activar todas** | Activa todas las imágenes de todos los productos |
| **Desactivar todas** | Desactiva todas las imágenes de todos los productos |
| **Solo la 1ª** | Deja activa solo la primera imagen de cada producto |
| **Solo la 2ª** | Deja activa solo la segunda imagen. Los productos con una sola imagen quedan sin ninguna activa |
| **Capturar y descargar ZIP** | Captura las imágenes activas y descarga un ZIP |
| **Modo selección de fotos** | Abre una ventana para revisar producto por producto |

##### Modo selección de fotos

- La lista de la izquierda muestra cada producto con ID en el feed. Haz clic en una fila para abrirla.
- Haz clic en una imagen, o presiona su número, para activarla o desactivarla.
- **← →** cambian de producto. **1 a 9** activan o desactivan la imagen correspondiente. **Esc** cierra la ventana.
- **Activar todas**, **Desactivar todas**, **Solo la 1ª** y **Solo la 2ª** dentro de esta ventana solo afectan al producto actual.

##### Capturar y descargar ZIP

Este botón no descarga las imágenes originales del feed. Toma una captura de cada imagen activa tal como se ve en pantalla y guarda las capturas en un ZIP.

1. Haz clic en **Capturar y descargar ZIP**.
2. Chrome muestra un aviso para compartir pantalla. Confirma con **Compartir**. Solo se pide una vez por captura.
3. La pantalla se oscurece y cada imagen aparece sola, lo más grande que cabe en la ventana, con el progreso arriba a la izquierda.
4. El navegador descarga **Imagenes Briefing.zip** con archivos llamados solo con el ID del feed, por ejemplo `pm-4218043.png`.

Si un producto tiene más de una imagen activa, solo se incluye la primera (tendrían el mismo nombre). Usa **Solo la 1ª** o **Solo la 2ª** para elegir cuál.

Ten en cuenta:

- **No cambies de pestaña ni minimices la ventana** durante la captura.
- **El tamaño depende de tu ventana.** Maximiza el navegador para mejores resultados.
- **Si detienes el uso compartido** desde la barra de Chrome, el ZIP incluye solo las imágenes capturadas hasta ese momento y `errores.txt` indica que se detuvo.
- Las imágenes que no se pudieron capturar aparecen en `errores.txt`.

#### 11. Enlaces, botones de copiar y UTM

- **Botón de copiar:** pasa el mouse sobre un título o nombre del feed.
- **Botón de pegar:** pasa el mouse sobre un título. Reemplaza el título por el texto del portapapeles.
- **Botón de leer del PDF:** pasa el mouse sobre un título. Dibuja un rectángulo en el PDF y su texto reemplaza el título (ver la sección 5).
- **Botón de enlace:** pasa el mouse sobre una URL. Abre la página del producto en una pestaña nueva, sin el querystring.
- **UTM:** escríbelo en el campo **UTM** de la barra de herramientas, por ejemplo `utm_source=ig`. Se agrega a cada URL en naranja y se incluye en la exportación a Excel. La URL guardada no cambia.

Si escribes `?utm_source=ig`, la aplicación quita el signo de pregunta automáticamente.

#### 12. Barra de herramientas, filtros y columnas

Haz clic en **Herramientas** en la barra superior para mostrar u ocultar la barra de herramientas. Es una sola línea:

- **Izquierda, tres pastillas:** **Filtrar filas**, **Filtrar columnas** e **Imágenes**. Cada una abre o cierra su propio panel debajo de la barra, y puede haber varios abiertos. La pastilla abierta se ve en color y su flecha apunta hacia arriba. Todas empiezan cerradas.
- **Derecha, las acciones:** el campo **UTM**, **Buscar manuales en feed**, **Selección de multimatch**, **Crear secciones** y **Exportar Excel**. En una ventana angosta pasan a una segunda línea.

**Filtrar filas:** los filtros muestran solo las filas que elijas: totales, activas, manuales, sin título, sin match, en feed o fuera de feed, y los dos grupos de multimatch. Los filtros solo ocultan filas; nunca borran nada.

**Filtrar columnas:** ocultar una columna solo cambia la vista. El archivo de Excel no se ve afectado. **Mostrar todas** las vuelve a mostrar.

Un **punto** en **Filtrar filas** o **Filtrar columnas** indica que hay un filtro de filas activo o una columna oculta, así lo ves aunque el panel esté cerrado.

#### 13. Exportar a Excel

1. Haz clic en **Exportar Excel**.
2. Elige qué columnas incluir: **SKU** (siempre), **Título**, **Capítulo** y **Link**.
3. Elige qué filas incluir con las dos pills al lado del botón: **Productos con match** (activa por defecto) y **Productos fallidos** (desactivada por defecto). Ver [Productos con match y productos fallidos](#productos-con-match-y-productos-fallidos).
4. Haz clic en **Descargar Excel**.

**Capítulo** (`section`) usa la sección de Horizon escrita para la página del producto en **Crear secciones**. Si esa página no tiene sección, se exporta el número de página.

##### Crear secciones

El botón **Crear secciones** está al lado de **Exportar Excel**. Abre una ventana con una fila por página del PDF:

- **Página:** número de página, de la 1 a la última. No se puede editar.
- **Sección en Horizon:** vacía por defecto. Haz clic en una celda y escribe. **Enter** o **↓ ↑** cambian de celda.
- **Rellenar hacia abajo:** pasa el mouse sobre una celda para ver un cuadrito en la esquina inferior derecha. Arrástralo hacia abajo para copiar ese valor en las celdas de abajo, como en Excel.

Los valores se guardan solo en memoria (no en el navegador). Se borran al cargar otro PDF o al recargar la página.

El archivo siempre tiene tres columnas al final (antes de **observaciones**, si está): **splash_type**, **cta_type** y **packshot_type**. Sus celdas empiezan vacías y cada una tiene un desplegable en Excel: haz clic en la celda y usa la flecha para elegir un valor. Excel rechaza los valores que no están en la lista.

##### Productos con match y productos fallidos

Todo se descarga en un solo archivo, **Briefing File.xlsx**. Las dos pills al lado de **Descargar Excel** eligen qué filas entran, en el orden de la tabla:

- **Productos con match** (activa por defecto): filas activas con ID en el feed, con el rayado blanco y gris de siempre.
- **Productos fallidos** (desactivada por defecto): cada fila desactivada o sin ID en el feed. `product_id` usa el código del PDF cuando lo hay. Cada fila se rellena con el color de su motivo y una última columna, **observaciones**, lo explica. La columna solo aparece con esta pill activa.

| Color | Motivo |
|---|---|
| Rojo | El código no está en el feed |
| Amarillo | Fila multimatch sin producto elegido |
| Morado | Fila manual cuyo código no está en el feed |
| Azul | Fila manual cuya revisión en el feed aún no se hizo |
| Naranja | Falló la consulta al feed |
| Rosa | Sin código, o con el marcador `XXXXXX` |
| Gris | La fila está desactivada |

Cada color tiene un tono claro (donde la fila sería blanca) y uno más oscuro (donde sería gris), así las filas contiguas se distinguen fácilmente. Con las dos pills desactivadas, el botón queda deshabilitado. La elección de pills se guarda en el navegador (localStorage) y se mantiene al recargar.

#### 14. Revisar producto en feed

Haz clic en **Revisar producto en feed** en la pantalla de inicio o en la barra superior. Se abre una página de búsqueda en **http://127.0.0.1:8000/feed-check**.

- Escribe cualquier parte de un ID, por ejemplo `7090212`, o palabras del título del producto, por ejemplo `sofá naomi`. Primero aparecen los productos cuyo ID contiene el texto y luego los productos cuyo título contiene todas las palabras, en cualquier orden. No importan las mayúsculas ni los acentos, y las partes coincidentes se resaltan.
- La pastilla de estado arriba a la derecha indica si el servidor del feed está listo.
- **← Volver a Briefing File** regresa a la aplicación.

#### 15. Ayuda

Haz clic en el botón **?** para abrir la ventana de ayuda. Tiene 16 páginas con ejemplos visuales de botones, filas y ventanas.

- El botón **?** está en la pantalla de inicio (arriba a la derecha) y en la barra superior.
- **EN** y **ES** en la parte superior cambian el idioma. La elección se guarda en el navegador. El inglés es el idioma por defecto.
- **Anterior** y **Siguiente** cambian de página, o usa las flechas del teclado. **Esc** cierra la ventana.

#### 16. Empezar con otro PDF

Actualiza la página (F5 o Ctrl + R). El trabajo del PDF anterior se pierde si no lo guardaste con **Exportar JSON** (ver la sección siguiente), así que guárdalo antes.

#### 17. Guardar y continuar un proyecto

**Guardar:** haz clic en **Exportar JSON** en la barra superior, al lado de la pastilla de estado del feed. Descarga **`<nombre del PDF> - proyecto.json`** con todos los cambios que hiciste en los datos:

- Filas desactivadas
- Títulos editados
- URLs editadas
- El producto elegido en cada fila multimatch
- Filas manuales: su posición, código, título, página y el producto del feed con el que coincidían
- En las filas manuales dibujadas en el PDF, su rectángulo como `coords` (página, y x, y, ancho, alto en puntos del PDF desde la esquina superior izquierda de la página):

  ```json
  "coords": { "page": 18, "x": 120.5, "y": 260.1, "width": 80, "height": 55.3 }
  ```

  Las filas manuales creadas con la línea **+** no tienen `coords`.
- Qué imágenes están elegidas (por número de imagen), en las filas donde alguna está apagada
- El UTM, los valores de **Crear secciones** y las opciones agregadas en **Ajustes adicionales**

La configuración de la vista (filtros, columnas ocultas, paneles abiertos) no se guarda.

**Continuar:** en la pantalla de inicio, haz clic en **Continuar un proyecto**. La caja se divide en dos: suelta el **PDF original** en la mitad izquierda y el **JSON** en la derecha. Con los dos cargados, el proyecto se abre:

1. El PDF se vuelve a leer y el feed se vuelve a consultar, así que los datos del feed (nombres, links, imágenes) están al día.
2. Tus cambios guardados se aplican encima. Las filas manuales que se habían revisado en el feed se vuelven a revisar. Los rectángulos dibujados vuelven a aparecer en morado.
3. Se agregan las opciones de **Ajustes adicionales** que este navegador todavía no tiene.

El PDF tiene que ser el mismo archivo: mismo nombre, mismo número de páginas y los mismos productos en el mismo orden. Si no lo es, no se carga nada y un error dice qué es distinto. Cambia cualquiera de los dos archivos para intentar de nuevo.

Si el feed cambió desde que guardaste, un mensaje lista lo que no se pudo aplicar. Por ejemplo, un producto elegido de multimatch que ya no está en el feed, una fila manual que ahora coincide con otro producto, o una fila cuyo número de imágenes cambió. La lista completa está en la consola del navegador (F12).

---

### Preguntas frecuentes

**La pantalla dice "Esperando el feed…" y no cambia.**
El servidor del feed no está corriendo o todavía carga. Revisa la terminal y **http://127.0.0.1:8000/status**. Si reportó un error, reinicia `feed_server.py`.

**Una fila dice "feed no disponible".**
No se alcanza el servidor del feed. Inicia `feed_server.py` y recarga.

**Una fila dice "Elegir (N)" y esperaba una sola coincidencia.**
El código aparece dentro de más de un ID del feed. Abre la fila, compara las opciones y haz clic en **Elegir** en la correcta, o usa **Selección de multimatch** para resolver varias filas a la vez.

**Cambié `feed_server.py` pero los resultados no cambian.**
Reinicia el servidor del feed. Los cambios en el servidor solo se aplican después de reiniciar.

**La consola muestra errores 404 con rutas como `js/ui/ui/table.js` o `js/ui/state.js`.**
Un módulo dentro de `js/ui/` importa con una ruta incorrecta. Los imports de archivos fuera de `ui/` (por ejemplo `state.js`, `config.js`, `utils.js`, `feed/`, `export/`) deben empezar con `../` cuando el archivo está dentro de `ui/`.

**La consola muestra "A listener indicated an asynchronous response…".**
Viene de una extensión del navegador, no de la aplicación. Se puede ignorar.

**La aplicación se ve sin estilos o no responde.**
Asegúrate de abrirla con Live Server, no con doble clic.

**Después de una actualización, algo se ve o funciona como la versión anterior.**
El navegador usa archivos guardados en caché. Recarga con **Ctrl + F5**. Si cambias `styles.css`, sube también el número de `styles.css?v=…` en `index.html`.

**Los datos del feed están viejos.**
El servidor actualiza el feed cada 24 horas. Para forzar la actualización, reinicia `feed_server.py`.

**No aparece el aviso para compartir pantalla al capturar.**
Usa Chrome o Edge actualizados (versión 120 o más reciente).

**Las imágenes capturadas salen más chicas que las originales.**
La captura usa el tamaño que se ve en pantalla. Maximiza la ventana. La captura de pantalla no puede devolver la resolución original del feed.

**El botón ? no abre nada.**
Revisa que `js/main.js` llame a `initHelp()`. Presiona F12, busca errores en rojo en la pestaña Console y recarga.

---

### Mantenimiento y cambios

Este proyecto se entrega sin soporte oficial.

**Estructura del proyecto:**

```
PDF-2-Briefing-main/
├── feed_server.py      ← servidor del feed (puerto 8000): búsqueda, estado y página de revisión
├── feed-check.html     ← página "Revisar producto en feed"
├── index.html          ← la aplicación
├── styles.css          ← estilos
├── README.md           ← este archivo
└── js/                 ← lógica de la aplicación
    ├── main.js         ← punto de entrada
    ├── state.js        ← estado compartido
    ├── config.js       ← constantes y anchos de columna
    ├── utils.js
    ├── feed/           ← lookup.js, status.js, manual.js
    ├── pdf/            ← reader.js, card.js, layout.js
    ├── export/         ← excel.js, options.js
    ├── project/        ← save.js, restore.js (Exportar JSON / Continuar un proyecto)
    └── ui/             ← table.js, quick.js, help.js, images.js, ...
```

Si quieres cambiar algo:

- **Colores y estilos:** `styles.css`
- **Anchos de columna:** `js/config.js` (`FIXED_COLS`, `FLEX_MIN_PX`)
- **Lógica de la tabla y filas multimatch:** `js/ui/table.js`
- **Ventana de selección de multimatch:** `js/ui/quick.js`
- **Coincidencias del feed y listas de opciones:** `js/feed/lookup.js` y `feed_server.py`
- **Botones de copiar, pegar, leer del PDF y enlace:** `js/ui/buttons.js`
- **Dibujar en el PDF (Dibujar, leer el título del PDF):** `js/ui/draw.js`
- **Pastillas y paneles de la barra de herramientas:** `js/ui/toolbar.js` (el HTML en `index.html`)
- **Imágenes, modo selección y captura en ZIP:** `js/ui/images.js`
- **Ventana Crear secciones:** `js/ui/sections.js`
- **Vista previa del PDF, divisor y colapso:** `js/ui/preview.js` (ancho mínimo en `js/config.js`, `SIDEBAR_MIN`)
- **Exportación a Excel:** `js/export/excel.js` (opciones de los desplegables: `js/export/options.js`; panel Ajustes adicionales: `js/ui/extraOptions.js`)
- **Ventana de ayuda, sus páginas e idioma:** `js/ui/help.js`
- **Flujo de subida y espera del feed:** `js/ui/upload.js` y `js/feed/status.js`
- **Guardar y continuar un proyecto (JSON):** `js/project/save.js` y `js/project/restore.js`
- **Página Revisar producto en feed:** `feed-check.html`
- **Lectura del PDF:** `js/pdf/`

Guarda una copia de la carpeta antes de hacer cambios.

---

## English

Tool for converting a PDF catalog into a product table, reviewing it, resolving products with several feed matches, capturing images, and exporting everything in the briefing format.

---

### ⚠️ Important notice

This project is **not a product of iPaper**. iPaper is not responsible for its use, maintenance, operation, or the results it produces.

- The code is provided as is.
- Whoever uses it is responsible for **running, modifying, extending, and debugging it**.
- Make sure your use complies with the terms of the websites and data sources it accesses.

---

### Requirements

**Programs**

- Visual Studio Code (VS Code)
- Python 3.12 or newer
- Google Chrome or Microsoft Edge

**VS Code extensions**

- Python (by Microsoft)
- Live Server (by Ritwick Dey)

---

### Installation

You do this **only once** on each computer. If you already have something on the list, skip its step.

#### 1. VS Code

1. Go to **code.visualstudio.com** and download the version for your system.
2. Install it:
   - **Windows:** run the installer with the default options.
   - **Mac:** open the downloaded file and drag **Visual Studio Code** into the **Applications** folder.

#### 2. Python

1. Go to **python.org/downloads** and download the latest version.
2. Install it:
   - **Windows:** on the first screen, check **Add python.exe to PATH**, then click **Install Now**.
   - **Mac:** open the downloaded `.pkg` file and follow the steps with the default options.
3. **Mac only: install Python's certificates.** Without them, the feed server can't download the feed and shows a `CERTIFICATE_VERIFY_FAILED` error. Open the VS Code terminal (Windows: **Terminal → New Terminal** menu or **Ctrl + &#96;**; Mac: **Terminal → New Terminal** in the menu bar at the top of the screen, or **Ctrl + &#96;**) and run this, changing `3.15` to the version you installed:

   ```
   /Applications/Python\ 3.15/Install\ Certificates.command
   ```

   Wait until it finishes. Do this once for each Python version you install. If it says "No such file or directory", run `ls /Applications | grep -i python` to see the exact folder name. You can also open that folder in Finder and double-click **Install Certificates.command**.

#### 3. Chrome or Edge

Image capture only works in these two browsers. Download Chrome from **google.com/chrome**. Edge comes with Windows.

#### 4. VS Code extensions

1. Open VS Code and click the **Extensions** icon in the left bar (**Ctrl + Shift + X** on Windows, **Cmd + Shift + X** on Mac).
2. Search for **Python** and install the one published by **Microsoft**.
3. Search for **Live Server** and install the one published by **Ritwick Dey**.

#### 5. Check that Python works

Open the VS Code terminal (Windows: **Terminal → New Terminal** menu or **Ctrl + &#96;**; Mac: **Terminal → New Terminal** in the menu bar at the top of the screen, or **Ctrl + &#96;**) and run:

| Windows | Mac |
|---|---|
| `py --version` | `python3 --version` |

You should see `Python 3.12` or newer. If you get an error, see [If something fails](#if-something-fails).

#### 6. Download the project

1. Go to **https://github.com/a-cilli/PDF-2-Briefing**.
2. Click the green **Code** button, then **Download ZIP**. This downloads `PDF-2-Briefing-main.zip`.
3. Unzip it:
   - **Windows:** right-click the ZIP file, choose **Extract All**, then **Extract**.
   - **Mac:** double-click the ZIP file.
4. Move the `PDF-2-Briefing-main` folder somewhere easy to find where you won't delete it, such as **Documents** or the **Desktop**. Don't leave it in **Downloads**.

To get a newer version of the project, repeat these steps and use the new folder.

---

### How to run it

Do this **every time** you want to use the application.

Two things must run at the same time:

- The **feed server** (Python), at **http://127.0.0.1:8000**. It downloads the product feed.
- The **application** (Live Server), usually at **http://127.0.0.1:5500**.

#### Step 1: open the project folder

In VS Code, go to **File → Open Folder** and choose the `PDF-2-Briefing-main` folder you downloaded (see [Download the project](#6-download-the-project)). It's the folder that contains `index.html` and `feed_server.py`.

#### Step 2: start the feed server

1. Open the VS Code terminal (Windows: **Terminal → New Terminal** menu or **Ctrl + &#96;**; Mac: **Terminal → New Terminal** in the menu bar at the top of the screen, or **Ctrl + &#96;**). It opens inside the project folder.
2. Run:

   | Windows | Mac |
   |---|---|
   | `py feed_server.py` | `python3 feed_server.py` |

3. You should see `Servidor en http://127.0.0.1:8000`.
4. **Keep this terminal open.** Closing it stops the feed.

The first load takes one or two minutes. You can continue to step 3 in the meantime: the app waits for the feed. To check it, open **http://127.0.0.1:8000/status**. When it shows `"loaded": true`, the feed is ready.

#### Step 3: open the application with Live Server

1. In the VS Code file panel on the left, right-click **index.html** and choose **Open with Live Server**.
2. The browser opens the application. If it opens in a browser other than Chrome or Edge, copy the address into Chrome or Edge.

Don't double-click `index.html`. The application only works when Live Server opens it.

#### To stop everything

- In the feed server terminal, press **Ctrl + C** (also **Ctrl** on Mac, not Cmd).
- To stop Live Server, click **Port: 5500** in the VS Code bottom bar.

If you change `feed_server.py`, stop the server and start it again.

#### If something fails

**`py` or `python3` "is not recognized" or "command not found".**
Close VS Code completely and reopen it. On Windows, try `python` instead of `py`. If it still fails, install Python again: on Windows, check **Add python.exe to PATH**.

**Windows: `python` opens the Microsoft Store or says "Python was not found".**
Use `py feed_server.py`. To remove this shortcut, go to **Settings → Apps → Advanced app settings → App execution aliases** and turn off `python.exe` and `python3.exe`.

**Mac: the terminal shows `CERTIFICATE_VERIFY_FAILED`.**
The full line looks like this:

```
Error al cargar el feed: <urlopen error [SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed: unable to get local issuer certificate (_ssl.c:...)>
```

The feed never loads, because Python's certificates are not installed (step 3 under [Python](#2-python-1)). To fix it:

1. Press **Ctrl + C** to stop the server.
2. Run this, changing `3.15` to your Python version:

   ```
   /Applications/Python\ 3.15/Install\ Certificates.command
   ```

3. Run `python3 feed_server.py` again.

Do it again whenever you install a new Python version.

**`can't open file ... feed_server.py: No such file or directory`.**
The terminal is not in the project folder. Open the folder with **File → Open Folder**, then open a new terminal.

**`Address already in use` (Mac) or `WinError 10048` (Windows).**
The feed server is already running in another terminal. Use that one, or press **Ctrl + C** there and start it again.

**There's no "Open with Live Server" option.**
The Live Server extension isn't installed. Install it (see [VS Code extensions](#4-vs-code-extensions)) and reopen VS Code.

**The application says "Esperando el servidor del feed…".**
The feed server isn't running. Start it (step 2).

---

### What it can do

#### 1. Upload a PDF

The start screen has two buttons under the feed status pill: **Proyecto nuevo** (New project, selected by default) and **Continuar un proyecto** (Continue a project). For a new project, drag the catalog PDF onto the box, or click to choose it. The application reads each page and finds the 6-digit codes. To pick up saved work, see [17. Save and continue a project](#17-save-and-continue-a-project).

Once the PDF is read, the screen shows **"PDF listo. Esperando el feed…"** until the feed server has loaded. Then the table opens. If the server is off, the message changes to **"Esperando el servidor del feed…"** and the app keeps checking every second.

The PDF is read on your computer. Nothing is uploaded to a server.

#### 2. Review the table

Each row is a product. The columns are:

| Column | What it shows |
|---|---|
| **Activo** (Active) | Checkbox to include or exclude the row |
| **#** | Row number. Clicking it shows the product in the PDF preview |
| **SKU** | The 6-digit code from the PDF |
| **ID en feed** | The feed ID that was picked for the row |
| **Título** (Title) | Name found in the PDF |
| **Nombre en feed** (Feed name) | Product name from the feed |
| **Precio original / final** | Prices found in the PDF |
| **URL** | Product link from the feed |
| **Página** (Page) | PDF page where the product appears |

Products that appear on several pages have one row per page.

#### 3. Understand the colors

| Row color | Meaning |
|---|---|
| **Yellow** | Title not found in the PDF |
| **Red bar on the left** | Only the code was found, without title or price |
| **Orange** | Multimatch without a choice yet (several feed IDs match) |
| **Light blue** | Multimatch with a choice made |
| **Lilac** | Manual row (added by you) |
| **Teal green** | Manual row found in the feed |
| **Coral** | Manual row not found in the feed |
| **Gray, struck through** | Deactivated row. It won't be exported |

Regular rows alternate between two shades of blue or green per page.

#### 4. PDF preview

The catalog pages appear on the left. Each code found has a box with its row number in the top right corner. The color shows the row state: blue = OK, yellow = no title, orange = several matches, gray = not in the feed, purple = a manual product you drew (see section 6).

- **Click a row number** to scroll the preview to that product.
- **Click a box** to scroll the table to that row.
- **Drag the gray line** between the preview and the table to resize them. The minimum width is 154 px.
- **Collapse the preview:** drag the line narrower than 154 px. The preview turns red while you drag. Let go and it collapses into a 20 px column. Click **›** at the top of that column to open it again at 154 px. The collapsed state is not saved; reloading opens it again.

#### 5. Editing and buttons

- **Double-click** the title to change it. Enter saves, Escape cancels.
- **Copy button** appears when you hover over the title or the feed name.
- **Paste button** appears next to the copy button in the **Título** column. It replaces the title with the text on your clipboard (line breaks become spaces). The browser may ask for clipboard permission the first time.
- **Read from PDF button** (dashed frame with a T) appears to the left of the paste button in the **Título** column. It opens the PDF preview at that row and turns its border blue. Until you draw or cancel, the row's numbered box on the PDF and its table row pulse slowly, so you can see which row will get the text. Drag a rectangle over the text you want: when you let go, that text replaces the title. Words the rectangle cuts in half are left out, and words split with a hyphen at the end of a line are joined. **Esc** cancels. If the text is part of an image, nothing is found and a message says so.
- **Link button** appears when you hover over the URL. It opens the product page in a new tab without the query string. The UTM is never included.
- In manual rows you can also edit the SKU and the page.

#### 6. Add manual products

There are two ways.

**From the table (+ line)**

1. Move the mouse between two rows. A **+** sign appears.
2. Click it. A new lilac row is created below the row above.
3. Double-click the SKU and type the code. Type the title if you know it.

The new row takes the page of the row above and has no position on the PDF.

**By drawing on the PDF**

1. Hover over the PDF preview. A **Dibujar** (Draw) button appears at its top right. Click it: it turns purple and shows **Terminar** (Finish).
2. Drag a rectangle over the product on any page. It stays on the page in **purple**, with its row number.
3. A manual row is created on that page and placed in the table by its position: top to bottom, then left to right among the codes on the same line. Its SKU cell opens so you can type the code.
4. You can draw several in a row. Click **Terminar** or press **Esc** to stop drawing.

The rectangle is saved in the project JSON (section 17).

**For both kinds**

Change the page by double-clicking the Página column. On a drawn row this removes its rectangle, because it belonged to the old page. To delete a manual row, use the **trash** icon; it also removes the rectangle.

#### 7. Check manual products against the feed

Click **Herramientas**, then **Buscar manuales en feed**. Manual rows turn teal if found, or coral if not.

You can enter the SKU in two ways:

- **6-digit code**, for example `421804`.
- **Full ID**, for example `pm-4218043`, exactly as it appears in the feed.

#### 8. Multimatch: resolve products with several feed matches

When the 6-digit code from the PDF appears in more than one feed ID, the row can't pick one automatically. The application matches the code **anywhere inside the feed ID**. For example, `409062` matches `pm-4090623`, `pr-3409062-1`, and `pr-3409062-2`.

- **One match:** the row is filled automatically, as before.
- **Several matches:** the ID column shows **Elegir (N)**, where N is the number of candidates, and the row turns orange.

**Choosing in the row**

1. Click **Elegir (N)**. A mini table opens under the row. Its first line shows the PDF code and title, and each following line is one feed candidate, with its ID, title, number, and page.
2. Click **Elegir** on the candidate you want. The row takes that ID, name, URL, and images, the mini table closes, and the row turns light blue.
3. To change a choice later, hover over the ID or name of the row and click the change icon.

**Choosing in bulk**

Click **Selección de multimatch** in **Herramientas**. See section 9.

#### 9. Selección de multimatch (selection window)

A large window that lists every multimatch row and lets you resolve them quickly.

- **Left column:** every multimatch row, with its PDF SKU, its chosen ID and name (if picked), and a status tag. Click a row to open it.
- **Badges:** **Multimatch sin elegir** and **Multimatch elegido** filter the left column. Both are on by default. Click one to hide or show that group.
- **Top: "Elegir en … (N)" and two buttons** choose in bulk. They act on the rows the badges show, and the label says which ones and how many:
  - Both badges on: every multimatch row. Rows already chosen are changed too.
  - Only **Multimatch sin elegir**: only rows without a choice.
  - Only **Multimatch elegido**: only rows already chosen.

  | Button | Chooses, in each row | Example for `882091` |
  |---|---|---|
  | **pm-{código}#** | The option `pm-` + 7 digits that contain the PDF code | `pm-8820913` |
  | **1ª pr-{código}#-#** | The **first** option (in list order) `pr-` + 7 digits that contain the code + `-number` | `pr-8820912-1` |

  The extra digit can be before or after the code (`pr-3409062-1` counts for `409062`). Rows without that kind of option are left as they were. A button is disabled when no visible row has that kind of option. The status line shows how many rows were filled and how many were skipped.

  Example: with both badges on, click **pm-{código}#**. Then turn off **Multimatch elegido** and click **1ª pr-{código}#-#**: only the rows that had no `pm-` option get a `pr-` one.
- **Middle, top table:** the PDF data for the current row, with the SKU highlighted.
- **Middle, bottom table:** every feed option, with the PDF SKU highlighted in the ID and SKU columns. Click **Elegir** to choose one for this row. The window moves to the next visible row.

**Keyboard**

| Key | Action |
|---|---|
| **1** to **9** | Choose that option for the current row |
| **↑ ↓** | Highlight another option |
| **← →** | Move to the previous or next row |
| **Esc** | Close the window |

#### 10. Images

Each product with a feed ID has an image button at the start of its row. Click it to open its images below the row. Click an image to turn it on or off.

- **Active:** shown in color and included in the capture.
- **Inactive:** black and white with a red border, and skipped.

Drag the gray bar under the images to change their height.

Open **Herramientas** and click the **Imágenes** pill on the left (see section 12). Its panel has these buttons:

| Button | What it does |
|---|---|
| **Activar todas** | Activates all images for all products |
| **Desactivar todas** | Deactivates all images for all products |
| **Solo la 1ª** | Keeps only the first image of each product active |
| **Solo la 2ª** | Keeps only the second image active. Products with one image end with none active |
| **Capturar y descargar ZIP** | Captures the active images and downloads a ZIP |
| **Modo selección de fotos** | Opens a window to review products one at a time |

##### Photo selection mode

- The list on the left shows every product with a feed ID. Click a row to open it.
- Click an image, or press its number, to turn it on or off.
- **← →** change product. **1 to 9** toggle the matching image. **Esc** closes the window.
- **Activar todas**, **Desactivar todas**, **Solo la 1ª**, and **Solo la 2ª** inside this window only affect the current product.

##### Capture and download ZIP

This button does not download the original feed images. It takes a screenshot of each active image as it appears on screen and saves them into a ZIP.

1. Click **Capturar y descargar ZIP**.
2. Chrome shows a screen-sharing prompt. Confirm with **Share**. It is asked once per capture.
3. The screen darkens and each image appears alone, as large as fits the window, with the progress in the top left.
4. The browser downloads **Imagenes Briefing.zip** with files named with the feed ID only, like `pm-4218043.png`.

If a product has more than one active image, only the first one is included (they would share the same name). Use **Solo la 1ª** or **Solo la 2ª** to choose which one.

Keep in mind:

- **Don't switch tabs or minimize the window** during the capture.
- **Size depends on your window and screen.** Maximize the browser window for the best results.
- **If you stop sharing** from Chrome's bar, the ZIP contains only the images captured so far, and `errores.txt` notes that it stopped.
- Images that can't be captured are listed in `errores.txt`.

#### 11. Links, copy buttons, and UTM

- **Copy button:** hover over a title or feed name.
- **Paste button:** hover over a title. It replaces the title with the clipboard text.
- **Read from PDF button:** hover over a title. Draw a rectangle on the PDF and its text replaces the title (see section 5).
- **Link button:** hover over a URL. It opens the product page in a new tab without the query string.
- **UTM:** type it in the **UTM** field of the tools bar, for example `utm_source=ig`. It is added to every URL in orange and included in the Excel export. The saved URL doesn't change.

If you type `?utm_source=ig`, the application removes the question mark automatically.

#### 12. Tools bar, filters, and columns

Click **Herramientas** in the top bar to show or hide the tools bar. It is a single line:

- **Left, three pills:** **Filtrar filas**, **Filtrar columnas**, and **Imágenes**. Each one opens or closes its own panel below the bar, and several can be open at once. An open pill is colored and its arrow points up. All start closed.
- **Right, the actions:** the **UTM** field, **Buscar manuales en feed**, **Selección de multimatch**, **Crear secciones**, and **Exportar Excel**. On a narrow window they wrap to a second line.

**Filtrar filas:** the chips show only the rows you pick: total, active, manual, no title, no match, in feed or out of feed, and the two multimatch groups. Filters only hide rows; they never delete anything.

**Filtrar columnas:** hiding a column only changes what you see. The Excel file is not affected. **Mostrar todas** shows them all again.

A **dot** on **Filtrar filas** or **Filtrar columnas** means a row filter is on or a column is hidden, so you can tell even when the panel is closed.

#### 13. Export to Excel

1. Click **Exportar Excel**.
2. Choose which columns to include: **SKU** (always), **Título**, **Capítulo**, and **Link**.
3. Choose which rows to include with the two pills next to the button: **Productos con match** (on by default) and **Productos fallidos** (off by default). See [Productos con match y productos fallidos](#productos-con-match-y-productos-fallidos-1).
4. Click **Descargar Excel**.

**Capítulo** (`section`) uses the Horizon section written for the product's page in **Crear secciones**. If that page has no section, it exports the page number.

##### Crear secciones

The **Crear secciones** button sits next to **Exportar Excel**. It opens a window with one row per PDF page:

- **Página:** page number, from 1 to the last page. Not editable.
- **Sección en Horizon:** empty by default. Click a cell and type. **Enter** or **↓ ↑** move between cells.
- **Fill down:** hover a cell to see a small square in its bottom right corner. Drag it down to copy that value into the cells below, like in Excel.

Values are kept in memory only (not saved in the browser). They are cleared when you load another PDF or reload the page.

The file always has three columns at the end (before **observaciones**, if present): **splash_type**, **cta_type**, and **packshot_type**. Their cells start empty, and each one has a dropdown in Excel: click the cell and use the arrow to choose a value. Excel rejects values that aren't in the list.

##### Productos con match y productos fallidos

Everything downloads as a single file, **Briefing File.xlsx**. The two pills next to **Descargar Excel** choose which rows go in it, in table order:

- **Productos con match** (on by default): active rows with a feed ID, with the usual white and gray striping.
- **Productos fallidos** (off by default): every row that is deactivated or has no feed ID. `product_id` uses the PDF code when there is one. Each row is filled with the color of its reason, and a last column, **observaciones**, explains it. The column only appears when this pill is on.

| Color | Reason |
|---|---|
| Red | The code is not in the feed |
| Yellow | Multimatch row where no product was chosen |
| Purple | Manual row whose code is not in the feed |
| Blue | Manual row whose feed check hasn't run yet |
| Orange | The feed lookup failed |
| Pink | No code, or the `XXXXXX` placeholder |
| Gray | The row is deactivated |

Each color has a lighter tone (where the row would be white) and a darker tone (where it would be gray), so rows next to each other are easy to tell apart. With both pills off, the button is disabled. The pill choice is saved in the browser (localStorage) and kept after reloading.

#### 14. Revisar producto en feed (feed search page)

Click **Revisar producto en feed** (Check product in feed) on the start screen or in the top bar. It opens a search page at **http://127.0.0.1:8000/feed-check**.

- Type any part of an ID, for example `7090212`, or words from the product title, for example `sofá naomi`. Products whose ID contains the text appear first, then products whose title contains all the words, in any order. Case and accents are ignored, and the matching parts are highlighted.
- The status pill at the top right shows whether the feed server is ready.
- **← Volver a Briefing File** returns to the application.

#### 15. Help

Click the **?** button to open the help window. It has 16 pages with visual examples of the buttons, rows, and windows.

- The **?** button is on the start screen (top right) and in the top bar.
- **EN** and **ES** at the top change the language. The choice is saved in the browser, and English is the default.
- **Anterior** and **Siguiente** move between pages, or use the arrow keys. **Esc** closes the window.

#### 16. Start with another PDF

Refresh the browser page (F5 or Ctrl + R). Work on the previous PDF is lost unless you saved it with **Exportar JSON** (see the next section), so save first.

#### 17. Save and continue a project

**Save:** click **Exportar JSON** in the top bar, next to the feed status pill. It downloads **`<PDF name> - proyecto.json`** with every change you made to the data:

- Deactivated rows
- Titles you edited
- URLs you edited
- The product chosen in each multimatch row
- Manual rows: their position, code, title, page, and the feed product they matched
- For manual rows drawn on the PDF, their rectangle as `coords` (page, and x, y, width, height in PDF points from the top left of the page):

  ```json
  "coords": { "page": 18, "x": 120.5, "y": 260.1, "width": 80, "height": 55.3 }
  ```

  Manual rows added with the **+** line have no `coords`.
- Which images are selected (by image number), for rows where some are turned off
- The UTM, the **Crear secciones** values, and the options added in **Ajustes adicionales**

View settings (filters, hidden columns, open panels) are not saved.

**Continue:** on the start screen, click **Continuar un proyecto**. The box splits in two: drop the **original PDF** on the left half and the **JSON** on the right. When both are in, the project opens:

1. The PDF is read again and the feed is checked again, so feed data (names, links, images) is current.
2. Your saved changes are applied on top. Manual rows that had been checked against the feed are checked again. Drawn rectangles appear in purple again.
3. Options from **Ajustes adicionales** that this browser doesn't have yet are added.

The PDF must be the same file: same name, same number of pages, and the same products in the same order. If it isn't, nothing loads and an error says what's different. Replace either file to try again.

If the feed changed since you saved, a message lists what couldn't be applied. For example, a chosen multimatch product that is no longer in the feed, a manual row that now matches a different product, or a row whose number of images changed. The full list is in the browser console (F12).

---

### Frequently asked questions

**The screen says "Esperando el feed…" and doesn't move.**
The feed server isn't running or is still loading. Check the terminal and **http://127.0.0.1:8000/status**. If it reported an error, restart `feed_server.py`.

**A row shows "feed no disponible".**
The feed server isn't reachable. Start `feed_server.py` and reload.

**A row shows "Elegir (N)" and I expected one match.**
The code appears inside more than one feed ID. Open the row, compare the candidates, and click **Elegir** on the right one, or use **Selección de multimatch** to resolve several rows at once.

**I changed `feed_server.py` but the results didn't change.**
Restart the feed server. Changes to the server only take effect after a restart.

**The console shows 404 errors for files like `js/ui/ui/table.js` or `js/ui/state.js`.**
A module inside `js/ui/` is importing with the wrong path. Imports of files outside `ui/` (for example `state.js`, `config.js`, `utils.js`, `feed/`, `export/`) must start with `../` when the file is inside `ui/`.

**The console shows "A listener indicated an asynchronous response…".**
This comes from a browser extension, not the application. It can be ignored.

**The application looks unstyled or doesn't respond.**
Make sure you opened it with Live Server, not by double-clicking.

**After an update, something looks or behaves like the old version.**
The browser is using cached files. Reload with **Ctrl + F5**. If you change `styles.css`, also raise the number in `styles.css?v=…` in `index.html`.

**The feed data is outdated.**
The server refreshes the feed every 24 hours. To force an update, restart `feed_server.py`.

**The screen-sharing prompt doesn't appear when capturing.**
Use an up-to-date Chrome or Edge (version 120 or newer).

**The captured images are smaller than the originals.**
The capture uses the size shown on screen. Maximize the window. Screen capture cannot return the feed's original resolution.

**The ? button doesn't open anything.**
Check that `js/main.js` calls `initHelp()`. Press F12, look for red errors in the Console tab, and reload.

---

### Maintenance and changes

This project is provided without official support.

**Project structure:**

```
PDF-2-Briefing-main/
├── feed_server.py      ← feed server (port 8000): lookup, search by ID or title, status, feed-check page
├── feed-check.html     ← the "Revisar producto en feed" search page
├── index.html          ← the application
├── styles.css          ← styles
├── README.md           ← this file
└── js/                 ← application logic
    ├── main.js         ← entry point
    ├── state.js        ← shared state
    ├── config.js       ← constants and column widths
    ├── utils.js
    ├── feed/           ← lookup.js, status.js, manual.js
    ├── pdf/            ← reader.js, card.js, layout.js
    ├── export/         ← excel.js, options.js
    ├── project/        ← save.js, restore.js (Exportar JSON / Continuar un proyecto)
    └── ui/             ← table.js, quick.js, help.js, images.js, ...
```

If you want to change something:

- **Colors and styles:** `styles.css`
- **Column widths:** `js/config.js` (`FIXED_COLS`, `FLEX_MIN_PX`)
- **Table logic and multimatch rows:** `js/ui/table.js`
- **Selection of multimatch window:** `js/ui/quick.js`
- **Feed matching and candidate lists:** `js/feed/lookup.js` and `feed_server.py`
- **Copy, paste, read-from-PDF, and link buttons:** `js/ui/buttons.js`
- **Drawing on the PDF (Dibujar, read title from PDF):** `js/ui/draw.js`
- **Tools bar pills and panels:** `js/ui/toolbar.js` (markup in `index.html`)
- **Images, photo selection mode, and ZIP capture:** `js/ui/images.js`
- **Crear secciones window:** `js/ui/sections.js`
- **PDF preview, divider, and collapse:** `js/ui/preview.js` (minimum width in `js/config.js`, `SIDEBAR_MIN`)
- **Excel export:** `js/export/excel.js` (dropdown options: `js/export/options.js`; Ajustes adicionales panel: `js/ui/extraOptions.js`)
- **Help window, its pages, and its language:** `js/ui/help.js`
- **Upload flow and waiting for the feed:** `js/ui/upload.js` and `js/feed/status.js`
- **Save and continue a project (JSON):** `js/project/save.js` and `js/project/restore.js`
- **Feed search page (Revisar producto en feed):** `feed-check.html`
- **PDF reading:** `js/pdf/`

Save a copy of the folder before making changes.
