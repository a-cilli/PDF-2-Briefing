// Modal de ayuda en español e inglés. La elección de idioma se guarda en el navegador.
// Las maquetas son solo visuales: no tienen funciones.

const STORAGE_KEY = 'briefing-help-lang';
const FEED_URL = 'https://kraken.3pmarketing.com.mx/xml/google.xml';

const UI = {
  en: { title: 'Help', tooltip: 'Help', prev: 'Previous', next: 'Next', copied: 'copied!', of: (n, t) => `${n} of ${t}` },
  es: { title: 'Ayuda', tooltip: 'Ayuda', prev: 'Anterior', next: 'Siguiente', copied: '¡copiada!', of: (n, t) => `${n} de ${t}` }
};

const ICON_ATTR = 'width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
const COPY_ICON = `<svg ${ICON_ATTR}><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
const PASTE_ICON = `<svg ${ICON_ATTR}><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>`;
const LINK_ICON = `<svg ${ICON_ATTR}><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`;
const CHANGE_ICON = `<svg ${ICON_ATTR}><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></svg>`;
const IMG_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg>`;
const PICK_ICON = `<svg ${ICON_ATTR}><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><path d="M9 9h6M12 9v7"/></svg>`;
const PEN_ICON = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>`;
const PICTURE_PH =`<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></svg>`;

// Textos según el idioma, para las etiquetas de las maquetas.
const T = (lang, en, es) => (lang === 'en' ? en : es);

/* ---------------- Maquetas ---------------- */

const visFeed = () => `
  <div class="mock">
    <div class="mk-bar">
      <span class="feed-pill" data-state="loading"><span class="dot"></span><span class="txt">Cargando feed</span></span>
      <span class="feed-pill" data-state="ready"><span class="dot"></span><span class="txt">Feed listo</span></span>
    </div>
  </div>`;

// Botón Exportar JSON en la barra y la caja dividida de Continuar un proyecto.
const visProject = lang => `
  <div class="mock">
    <div class="mk-bar">
      <span class="feed-pill" data-state="ready"><span class="dot"></span><span class="txt">Feed listo</span></span>
      <span class="btn ghost sm" tabindex="-1">Exportar JSON</span>
    </div>
  </div>
  <div class="mk-caption">${T(lang, 'Start screen → Continuar un proyecto', 'Pantalla de inicio → Continuar un proyecto')}</div>
  <div class="mock" style="display:flex;flex-direction:column;align-items:center;gap:0.75rem">
    <div class="mode-switch">
      <span class="mode-btn" aria-pressed="false">Proyecto nuevo</span>
      <span class="mode-btn" aria-pressed="true">Continuar un proyecto</span>
    </div>
    <div class="project-zone" style="width:100%;aspect-ratio:auto;min-height:150px">
      <div class="proj-half filled" style="cursor:default"><div class="drop-icon">PDF</div><h2>Arrastra el PDF</h2><div class="proj-file">catalogo.pdf</div></div>
      <div class="proj-half" style="cursor:default"><div class="drop-icon">JSON</div><h2>Arrastra el JSON</h2><p>o <span class="link">selecciona un archivo</span></p></div>
    </div>
  </div>`;

const visRows = () => `
  <div class="mock">
    <div class="mk-row mk-yellow"><input type="checkbox" checked tabindex="-1" /><span>421804</span><span class="mk-muted">Sin título</span></div>
    <div class="mk-row mk-red"><input type="checkbox" checked tabindex="-1" /><span>409062</span><span class="mk-muted">Solo código</span></div>
    <div class="mk-row" style="background:#fff4ea"><input type="checkbox" checked tabindex="-1" /><span>409062</span><span class="mk-muted">Multimatch sin elegir</span></div>
    <div class="mk-row" style="background:#eef9ff"><input type="checkbox" checked tabindex="-1" /><span>445433</span><span>Sala esquinera Venice</span></div>
    <div class="mk-row mk-lila"><input type="checkbox" checked tabindex="-1" /><span>pm-4218043</span><span>Sofá Naomi</span></div>
    <div class="mk-row mk-gray"><input type="checkbox" tabindex="-1" /><span>389514</span><span>Desactivada</span></div>
  </div>`;

// Página de la vista previa con el botón Dibujar y un rectángulo morado ya dibujado.
const visDrawPage = () => `
  <div class="mock" style="display:flex;justify-content:center">
    <div class="page" style="width:240px;height:150px;background:#fff">
      <div style="position:absolute;top:8px;right:8px">
        <span class="draw-btn" style="opacity:1;pointer-events:none;transform:none;margin:0">${PEN_ICON}<span>Dibujar</span></span>
      </div>
      <div style="position:absolute;left:24px;top:56px;width:90px;height:7px;border-radius:3px;background:#d1d5db"></div>
      <div style="position:absolute;left:24px;top:70px;width:70px;height:7px;border-radius:3px;background:#e5e7eb"></div>
      <div style="position:absolute;left:24px;top:84px;width:80px;height:7px;border-radius:3px;background:#e5e7eb"></div>
      <div class="hit drawn" data-state="manual" data-n="7" style="left:16px;top:48px;width:110px;height:52px;pointer-events:none"></div>
    </div>
  </div>`;

const visManual = lang => `
  <div class="mk-caption">${T(lang, 'Option 1: the + line between rows', 'Opción 1: la línea + entre filas')}</div>
  <div class="mock">
    <div class="mk-stack">
      <div class="mk-row"><input type="checkbox" checked tabindex="-1" /><span>421804</span><span class="mk-muted">Sofá Naomi</span></div>
      <div class="mk-gap"><span class="mk-plus">+</span></div>
      <div class="mk-row mk-lila"><input type="checkbox" checked tabindex="-1" /><span>pm-4218043</span><span class="mk-muted">${T(lang, 'Manual row', 'Fila manual')}</span></div>
    </div>
  </div>
  <div class="mk-caption">${T(lang, 'Option 2: Dibujar on the PDF preview', 'Opción 2: Dibujar en la vista previa')}</div>
  ${visDrawPage()}
  <div class="mk-caption">${T(lang, 'Herramientas → Buscar manuales en feed', 'Herramientas → Buscar manuales en feed')}</div>
  <div class="mock mk-action">
    <span class="btn" tabindex="-1">Buscar manuales en feed</span>
  </div>`;

const visMulti = lang => `
  <div class="mock">
    <div class="mk-row" style="background:#fff4ea"><input type="checkbox" checked tabindex="-1" /><span>409062</span><span class="mk-muted">${T(lang, 'Multimatch, no choice yet', 'Multimatch sin elegir')}</span><button class="multi-pick" type="button" tabindex="-1">Elegir (3)</button></div>
    <div class="mk-row" style="background:#eef9ff"><input type="checkbox" checked tabindex="-1" /><span>445433</span><span class="mk-muted">${T(lang, 'Multimatch, chosen', 'Multimatch con elección')}</span><span class="mk-muted">pm-4454333</span></div>
  </div>
  <div class="mk-caption">${T(lang, 'Expanded choice table', 'Tabla de elección desplegada')}</div>
  <div class="mock">
    <div class="multi-box">
      <div class="multi-pdf"><span class="multi-lbl">PDF</span><strong class="multi-code">409062</strong><span class="multi-ptitle">Sillón ocasional Cali rosa</span></div>
      <div class="multi-grid multi-head"><span></span><span>ID en feed</span><span>${T(lang, 'Title · in feed', 'Título · en feed')}</span><span>#</span><span>${T(lang, 'Page', 'Pág.')}</span></div>
      <div class="multi-grid on"><button class="btn sm" type="button" tabindex="-1">Elegido</button><strong class="multi-id">pm-4090623</strong><span class="multi-title">Sillón Ocasional Amaike Cali</span><span class="multi-num">1</span><span>3</span></div>
      <div class="multi-grid"><button class="btn sm" type="button" tabindex="-1">Elegir</button><strong class="multi-id">pr-3409062-1</strong><span class="multi-title">Vestido Casual American Eagle talla 05</span><span class="multi-num">2</span><span>3</span></div>
    </div>
  </div>
  <div class="mk-caption">${T(lang, 'Change icon: hover the ID or name of a chosen row', 'Ícono de cambiar: pasa el mouse sobre el ID o nombre de una fila elegida')}</div>
  <div class="mock mk-bar">
    <span class="copy-btn" style="position:static;opacity:1;transform:none" tabindex="-1">${CHANGE_ICON}</span>
    <span class="mk-muted">${T(lang, 'Click it to reopen the choice table', 'Haz clic para volver a abrir la tabla de elección')}</span>
  </div>`;

const visQuick = lang => `
  <div class="mock">
    <div class="mk-bar">
      <span class="qs-bar-label">${T(lang, 'Elegir en todas las filas (46):', 'Elegir en todas las filas (46):')}</span>
      <span class="btn sm primary" tabindex="-1">pm-{código}#</span>
      <span class="btn sm primary" tabindex="-1">1ª pr-{código}#-#</span>
      <span class="qs-hint">Opción 1: pm-4090623</span>
    </div>
    <div class="qs-badges">
      <span class="qs-badge pending" aria-pressed="true">Multimatch sin elegir</span>
      <span class="qs-badge picked" aria-pressed="true">Multimatch elegido</span>
    </div>
  </div>
  <div class="mk-caption">${T(lang, 'Options table, PDF code highlighted', 'Tabla de opciones, código del PDF resaltado')}</div>
  <div class="mock">
    <div class="qs-tbl-wrap">
      <table class="qs-tbl">
        <thead><tr><th>#</th><th>ID en feed</th><th>${T(lang, 'Title in feed', 'Título en feed')}</th><th>SKU</th><th></th></tr></thead>
        <tbody>
          <tr class="sel"><td class="qs-num-cell">1</td><td class="qs-strong">pm-<mark class="qs-hl">4090623</mark></td><td>Sillón Ocasional Amaike Cali</td><td><mark class="qs-hl">409062</mark>3</td><td class="qs-act"><button class="btn sm" type="button" tabindex="-1">Elegir</button></td></tr>
          <tr><td class="qs-num-cell">2</td><td class="qs-strong">pr-3<mark class="qs-hl">409062</mark>-1</td><td>Vestido Casual American Eagle talla 05</td><td><mark class="qs-hl">409062</mark></td><td class="qs-act"><button class="btn sm" type="button" tabindex="-1">Elegir</button></td></tr>
        </tbody>
      </table>
    </div>
  </div>`;

const visImages = lang => `
  <div class="mock">
    <div class="mk-grid mk-grid-4">
      <div class="mk-gh"></div>
      <div class="mk-gh">Activo</div>
      <div class="mk-gh">#</div>
      <div class="mk-gh">ID en feed</div>
      <div class="mk-gc mk-center">
        <button class="img-btn" tabindex="-1" type="button">${IMG_ICON}<span class="img-badge">3</span></button>
      </div>
      <div class="mk-gc mk-center"><input type="checkbox" checked tabindex="-1" /></div>
      <div class="mk-gc mk-center">1</div>
      <div class="mk-gc">421804</div>
    </div>
  </div>
  <div class="mk-caption">${T(lang, 'Image states', 'Estados de las imágenes')}</div>
  <div class="mock">
    <div class="mk-tiles">
      <div class="mk-tilecol">
        <div class="img-tile">
          <span class="img-num">1</span><span class="img-check">✓</span>
          <div class="mk-ph">${PICTURE_PH}</div>
        </div>
        <span class="mk-caption">${T(lang, 'Active', 'Activa')}</span>
      </div>
      <div class="mk-tilecol">
        <div class="img-tile off">
          <span class="img-num">2</span>
          <div class="mk-ph">${PICTURE_PH}</div>
        </div>
        <span class="mk-caption">${T(lang, 'Inactive', 'Inactiva')}</span>
      </div>
    </div>
  </div>`;

const visImageTools = () => `
  <div class="mk-caption">Herramientas → Imágenes</div>
  <div class="mock mk-bar">
    <span class="tool-tab" aria-expanded="false">Filtrar filas</span>
    <span class="tool-tab" aria-expanded="false">Filtrar columnas</span>
    <span class="tool-tab" aria-expanded="true">Imágenes</span>
  </div>
  <div class="mock">
    <div class="mk-tools">
      <span class="btn sm" tabindex="-1">Activar todas</span>
      <span class="btn sm" tabindex="-1">Desactivar todas</span>
      <span class="btn sm" tabindex="-1">Solo la 1ª</span>
      <span class="btn sm" tabindex="-1">Solo la 2ª</span>
      <span class="btn sm primary" tabindex="-1">Capturar y descargar ZIP</span>
      <span class="btn sm" tabindex="-1">Modo selección de fotos</span>
    </div>
  </div>`;

const visPhotoMode = lang => `
  <div class="mock mk-photo">
    <div class="mk-photo-head">
      <strong>421804 · Sofá Naomi</strong>
      <span class="mk-muted">2 ${T(lang, 'of', 'de')} 9</span>
    </div>
    <div class="mk-photo-body">
      <div class="mk-photo-list">
        <div class="mk-pl">409062</div>
        <div class="mk-pl on">421804</div>
        <div class="mk-pl">389514</div>
      </div>
      <div class="mk-photo-grid">
        <div class="img-tile"><span class="img-num">1</span><span class="img-check">✓</span><div class="mk-ph">${PICTURE_PH}</div></div>
        <div class="img-tile off"><span class="img-num">2</span><div class="mk-ph">${PICTURE_PH}</div></div>
        <div class="img-tile"><span class="img-num">3</span><span class="img-check">✓</span><div class="mk-ph">${PICTURE_PH}</div></div>
      </div>
    </div>
    <div class="mk-photo-hint">← → · 1-9 · Esc</div>
  </div>`;

const visLinks = lang => `
  <div class="mock">
    <div class="mk-grid">
      <div class="mk-gh">Título</div>
      <div class="mk-gh">URL</div>
      <div class="mk-gc">
        <span class="mk-txt">Sofá Naomi</span>
        <button class="copy-btn" tabindex="-1" type="button" style="right:66px">${PICK_ICON}</button>
        <button class="copy-btn" tabindex="-1" type="button" style="right:36px">${PASTE_ICON}</button>
        <button class="copy-btn" tabindex="-1" type="button">${COPY_ICON}</button>
      </div>
      <div class="mk-gc">
        <span class="mk-txt mk-url">https://tienda.ejemplo.com/producto/421804</span><span class="mk-utm">?utm_source=ig</span>
        <button class="copy-btn" tabindex="-1" type="button">${LINK_ICON}</button>
      </div>
    </div>
  </div>
  <div class="mk-caption">${T(lang, 'Título buttons, left to right: read from PDF · paste · copy', 'Botones de Título, de izquierda a derecha: leer del PDF · pegar · copiar')}</div>
  <div class="mk-caption">${T(lang, 'Editable: double-click Título or URL', 'Editable: doble clic en Título o URL')}</div>`;

// Las mismas etiquetas que en Herramientas, cada grupo en una sola fila.
const COL_NAMES = ['Activo', '#', 'SKU', 'ID en feed', 'Título', 'Nombre en feed', 'Precio original', 'Precio final', 'URL', 'Página'];

const visFilters = lang => `
  <div class="mock">
    <div class="mk-bar" style="justify-content:space-between">
      <span style="display:flex;gap:0.3rem;flex-wrap:wrap">
        <span class="tool-tab has-change" aria-expanded="true">Filtrar filas</span>
        <span class="tool-tab" aria-expanded="true">Filtrar columnas</span>
        <span class="tool-tab" aria-expanded="false">Imágenes</span>
      </span>
      <span style="display:flex;gap:0.3rem;flex-wrap:wrap;align-items:center">
        <span class="mk-field">UTM</span>
        <span class="btn sm manual-btn" tabindex="-1">Buscar manuales en feed</span>
        <span class="btn sm multi-btn" tabindex="-1">Selección de multimatch</span>
        <span class="btn sm" tabindex="-1">Crear secciones</span>
        <span class="btn sm primary" tabindex="-1">Exportar Excel</span>
      </span>
    </div>
  </div>
  <div class="mk-caption">${T(lang, 'Open panels: Filtrar filas and Filtrar columnas. The dot means a row filter is on.', 'Paneles abiertos: Filtrar filas y Filtrar columnas. El punto indica que hay un filtro de filas activo.')}</div>
  <div class="mock">
    <div class="mk-bar mk-oneline">
      <span class="chip filterable on">102 filas</span>
      <span class="chip">102 activas</span>
      <span class="chip purple">0 manuales</span>
      <span class="chip multi-pending">20 Multimatch sin elegir</span>
      <span class="chip multi-picked">0 Multimatch elegido</span>
      <span class="chip warn">13 sin título</span>
      <span class="chip muted">1 sin match</span>
    </div>
    <div class="mk-bar mk-oneline">
      ${COL_NAMES.map(n => `<label class="col-toggle"><input type="checkbox" checked tabindex="-1" /><span>${n}</span></label>`).join('')}
      <span class="link-btn">Mostrar todas</span>
    </div>
  </div>`;

const visExport = lang => `
  <div class="mock mk-modal">
    <div class="mk-modal-head"><strong>Exportar Excel</strong><span>×</span></div>
    <div class="mk-modal-sec">
      <div class="modal-label">Columnas del Excel</div>
      <div class="check-grid">
        <label class="check"><input type="checkbox" checked disabled /><span>SKU<small>product_id · siempre</small></span></label>
        <label class="check"><input type="checkbox" checked tabindex="-1" /><span>Título<small>header</small></span></label>
        <label class="check"><input type="checkbox" checked tabindex="-1" /><span>Capítulo<small>section</small></span></label>
        <label class="check"><input type="checkbox" checked tabindex="-1" /><span>Link<small>columna link · con UTM</small></span></label>
      </div>
      <span class="adv-toggle" style="cursor:default"><span class="adv-label">Opciones avanzadas</span> <span class="adv-caret" style="transform:rotate(180deg)">▾</span></span>
    </div>
    <div class="mk-modal-sec" style="border-top:1px solid var(--line)">
      <div class="modal-label">Ajustes adicionales</div>
      <div class="adv-title">cta_type</div>
      <div class="pills" style="padding-bottom:30px">
        ${['Clean /W Token', 'Plus /W Token', 'Blanco', 'Verde', 'Clean', 'Plus'].map(v => `<span class="pill">${v}</span>`).join('')}
        <span class="pill custom">Rojo<span class="pill-actions" style="pointer-events:none"><span class="pill-actions-inner" style="transform:none"><span class="pill-icon">✎</span><span class="pill-icon">×</span></span></span></span>
        <span class="pill-add">+</span>
      </div>
    </div>
    <div class="mk-modal-foot" style="gap:0.6rem;align-items:center"><div class="col-toggles" style="margin-right:auto"><label class="col-toggle"><input type="checkbox" checked tabindex="-1" /><span>Productos con match</span></label><label class="col-toggle"><input type="checkbox" tabindex="-1" /><span>Productos fallidos</span></label></div><span class="btn primary" tabindex="-1">Descargar Excel</span></div>
  </div>
  <div class="mk-caption">${T(lang, 'Rojo was added by hand: hover it to edit or delete it', 'Rojo se agregó a mano: pasa el mouse para editarla o borrarla')}</div>`;

// Hoja de Excel con el desplegable abierto en cta_type.
const visExcelDropdown = lang => `
  <div class="mock mk-xl">
    <div class="mk-grid" style="grid-template-columns:1fr 1.1fr 1.1fr 1.1fr">
      <div class="mk-gh">product_id</div>
      <div class="mk-gh">splash_type</div>
      <div class="mk-gh">cta_type</div>
      <div class="mk-gh">packshot_type</div>
      <div class="mk-gc">421804</div>
      <div class="mk-gc">Oferta_01</div>
      <div class="mk-gc mk-xl-sel">
        <span></span><span class="mk-xl-arrow">▾</span>
        <div class="mk-xl-list">
          ${['Clean /W Token', 'Plus /W Token', 'Blanco', 'Verde', 'Clean', 'Plus', 'Rojo'].map((v, i) => `<div${i === 2 ? ' class="on"' : ''}>${v}</div>`).join('')}
        </div>
      </div>
      <div class="mk-gc"></div>
      <div class="mk-gc">709021</div>
      <div class="mk-gc"></div>
      <div class="mk-gc"></div>
      <div class="mk-gc"></div>
    </div>
  </div>
  <div class="mk-caption">${T(lang, 'Cells start empty: click the arrow to choose a value', 'Las celdas empiezan vacías: haz clic en la flecha para elegir un valor')}</div>`;

const visSections = lang => `
  <div class="mock mk-modal">
    <div class="mk-modal-head"><strong>Crear secciones</strong><span>×</span></div>
    <div class="mk-modal-sec">
      <table class="sections-table" style="margin:0 auto">
        <colgroup><col class="c-sec-page" /><col class="c-sec-name" /></colgroup>
        <thead><tr><th>Página</th><th>Sección en Horizon</th></tr></thead>
        <tbody>
          <tr><td class="sec-page">1</td><td class="sec-cell"><input type="text" value="Salas" tabindex="-1" readonly /></td></tr>
          <tr><td class="sec-page">2</td><td class="sec-cell"><input type="text" value="Salas" tabindex="-1" readonly /></td></tr>
          <tr><td class="sec-page">3</td><td class="sec-cell"><input type="text" value="Comedores" tabindex="-1" readonly /><span class="fill-handle" style="opacity:1"></span></td></tr>
          <tr class="fill-target"><td class="sec-page">4</td><td class="sec-cell"><input type="text" value="" tabindex="-1" readonly /></td></tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="mk-caption">${T(lang, 'Drag the square in the corner down to copy the value', 'Arrastra el cuadrito de la esquina hacia abajo para copiar el valor')}</div>`;

const visFeedCheck = lang => `
  <div class="mock">
    <div class="mk-bar">
      <span class="mk-field">sofá naomi</span>
      <span class="mk-muted">${T(lang, 'Part of an ID or words of the title', 'Parte de un ID o palabras del título')}</span>
    </div>
    <div class="mk-grid" style="grid-template-columns:1.2fr 2fr">
      <div class="mk-gh">g:id</div>
      <div class="mk-gh">Título</div>
      <div class="mk-gc"><span>pr-7090212</span></div>
      <div class="mk-gc"><span><mark class="qs-hl">Sofá</mark> <mark class="qs-hl">Naomi</mark></span></div>
    </div>
  </div>`;

/* ---------------- Páginas ---------------- */

const PAGES = [
  {
    // 1: introducción
    title: { en: 'Introduction', es: 'Introducción' },
    body: {
      en: `
        <p><strong>Briefing File</strong></p>
        <p>This tool turns a PDF product catalog into a table you can review, correct, and export to Excel in the briefing format. It also matches each product with the product feed, resolves products with several feed matches, lets you choose and capture images, and exports the links with your UTM parameters.</p>
        <p>Everything you upload is read on your computer. The PDF is not sent to any server.</p>
        <p><strong>Disclaimer</strong></p>
        <p>This project is <strong>not a product of iPaper</strong>. iPaper is not responsible for its use, maintenance, operation, or the results it produces.</p>
        <ul>
          <li>The code is provided as is.</li>
          <li>Whoever uses it is responsible for <strong>running, modifying, extending, and debugging it</strong>.</li>
          <li>Make sure your use complies with the terms of the websites and data sources it accesses.</li>
        </ul>
        <p>The current feed URL can be copied from <a href="#" class="help-copy-link" data-copy-feed>here</a>.</p>`,
      es: `
        <p><strong>Briefing File</strong></p>
        <p>Esta herramienta convierte un catálogo de productos en PDF en una tabla que puedes revisar, corregir y exportar a Excel en el formato de briefing. También cruza cada producto con el feed, resuelve los productos con varias coincidencias, permite elegir y capturar imágenes, y exporta los enlaces con tus parámetros UTM.</p>
        <p>Todo lo que subes se lee en tu computadora. El PDF no se envía a ningún servidor.</p>
        <p><strong>Aviso importante</strong></p>
        <p>Este proyecto <strong>no es un producto de iPaper</strong>. iPaper no se hace responsable de su uso, mantenimiento, funcionamiento ni de los resultados que produzca.</p>
        <ul>
          <li>El código se entrega tal cual.</li>
          <li>Es responsabilidad de quien lo use <strong>ejecutarlo, modificarlo, agregarle funciones y depurarlo</strong>.</li>
          <li>Revisa que el uso que le des cumpla con los términos de las páginas y fuentes de datos que consulta.</li>
        </ul>
        <p>La URL actual del feed se puede copiar desde <a href="#" class="help-copy-link" data-copy-feed>aquí</a>.</p>`
    },
    visual: () => ''
  },
  {
    // 2: primeros pasos
    title: { en: 'Getting started', es: 'Primeros pasos' },
    body: {
      en: `
        <ol>
          <li>Start the feed server: open a terminal in the project folder, run the command for your system, and leave it open. Click a command to copy it.
            <ul>
              <li><strong>Windows:</strong> <code class="help-copy-link" data-copy="py feed_server.py" title="Copy">py feed_server.py</code></li>
              <li><strong>Mac:</strong> <code class="help-copy-link" data-copy="python3 feed_server.py" title="Copy">python3 feed_server.py</code></li>
            </ul>
          </li>
          <li>Open the app with Live Server: right-click <code>index.html</code> and choose "Open with Live Server".</li>
          <li>Drag your PDF onto the start screen, or click to choose it.</li>
        </ol>
        <p>You can upload the PDF while the feed is still loading. The app waits for the feed before showing the table, and the <strong>Feed listo</strong> (Feed ready) pill shows whether the feed is ready.</p>`,
      es: `
        <ol>
          <li>Inicia el servidor del feed: abre una terminal en la carpeta del proyecto, ejecuta el comando de tu sistema y déjala abierta. Haz clic en un comando para copiarlo.
            <ul>
              <li><strong>Windows:</strong> <code class="help-copy-link" data-copy="py feed_server.py" title="Copiar">py feed_server.py</code></li>
              <li><strong>Mac:</strong> <code class="help-copy-link" data-copy="python3 feed_server.py" title="Copiar">python3 feed_server.py</code></li>
            </ul>
          </li>
          <li>Abre la aplicación con Live Server: haz clic derecho sobre <code>index.html</code> y elige "Open with Live Server".</li>
          <li>Arrastra tu PDF a la pantalla de inicio, o haz clic para elegirlo.</li>
        </ol>
        <p>Puedes subir el PDF mientras el feed todavía carga. La aplicación espera al feed antes de mostrar la tabla, y la pastilla <strong>Feed listo</strong> en la parte superior indica si ya está disponible.</p>`
    },
    visual: visFeed
  },
  {
    // 3: revisar la tabla
    title: { en: 'Reviewing the table', es: 'Revisar la tabla' },
    body: {
      en: `
        <p>Each row is one product. Use the checkbox in <strong>Activo</strong> (Active) to include or exclude a row. Click the row number to jump to that product in the PDF preview.</p>
        <p>Row colors:</p>
        <ul>
          <li><strong>Yellow:</strong> no title found in the PDF.</li>
          <li><strong>Red on the left:</strong> only the code was found, with no title or price.</li>
          <li><strong>Orange:</strong> multimatch, no choice yet.</li>
          <li><strong>Light blue:</strong> multimatch with a choice made.</li>
          <li><strong>Lilac:</strong> manual row you added.</li>
          <li><strong>Gray, struck through:</strong> deactivated. It won't be exported.</li>
        </ul>
        <p>Double-click a title, SKU, or page to edit it. Press Enter to save or Escape to cancel.</p>
        <p><strong>Boxes on the PDF preview</strong> show where each code is, with the row number next to it: blue = OK, yellow = no title, orange = multimatch without a choice, gray = not in the feed, <strong>purple</strong> = a manual product you drew (page 4). Click a box to jump to its row.</p>
        <p><strong>PDF preview:</strong> drag the line between the preview and the table to resize it (minimum 154 px). If you drag it narrower, the preview turns red: let go and it collapses into a thin column. Click <strong>›</strong> at the top of that column to open it again.</p>`,
      es: `
        <p>Cada fila es un producto. Usa la casilla de <strong>Activo</strong> para incluir o excluir una fila. Haz clic en el número de fila para ir a ese producto en la vista previa del PDF.</p>
        <p>Colores de las filas:</p>
        <ul>
          <li><strong>Amarillo:</strong> no se encontró el título en el PDF.</li>
          <li><strong>Rojo a la izquierda:</strong> solo se encontró el código, sin título ni precio.</li>
          <li><strong>Naranja:</strong> multimatch, todavía sin elegir.</li>
          <li><strong>Azul claro:</strong> multimatch con una elección hecha.</li>
          <li><strong>Lila:</strong> fila manual que agregaste.</li>
          <li><strong>Gris tachado:</strong> desactivada. No se exporta.</li>
        </ul>
        <p>Haz doble clic en un título, SKU o página para editarlo. Enter guarda y Escape cancela.</p>
        <p><strong>Recuadros en la vista previa:</strong> marcan dónde está cada código, con el número de fila al lado: azul = bien, amarillo = sin título, naranja = multimatch sin elegir, gris = no está en el feed, <strong>morado</strong> = producto manual que dibujaste (página 4). Haz clic en un recuadro para ir a su fila.</p>
        <p><strong>Vista previa del PDF:</strong> arrastra la línea entre la vista previa y la tabla para cambiar su ancho (mínimo 154 px). Si la arrastras más angosta, la vista previa se pinta de rojo: al soltar se colapsa en una columna delgada. Haz clic en <strong>›</strong>, arriba de esa columna, para volver a abrirla.</p>`
    },
    visual: visRows
  },
  {
    // 4: agregar y revisar productos manuales
    title: { en: 'Adding and checking products', es: 'Agregar y revisar productos' },
    body: {
      en: `
        <p>There are two ways to add a product that the PDF didn't capture well:</p>
        <ul>
          <li><strong>The + line:</strong> move the mouse between two rows and click the <strong>+</strong> that appears on the line between them. A manual row is created there, with no position on the PDF.</li>
          <li><strong>Draw it on the PDF:</strong> hover over the PDF preview and click <strong>Dibujar</strong> (Draw) at its top right. Drag a rectangle over the product: it stays in <strong>purple</strong> and a manual row is created on that page, placed in the table by its position (top to bottom, then left to right). You can draw several in a row. Click <strong>Terminar</strong> (Finish) or press <strong>Esc</strong> to stop.</li>
        </ul>
        <p>In both cases the SKU cell opens so you can type the code. Double-click <strong>Página</strong> (Page) to change the page; on a drawn row this removes its rectangle, because it belonged to the old page. Delete manual rows with the trash icon, which also removes the rectangle. Drawn rectangles are saved in the project JSON (page 16).</p>
        <p>To check manual products against the feed, open <strong>Herramientas</strong> (Tools) and click <strong>Buscar manuales en feed</strong> (Search manual rows in feed). Rows turn teal if found and coral if not. You can search by a 6-digit code (<code>421804</code>) or a full feed ID (<code>pm-4218043</code>).</p>`,
      es: `
        <p>Hay dos formas de agregar un producto que el PDF no capturó bien:</p>
        <ul>
          <li><strong>La línea +:</strong> pasa el mouse entre dos filas y haz clic en el <strong>+</strong> que aparece sobre la línea entre ellas. Se crea una fila manual ahí, sin posición en el PDF.</li>
          <li><strong>Dibujarlo en el PDF:</strong> pasa el mouse sobre la vista previa y haz clic en <strong>Dibujar</strong>, arriba a la derecha. Arrastra un rectángulo sobre el producto: queda en <strong>morado</strong> y se crea una fila manual en esa página, colocada en la tabla según su posición (de arriba a abajo y de izquierda a derecha). Puedes dibujar varios seguidos. Haz clic en <strong>Terminar</strong> o pulsa <strong>Esc</strong> para salir.</li>
        </ul>
        <p>En los dos casos se abre la celda SKU para que escribas el código. Haz doble clic en <strong>Página</strong> para cambiar la página; en una fila dibujada eso quita su rectángulo, porque era de la página anterior. Elimina filas manuales con el ícono de papelera, que también quita el rectángulo. Los rectángulos dibujados se guardan en el JSON del proyecto (página 16).</p>
        <p>Para revisar productos manuales contra el feed, abre <strong>Herramientas</strong> y haz clic en <strong>Buscar manuales en feed</strong>. Las filas se pintan de verde azulado si se encuentran y de coral si no. Puedes buscar por código de 6 dígitos (<code>421804</code>) o por ID completo del feed (<code>pm-4218043</code>).</p>`
    },
    visual: visManual
  },
  {
    // 5: multimatch en la tabla
    title: { en: 'Multimatch: several feed matches', es: 'Multimatch: varias coincidencias' },
    body: {
      en: `
        <p>The code from the PDF can appear in more than one feed ID. The app matches the code <strong>anywhere inside the feed ID</strong>, so <code>409062</code> matches <code>pm-4090623</code> and <code>pr-3409062-1</code>.</p>
        <ul>
          <li><strong>One match:</strong> the row is filled automatically.</li>
          <li><strong>Several matches:</strong> the ID column shows <strong>Elegir (N)</strong> and the row turns orange.</li>
        </ul>
        <p>Click <strong>Elegir (N)</strong> to open the choice table under the row. The first line is the PDF code and title. Each line below is one feed option. Click <strong>Elegir</strong> on the one you want. The row takes its ID, name, URL, and images, and turns light blue.</p>
        <p>To change a choice later, hover over the ID or name of the row and click the change icon.</p>`,
      es: `
        <p>El código del PDF puede aparecer en más de un ID del feed. La aplicación busca el código <strong>en cualquier parte del ID del feed</strong>, así que <code>409062</code> coincide con <code>pm-4090623</code> y <code>pr-3409062-1</code>.</p>
        <ul>
          <li><strong>Una sola coincidencia:</strong> la fila se llena automáticamente.</li>
          <li><strong>Varias coincidencias:</strong> la columna ID muestra <strong>Elegir (N)</strong> y la fila se pinta de naranja.</li>
        </ul>
        <p>Haz clic en <strong>Elegir (N)</strong> para abrir la tabla de elección debajo de la fila. La primera línea es el código y el título del PDF. Cada línea siguiente es una opción del feed. Haz clic en <strong>Elegir</strong> en la que quieras. La fila toma su ID, nombre, URL e imágenes, y se pinta de azul claro.</p>
        <p>Para cambiar una elección después, pasa el mouse sobre el ID o el nombre de la fila y haz clic en el ícono de cambiar.</p>`
    },
    visual: visMulti
  },
  {
    // 6: ventana de selección de multimatch
    title: { en: 'Selection of multimatch', es: 'Selección de multimatch' },
    body: {
      en: `
        <p>Click <strong>Selección de multimatch</strong> in <strong>Herramientas</strong> to resolve several rows at once.</p>
        <ul>
          <li><strong>Left column:</strong> every multimatch row, with its PDF SKU and, if chosen, its feed ID and name. Click a row to open it.</li>
          <li><strong>Badges:</strong> <strong>Multimatch sin elegir</strong> and <strong>Multimatch elegido</strong> filter the left column. Both are on by default. Click one to hide or show that group.</li>
          <li><strong>Bulk buttons</strong> (top) apply to the rows the badges show: with both badges on, every multimatch row (already chosen rows are changed too); with only <strong>Multimatch sin elegir</strong>, only unpicked rows; with only <strong>Multimatch elegido</strong>, only chosen rows. <strong>pm-{código}#</strong> chooses the option <code>pm-</code> + 7 digits that contain the PDF code (for example <code>pm-8820913</code>). <strong>1ª pr-{código}#-#</strong> chooses the first option <code>pr-</code> + 7 digits that contain the code + <code>-#</code> (for example <code>pr-8820912-1</code>). Rows without that kind of option are left as they were. The status line shows how many rows were filled.</li>
          <li><strong>Options table:</strong> the PDF SKU is highlighted in each option's ID and SKU. Click <strong>Elegir</strong> to choose an option for the current row. The window moves to the next row.</li>
        </ul>
        <p><strong>Keys:</strong> <strong>1 to 9</strong> choose that option, <strong>↑ ↓</strong> highlight an option, <strong>← →</strong> move between rows, and <strong>Esc</strong> closes the window.</p>`,
      es: `
        <p>Haz clic en <strong>Selección de multimatch</strong> en <strong>Herramientas</strong> para resolver varias filas a la vez.</p>
        <ul>
          <li><strong>Columna izquierda:</strong> cada fila con multimatch, con su SKU del PDF y, si ya se eligió, su ID y nombre del feed. Haz clic en una fila para abrirla.</li>
          <li><strong>Badges:</strong> <strong>Multimatch sin elegir</strong> y <strong>Multimatch elegido</strong> filtran la columna izquierda. Ambos empiezan activos. Haz clic en uno para ocultar o mostrar ese grupo.</li>
          <li><strong>Botones de arriba</strong>: se aplican a las filas que muestran los badges: con los dos activos, a todas las filas con multimatch (las ya elegidas también cambian); solo con <strong>Multimatch sin elegir</strong>, solo a las sin elegir; solo con <strong>Multimatch elegido</strong>, solo a las elegidas. <strong>pm-{código}#</strong> elige la opción <code>pm-</code> + 7 dígitos que contienen el código del PDF (por ejemplo <code>pm-8820913</code>). <strong>1ª pr-{código}#-#</strong> elige la primera opción <code>pr-</code> + 7 dígitos que contienen el código + <code>-#</code> (por ejemplo <code>pr-8820912-1</code>). Las filas sin ese tipo de opción quedan como estaban. La línea de estado indica cuántas filas se llenaron.</li>
          <li><strong>Tabla de opciones:</strong> el SKU del PDF se resalta en el ID y en el SKU de cada opción. Haz clic en <strong>Elegir</strong> para elegir una opción para la fila actual. La ventana pasa a la siguiente fila.</li>
        </ul>
        <p><strong>Teclas:</strong> <strong>1 a 9</strong> eligen esa opción, <strong>↑ ↓</strong> resaltan una opción, <strong>← →</strong> cambian de fila y <strong>Esc</strong> cierra la ventana.</p>`
    },
    visual: visQuick
  },
  {
    // 7: enlaces, copiar, columnas editables y UTM
    title: { en: 'Links, copy buttons, and editable columns', es: 'Enlaces, copiar y columnas editables' },
    body: {
      en: `
        <p>Hover over a title or feed name to see the <strong>copy</strong> button. On the <strong>Título</strong> (Title) column, a <strong>paste</strong> button also appears: it replaces the title with the text on your clipboard. The browser may ask for permission to read the clipboard the first time.</p>
        <p><strong>Read the title from the PDF:</strong> on the <strong>Título</strong> column, the leftmost button (a dashed frame with a T) opens the PDF preview at that row and turns its border blue. Until you draw or cancel, the row's numbered box on the PDF and its table row pulse slowly, so you can see which row will get the text. Drag a rectangle over the text you want: when you let go, that text replaces the title. Words cut in half by the rectangle are left out, and words split with a hyphen at the end of a line are joined. Press <strong>Esc</strong> to cancel. If the text is part of an image, nothing is found and a message says so.</p>
        <p>Hover over a URL to see the <strong>link</strong> button, which opens the product page in a new tab without the query string.</p>
        <p><strong>Editable columns:</strong> Title and URL can be edited in every row. Double-click the cell, type, then press Enter to save or Escape to cancel. In manual rows, SKU and Page can be edited as well. ID en feed, Nombre en feed, and the prices are read-only.</p>
        <p>Type a UTM in the <strong>UTM</strong> field in <strong>Herramientas</strong> (Tools), for example <code>utm_source=ig</code>. It is added to every URL in orange, and it is included in the Excel export. The saved URL doesn't change, and the link button never includes the UTM.</p>`,
      es: `
        <p>Pasa el mouse sobre un título o nombre en feed para ver el botón de <strong>copiar</strong>. En la columna <strong>Título</strong> también aparece un botón de <strong>pegar</strong>: reemplaza el título por el texto que tengas en el portapapeles. La primera vez el navegador puede pedir permiso para leer el portapapeles.</p>
        <p><strong>Leer el título del PDF:</strong> en la columna <strong>Título</strong>, el botón de más a la izquierda (un marco punteado con una T) abre la vista previa en esa fila y pinta su borde de azul. Hasta que dibujes o canceles, el recuadro numerado de la fila en el PDF y su fila en la tabla laten despacio, para que veas a qué fila irá el texto. Arrastra un rectángulo sobre el texto que quieras: al soltar, ese texto reemplaza el título. Las palabras que el rectángulo corta por la mitad no se incluyen, y las palabras partidas con guion al final de una línea se unen. Pulsa <strong>Esc</strong> para cancelar. Si el texto es parte de una imagen, no se encuentra nada y un mensaje lo indica.</p>
        <p>Pasa el mouse sobre una URL para ver el botón de <strong>enlace</strong>, que abre la página del producto en una pestaña nueva sin el querystring.</p>
        <p><strong>Columnas editables:</strong> Título y URL se pueden editar en todas las filas. Haz doble clic en la celda, escribe y luego presiona Enter para guardar o Escape para cancelar. En las filas manuales también se pueden editar SKU y Página. ID en feed, Nombre en feed y los precios son solo de lectura.</p>
        <p>Escribe un UTM en el campo <strong>UTM</strong> en <strong>Herramientas</strong>, por ejemplo <code>utm_source=ig</code>. Se agrega a cada URL en naranja y se incluye en la exportación a Excel. La URL guardada no cambia, y el botón de enlace nunca incluye el UTM.</p>`
    },
    visual: visLinks
  },
  {
    // 8: imágenes y estados
    title: { en: 'Images', es: 'Imágenes' },
    body: {
      en: `
        <p>Each product with a feed ID has an image button at the start of its row. Click it to open the product's images below the row, and click it again to close them. Click an image to turn it on or off:</p>
        <ul>
          <li><strong>Active:</strong> shown in color and included in the capture.</li>
          <li><strong>Inactive:</strong> shown in black and white with a red border, and skipped.</li>
        </ul>`,
      es: `
        <p>Cada producto con ID en el feed tiene un botón de imagen al inicio de su fila. Haz clic en él para abrir sus imágenes debajo de la fila, y vuelve a hacer clic para cerrarlas. Haz clic en una imagen para activarla o desactivarla:</p>
        <ul>
          <li><strong>Activa:</strong> se ve a color y se incluye en la captura.</li>
          <li><strong>Inactiva:</strong> se ve en blanco y negro con borde rojo, y no se captura.</li>
        </ul>`
    },
    visual: visImages
  },
  {
    // 9: herramientas de imágenes
    title: { en: 'Image tools and capture', es: 'Herramientas de imágenes y captura' },
    body: {
      en: `
        <p>Open <strong>Herramientas</strong> (Tools) and click the <strong>Imágenes</strong> (Images) pill on the left. These buttons act on all products at once:</p>
        <ul>
          <li><strong>Activar todas</strong> (Activate all): turns on every image.</li>
          <li><strong>Desactivar todas</strong> (Deactivate all): turns off every image.</li>
          <li><strong>Solo la 1ª</strong> (Only the 1st): keeps only the first image of each product.</li>
          <li><strong>Solo la 2ª</strong> (Only the 2nd): keeps only the second image of each product. Products with one image end with none active.</li>
        </ul>
        <p><strong>Capturar y descargar ZIP</strong> (Capture and download ZIP) takes a screenshot of each active image at the largest size that fits your window, and downloads them as a ZIP. Chrome will ask you to share the current tab once. Keep the tab visible during the capture. Images come out at the size they appear on screen, so maximize your window for the best result.</p>
        <p>Each file is named with the feed ID only, for example <code>pm-4218043.png</code>. If a product has more than one active image, only the first one goes into the ZIP, so use <strong>Solo la 1ª</strong> or <strong>Solo la 2ª</strong> to choose which one.</p>`,
      es: `
        <p>Abre <strong>Herramientas</strong> y haz clic en la pastilla <strong>Imágenes</strong>, a la izquierda. Estos botones actúan sobre todos los productos a la vez:</p>
        <ul>
          <li><strong>Activar todas:</strong> activa todas las imágenes.</li>
          <li><strong>Desactivar todas:</strong> desactiva todas las imágenes.</li>
          <li><strong>Solo la 1ª:</strong> deja activa solo la primera imagen de cada producto.</li>
          <li><strong>Solo la 2ª:</strong> deja activa solo la segunda imagen de cada producto. Los productos con una sola imagen quedan sin ninguna activa.</li>
        </ul>
        <p><strong>Capturar y descargar ZIP</strong> toma una captura de cada imagen activa al tamaño más grande que quepa en tu ventana y descarga todas en un ZIP. Chrome te pedirá compartir la pestaña actual una sola vez. Mantén la pestaña visible durante la captura. Las imágenes salen con el tamaño que se ve en pantalla, así que maximiza la ventana para mejores resultados.</p>
        <p>Cada archivo se llama solo con el ID del feed, por ejemplo <code>pm-4218043.png</code>. Si un producto tiene más de una imagen activa, solo la primera entra al ZIP; usa <strong>Solo la 1ª</strong> o <strong>Solo la 2ª</strong> para elegir cuál.</p>`
    },
    visual: visImageTools
  },
  {
    // 10: modo selección de fotos
    title: { en: 'Photo selection mode', es: 'Modo selección de fotos' },
    body: {
      en: `
        <p><strong>Photo selection mode</strong> (Modo selección de fotos) opens a large window for reviewing products one at a time.</p>
        <ul>
          <li>The list on the left shows every product with a feed ID. Click a row to open it.</li>
          <li>The grid on the right shows that product's images. Click an image, or press its number, to turn it on or off.</li>
          <li><strong>Keyboard shortcuts:</strong> <strong>← →</strong> change product, <strong>1 to 9</strong> turn the matching image on or off, and <strong>Esc</strong> closes the window.</li>
          <li><strong>Activar todas</strong>, <strong>Desactivar todas</strong>, <strong>Solo la 1ª</strong>, and <strong>Solo la 2ª</strong> inside this window only affect the product you're viewing.</li>
        </ul>`,
      es: `
        <p>El <strong>Modo selección de fotos</strong> abre una ventana grande para revisar los productos de uno en uno.</p>
        <ul>
          <li>La lista de la izquierda muestra cada producto con ID en el feed. Haz clic en una fila para abrirla.</li>
          <li>La cuadrícula de la derecha muestra las imágenes de ese producto. Haz clic en una imagen para activarla o desactivarla.</li>
          <li><strong>Atajos de teclado:</strong> <strong>← →</strong> cambian de producto, <strong>1 a 9</strong> activan o desactivan la imagen con ese número, y <strong>Esc</strong> cierra la ventana.</li>
          <li><strong>Activar todas</strong>, <strong>Desactivar todas</strong>, <strong>Solo la 1ª</strong> y <strong>Solo la 2ª</strong> dentro de esta ventana solo afectan al producto que estás viendo.</li>
        </ul>`
    },
    visual: visPhotoMode
  },
  {
    // 11: barra de herramientas, filtros y columnas
    title: { en: 'Tools bar, filters, and columns', es: 'Herramientas, filtros y columnas' },
    body: {
      en: `
        <p>Click <strong>Herramientas</strong> (Tools) in the top bar to show or hide the tools bar. It is one line:</p>
        <ul>
          <li><strong>Left, three pills:</strong> <strong>Filtrar filas</strong> (Filter rows), <strong>Filtrar columnas</strong> (Filter columns), and <strong>Imágenes</strong> (Images). Each one opens or closes its own panel below the bar. You can have several open. An open pill is colored.</li>
          <li><strong>Right, the actions:</strong> the <strong>UTM</strong> field, <strong>Buscar manuales en feed</strong>, <strong>Selección de multimatch</strong>, <strong>Crear secciones</strong>, and <strong>Exportar Excel</strong>.</li>
        </ul>
        <p><strong>Filtrar filas:</strong> the chips show only the rows you pick: active, manual, no title, no match, in feed or out of feed, and the two multimatch groups. Filters only hide rows and never delete anything.</p>
        <p><strong>Filtrar columnas:</strong> hiding a column only changes the view, not the Excel file. <strong>Mostrar todas</strong> (Show all) brings them all back.</p>
        <p>A <strong>dot</strong> on <strong>Filtrar filas</strong> or <strong>Filtrar columnas</strong> means a filter is on or a column is hidden, even when that panel is closed.</p>`,
      es: `
        <p>Haz clic en <strong>Herramientas</strong> en la barra superior para mostrar u ocultar la barra de herramientas. Es una sola línea:</p>
        <ul>
          <li><strong>Izquierda, tres pastillas:</strong> <strong>Filtrar filas</strong>, <strong>Filtrar columnas</strong> e <strong>Imágenes</strong>. Cada una abre o cierra su propio panel debajo de la barra. Puedes tener varios abiertos. La pastilla abierta se ve en color.</li>
          <li><strong>Derecha, las acciones:</strong> el campo <strong>UTM</strong>, <strong>Buscar manuales en feed</strong>, <strong>Selección de multimatch</strong>, <strong>Crear secciones</strong> y <strong>Exportar Excel</strong>.</li>
        </ul>
        <p><strong>Filtrar filas:</strong> los filtros muestran solo las filas que elijas: activas, manuales, sin título, sin match, en feed o fuera de feed, y los dos grupos de multimatch. Los filtros solo ocultan filas y nunca borran nada.</p>
        <p><strong>Filtrar columnas:</strong> ocultar una columna solo cambia la vista, no el archivo de Excel. <strong>Mostrar todas</strong> las vuelve a mostrar.</p>
        <p>Un <strong>punto</strong> en <strong>Filtrar filas</strong> o <strong>Filtrar columnas</strong> indica que hay un filtro activo o una columna oculta, aunque el panel esté cerrado.</p>`
    },
    visual: visFilters
  },
  {
    // 12: crear secciones
    title: { en: 'Creating sections', es: 'Crear secciones' },
    body: {
      en: `
        <p>Click <strong>Crear secciones</strong> (Create sections), next to <strong>Exportar Excel</strong>. The window lists every page of the PDF with an empty <strong>Sección en Horizon</strong> (Horizon section) cell next to it.</p>
        <ul>
          <li>Click a cell and type. <strong>Enter</strong> or <strong>↓ ↑</strong> move between cells.</li>
          <li>Hover a cell to see a small square in its bottom right corner. Drag it down to copy that value into the cells below, like in Excel.</li>
          <li>Values are kept while the page is open. They are cleared when you load another PDF or reload the page.</li>
        </ul>
        <p>When you export, each product's Chapter (<code>section</code>) is the section of its page. Pages left empty export the page number.</p>`,
      es: `
        <p>Haz clic en <strong>Crear secciones</strong>, al lado de <strong>Exportar Excel</strong>. La ventana lista cada página del PDF con una celda vacía de <strong>Sección en Horizon</strong> al lado.</p>
        <ul>
          <li>Haz clic en una celda y escribe. <strong>Enter</strong> o <strong>↓ ↑</strong> cambian de celda.</li>
          <li>Pasa el mouse sobre una celda para ver un cuadrito en la esquina inferior derecha. Arrástralo hacia abajo para copiar ese valor en las celdas de abajo, como en Excel.</li>
          <li>Los valores se mantienen mientras la página está abierta. Se borran al cargar otro PDF o al recargar la página.</li>
        </ul>
        <p>Al exportar, el Capítulo (<code>section</code>) de cada producto es la sección de su página. Las páginas vacías exportan el número de página.</p>`
    },
    visual: visSections
  },
  {
    // 13: página Revisar producto en feed
    title: { en: 'Revisar producto en feed (feed search)', es: 'Revisar producto en feed' },
    body: {
      en: `
        <p>Click <strong>Revisar producto en feed</strong> (Check product in feed) on the start screen or in the top bar. It opens a search page on the feed server.</p>
        <ul>
          <li>Type any part of an ID, for example <code>7090212</code>, or words from the product title, for example <code>sofá naomi</code>. Products whose ID contains the text appear first, then products whose title contains all the words, in any order. Case and accents are ignored, and the matching parts are highlighted.</li>
          <li>The status pill at the top right shows whether the feed server is ready.</li>
          <li><strong>← Volver a Briefing File</strong> returns to the application.</li>
        </ul>`,
      es: `
        <p>Haz clic en <strong>Revisar producto en feed</strong> en la pantalla de inicio o en la barra superior. Se abre una página de búsqueda en el servidor del feed.</p>
        <ul>
          <li>Escribe cualquier parte de un ID, por ejemplo <code>7090212</code>, o palabras del título del producto, por ejemplo <code>sofá naomi</code>. Primero aparecen los productos cuyo ID contiene el texto y luego los productos cuyo título contiene todas las palabras, en cualquier orden. No importan las mayúsculas ni los acentos, y las partes coincidentes se resaltan.</li>
          <li>La pastilla de estado arriba a la derecha indica si el servidor del feed está listo.</li>
          <li><strong>← Volver a Briefing File</strong> regresa a la aplicación.</li>
        </ul>`
    },
    visual: visFeedCheck
  },
  {
    // 14: exportación y ajustes adicionales
    title: { en: 'Exporting to Excel', es: 'Exportar a Excel' },
    body: {
      en: `
        <p>Click <strong>Exportar Excel</strong> (Export Excel). In the window that opens, choose which columns to include: SKU is always included, plus Title, Chapter, and Link. Then click <strong>Descargar Excel</strong> (Download Excel).</p>
        <p>Chapter (<code>section</code>) uses the Horizon section you wrote for the product's page in <strong>Crear secciones</strong> (page 12). Pages without a section export the page number.</p>
        <p>Everything downloads as a single file, <strong>Briefing File.xlsx</strong>. The two pills next to the button choose which rows go in it, in table order:</p>
        <ul>
          <li><strong>Productos con match</strong> (Matched products), on by default: active rows with a feed ID, with the usual white and gray striping.</li>
          <li><strong>Productos fallidos</strong> (Failed products): every row that is deactivated or has no feed ID. Each one is highlighted in a color for its reason, and a last column, <code>observaciones</code>, explains it. <code>product_id</code> uses the PDF code when there is one.</li>
        </ul>
        <p>Colors of failed rows: red = not in the feed, yellow = multimatch not chosen, purple = manual row with no match, blue = manual row not checked yet, orange = feed not available, pink = no code in the PDF, gray = deactivated. Each color comes in a lighter and a darker tone that follow the white and gray striping, so rows next to each other are easy to tell apart. With both pills off, the button is disabled. Your pill choice is saved in this browser and kept after reloading the page.</p>
        <p>Click <strong>Opciones avanzadas</strong> (Advanced options) under the columns to open <strong>Ajustes adicionales</strong> (Additional settings). It lists the options of <code>cta_type</code>, <code>packshot_type</code>, and <code>splash_type</code> as pills:</p>
        <ul>
          <li>Click <strong>+</strong> at the end of a group, type the new option, and click <strong>Añadir</strong> (Add).</li>
          <li>Options you add have a slightly darker color. Hover one to show the buttons below it: <strong>✎</strong> edits it and <strong>×</strong> deletes it. The built-in options can't be changed.</li>
          <li>Your options are saved in this browser and are kept after reloading the page.</li>
        </ul>`,
      es: `
        <p>Haz clic en <strong>Exportar Excel</strong>. En la ventana que se abre, elige qué columnas incluir: SKU siempre va incluido, además de Título, Capítulo y Link. Luego haz clic en <strong>Descargar Excel</strong>.</p>
        <p>Capítulo (<code>section</code>) usa la sección de Horizon que escribiste para la página del producto en <strong>Crear secciones</strong> (página 12). Las páginas sin sección exportan el número de página.</p>
        <p>Todo se descarga en un solo archivo, <strong>Briefing File.xlsx</strong>. Las dos pills al lado del botón eligen qué filas entran, en el orden de la tabla:</p>
        <ul>
          <li><strong>Productos con match</strong>, activa por defecto: filas activas con ID en el feed, con el rayado blanco y gris de siempre.</li>
          <li><strong>Productos fallidos</strong>: cada fila desactivada o sin ID en el feed. Cada una se resalta con el color de su motivo y una última columna, <code>observaciones</code>, lo explica. <code>product_id</code> usa el código del PDF cuando lo hay.</li>
        </ul>
        <p>Colores de las filas fallidas: rojo = no está en el feed, amarillo = multimatch sin elegir, morado = fila manual sin match, azul = fila manual sin revisar, naranja = feed no disponible, rosa = sin código en el PDF, gris = desactivada. Cada color tiene un tono claro y uno más oscuro que siguen el rayado blanco y gris, así las filas contiguas se distinguen fácilmente. Con las dos pills desactivadas, el botón queda deshabilitado. Tu elección de pills se guarda en este navegador y se mantiene al recargar la página.</p>
        <p>Haz clic en <strong>Opciones avanzadas</strong>, debajo de las columnas, para abrir <strong>Ajustes adicionales</strong>. Ahí aparecen las opciones de <code>cta_type</code>, <code>packshot_type</code> y <code>splash_type</code> como pills:</p>
        <ul>
          <li>Haz clic en <strong>+</strong> al final de un grupo, escribe la nueva opción y haz clic en <strong>Añadir</strong>.</li>
          <li>Las opciones que agregas tienen un color un poco más intenso. Pasa el mouse sobre una para ver los botones debajo: <strong>✎</strong> la edita y <strong>×</strong> la borra. Las opciones de fábrica no se pueden cambiar.</li>
          <li>Tus opciones se guardan en este navegador y se mantienen al recargar la página.</li>
        </ul>`
    },
    visual: visExport
  },
  {
    // 15: desplegables en el Excel
    title: { en: 'Dropdowns in the Excel file', es: 'Desplegables en el Excel' },
    body: {
      en: `
        <p>The Excel file always has three columns at the end (before <code>observaciones</code>, if present): <code>splash_type</code>, <code>cta_type</code>, and <code>packshot_type</code>. Their cells start empty.</p>
        <p>Click one of those cells in Excel and use the arrow next to it to choose a value from the list. The list has the built-in options plus the ones you added in <strong>Ajustes adicionales</strong> (page 14).</p>
        <p>To leave a cell empty, don't choose anything, or select it and press <strong>Delete</strong>. Excel rejects values that aren't in the list.</p>`,
      es: `
        <p>El archivo de Excel siempre tiene tres columnas al final (antes de <code>observaciones</code>, si está): <code>splash_type</code>, <code>cta_type</code> y <code>packshot_type</code>. Sus celdas empiezan vacías.</p>
        <p>Haz clic en una de esas celdas en Excel y usa la flecha a su lado para elegir un valor de la lista. La lista tiene las opciones de fábrica más las que agregaste en <strong>Ajustes adicionales</strong> (página 14).</p>
        <p>Para dejar una celda vacía, no elijas nada, o selecciónala y pulsa <strong>Suprimir</strong>. Excel rechaza los valores que no están en la lista.</p>`
    },
    visual: visExcelDropdown
  },
  {
    // 16: guardar y continuar un proyecto
    title: { en: 'Save and continue a project', es: 'Guardar y continuar un proyecto' },
    body: {
      en: `
        <p><strong>Save:</strong> click <strong>Exportar JSON</strong> (Export JSON) in the top bar, next to the feed pill. It downloads a JSON file with every change you made to the data: deactivated rows, edited titles and URLs, the product chosen in each multimatch row, manual rows and what they matched (drawn rows also save their rectangle as <code>coords</code>: page, x, y, width, and height in PDF points, measured from the top left of the page), which images are selected, the UTM, the sections from <strong>Crear secciones</strong>, and the options you added in <strong>Ajustes adicionales</strong>. Filters, hidden columns, and other view settings are not saved.</p>
        <p>When you continue the project, the drawn rectangles appear in purple again.</p>
        <p><strong>Continue:</strong> on the start screen, click <strong>Continuar un proyecto</strong> (Continue a project). Drop the original PDF on the left half of the box and the JSON on the right. When both are in, the PDF is read again, the feed is checked again, and your changes are applied on top.</p>
        <ul>
          <li>The PDF must be the same file: same name, same pages, and the same products. If it isn't, nothing loads and an error says what's different.</li>
          <li>If the feed changed since you saved, a message lists what couldn't be applied, for example a chosen product that is no longer in the feed.</li>
        </ul>`,
      es: `
        <p><strong>Guardar:</strong> haz clic en <strong>Exportar JSON</strong> en la barra superior, al lado de la pastilla del feed. Descarga un archivo JSON con todos los cambios que hiciste en los datos: filas desactivadas, títulos y URLs editados, el producto elegido en cada fila multimatch, las filas manuales y con qué coincidían (las dibujadas también guardan su rectángulo como <code>coords</code>: página, x, y, ancho y alto en puntos del PDF, medidos desde la esquina superior izquierda), qué imágenes están elegidas, el UTM, las secciones de <strong>Crear secciones</strong> y las opciones que agregaste en <strong>Ajustes adicionales</strong>. Los filtros, las columnas ocultas y el resto de la vista no se guardan.</p>
        <p>Al continuar el proyecto, los rectángulos dibujados vuelven a aparecer en morado.</p>
        <p><strong>Continuar:</strong> en la pantalla de inicio, haz clic en <strong>Continuar un proyecto</strong>. Suelta el PDF original en la mitad izquierda de la caja y el JSON en la derecha. Con los dos cargados, el PDF se vuelve a leer, el feed se vuelve a consultar y tus cambios se aplican encima.</p>
        <ul>
          <li>El PDF tiene que ser el mismo archivo: mismo nombre, mismas páginas y los mismos productos. Si no lo es, no se carga nada y un error dice qué es distinto.</li>
          <li>Si el feed cambió desde que guardaste, un mensaje lista lo que no se pudo aplicar, por ejemplo un producto elegido que ya no está en el feed.</li>
        </ul>`
    },
    visual: visProject
  }
];

/* ---------------- Lógica del modal ---------------- */

let lang = 'en';
let idx = 0;
let els = null;

function readSavedLang() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'es' ? 'es' : 'en';
  } catch {
    return 'en';
  }
}

function saveLang(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Sin almacenamiento disponible: el idioma solo dura mientras la página esté abierta.
  }
}

function render() {
  const u = UI[lang];
  const p = PAGES[idx];

  els.title.textContent = u.title;
  els.body.innerHTML = `<h4>${p.title[lang]}</h4>${p.body[lang]}${p.visual(lang)}`;
  els.body.scrollTop = 0;
  els.counter.textContent = u.of(idx + 1, PAGES.length);
  els.prev.textContent = u.prev;
  els.next.textContent = u.next;
  els.prev.disabled = idx === 0;
  els.next.disabled = idx === PAGES.length - 1;
  els.langBtns.forEach(b => b.classList.toggle('on', b.dataset.lang === lang));

  document.querySelectorAll('[data-help]').forEach(b => {
    b.title = u.tooltip;
    b.setAttribute('aria-label', u.tooltip);
  });
}

function openHelp() {
  idx = 0;
  els.modal.hidden = false;
  document.body.classList.add('modal-open');
  render();
  els.next.focus();
}

function closeHelp() {
  els.modal.hidden = true;
  document.body.classList.remove('modal-open');
}

function go(delta) {
  const next = Math.min(PAGES.length - 1, Math.max(0, idx + delta));
  if (next === idx) return;
  idx = next;
  render();
}

function setLang(value) {
  lang = value;
  saveLang(value);
  render();
}

export function initHelp() {
  lang = readSavedLang();

  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div id="helpModal" class="modal" hidden>
      <div class="modal-backdrop" data-help-close></div>
      <div class="modal-card card help-card" role="dialog" aria-modal="true" aria-labelledby="helpTitle">
        <header class="modal-head">
          <h3 id="helpTitle"></h3>
          <div class="help-head-right">
            <div class="help-lang">
              <button type="button" class="btn sm" data-lang="en">EN</button>
              <button type="button" class="btn sm" data-lang="es">ES</button>
            </div>
            <button type="button" class="icon-btn" data-help-close aria-label="Cerrar">×</button>
          </div>
        </header>
        <section class="help-body" id="helpBody"></section>
        <footer class="modal-foot help-foot">
          <button type="button" id="helpPrev" class="btn sm">Anterior</button>
          <span id="helpCounter" class="help-counter"></span>
          <button type="button" id="helpNext" class="btn sm primary">Siguiente</button>
        </footer>
      </div>
    </div>`;
  document.body.appendChild(wrap.firstElementChild);

  els = {
    modal: document.getElementById('helpModal'),
    title: document.getElementById('helpTitle'),
    body: document.getElementById('helpBody'),
    counter: document.getElementById('helpCounter'),
    prev: document.getElementById('helpPrev'),
    next: document.getElementById('helpNext'),
    langBtns: [...document.querySelectorAll('#helpModal [data-lang]')]
  };

  document.querySelectorAll('[data-help]').forEach(b => b.addEventListener('click', openHelp));
  els.modal.querySelectorAll('[data-help-close]').forEach(el => el.addEventListener('click', closeHelp));
  els.prev.addEventListener('click', () => go(-1));
  els.next.addEventListener('click', () => go(1));
  els.langBtns.forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  // Enlace "aquí" de la primera página: copia la URL del feed al portapapeles.
  els.body.addEventListener('click', async e => {
    // data-copy-feed copia la URL del feed; data-copy="texto" copia ese texto (p. ej. un comando).
    const link = e.target.closest('[data-copy-feed], [data-copy]');
    if (!link) return;
    e.preventDefault();
    const text = link.dataset.copy ?? FEED_URL;
    try {
      await navigator.clipboard.writeText(text);
      const original = link.textContent;
      link.textContent = UI[lang].copied;
      setTimeout(() => { if (link.isConnected) link.textContent = original; }, 1500);
    } catch {
      window.prompt('', text);
    }
  });

  document.addEventListener('keydown', e => {
    if (els.modal.hidden) return;
    if (e.key === 'Escape') closeHelp();
    else if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'ArrowLeft') go(-1);
  });

  render();
}