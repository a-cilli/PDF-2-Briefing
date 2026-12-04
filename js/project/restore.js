// Continuar un proyecto: el PDF se vuelve a leer y el feed se vuelve a consultar
// (ver upload.js). Después se aplican encima los cambios guardados en el JSON (ver save.js).
import { state } from '../state.js';
import { PROJECT_APP, PROJECT_VERSION } from './save.js';
import { applyCandidate } from '../feed/lookup.js';
import { lookupManualRows } from '../feed/manual.js';
import { importCustomOptions } from '../export/options.js';
import { refreshExtraOptions } from '../ui/extraOptions.js';
import { createManualRow } from '../ui/table.js';
import { utmInput } from '../ui/dom.js';

// Lee el archivo JSON y comprueba que sea un proyecto de esta herramienta.
export async function readProjectFile(file) {
  let data;
  try {
    data = JSON.parse(await file.text());
  } catch {
    throw new Error('El archivo JSON no se puede leer.');
  }
  if (data?.app !== PROJECT_APP || !Array.isArray(data.rows) || !data.pdf) {
    throw new Error('Ese JSON no es un proyecto exportado desde Briefing File.');
  }
  if (data.version > PROJECT_VERSION) {
    throw new Error('El proyecto se hizo con una versión más nueva de la herramienta.');
  }
  return data;
}

// Antes de leer el PDF: el nombre tiene que ser el mismo.
export function checkPdfName(project, file) {
  if (file.name !== project.pdf.name) {
    throw new Error(`El PDF no coincide con el proyecto: el proyecto es de "${project.pdf.name}" y elegiste "${file.name}".`);
  }
}

// Después de leer el PDF: mismas páginas y mismos productos en el mismo orden.
export function checkPdfContent(project, numPages, autoRows) {
  if (numPages !== project.pdf.numPages) {
    throw new Error(`El PDF no coincide con el proyecto: tiene ${numPages} páginas y el proyecto ${project.pdf.numPages}.`);
  }
  if (autoRows.length !== project.pdf.rowCount) {
    throw new Error(`El PDF no coincide con el proyecto: se encontraron ${autoRows.length} productos y el proyecto tiene ${project.pdf.rowCount}.`);
  }
  for (const e of project.rows) {
    if (e.type !== 'pdf') continue;
    const r = autoRows[e.index];
    if (!r || r.sku !== e.sku) {
      throw new Error(`El PDF no coincide con el proyecto: el producto ${e.index + 1} debería ser ${e.sku}.`);
    }
  }
}

function setTitle(r, title) {
  if (title) {
    r.title = title;
    r.titleFound = true;
  } else {
    r.title = 'n/a';
    r.titleFound = false;
  }
  r.titleEdited = true;
}

function setUrl(r, url) {
  r.url = url;
  r.urlEdited = true;
}

// Activa solo las imágenes guardadas. Devuelve false si el feed ya no tiene las mismas.
function setImages(r, sel) {
  const imgs = r.images || [];
  if (!imgs.length) return false;
  const on = new Set(sel.on);
  imgs.forEach((it, i) => (it.on = on.has(i)));
  return imgs.length === sel.total;
}

// Aplica el proyecto sobre las filas recién leídas. Devuelve las avisos de lo que no se pudo aplicar.
export async function applyProject(project, autoRows, feedOk) {
  const warnings = [];
  const rows = [];
  const used = new Set();
  const manualPending = [];   // [fila, entrada] de las manuales que se revisaron en el feed

  for (const e of project.rows) {
    if (e.type === 'pdf') {
      const r = autoRows[e.index];
      used.add(e.index);
      rows.push(r);
      const c = e.changes || {};
      if (c.activo === false) r.activo = false;
      if (c.pick) {
        const cand = (r.candidates || []).find(x => x.id === c.pick);
        if (cand) applyCandidate(r, cand);
        else warnings.push(`${r.sku}: el producto elegido (${c.pick}) ya no está entre los resultados del feed`);
      }
      if ('title' in c) setTitle(r, c.title);
      if ('url' in c) setUrl(r, c.url);
      if (c.images && !setImages(r, c.images)) {
        warnings.push(`${r.sku}: las imágenes del feed cambiaron, revisa su selección`);
      }
    } else if (e.type === 'manual') {
      const r = createManualRow(e.pages?.[0] ?? 1);
      r.sku = e.sku || '';
      if (Array.isArray(e.pages) && e.pages.length) r.pages = e.pages;
      if (e.title) setTitle(r, e.title);
      const c = e.coords;
      if (c && [c.page, c.x, c.y, c.width, c.height].every(Number.isFinite)) {
        r.locs = [{ page: c.page, x: c.x, y: c.y + c.height, w: c.width, h: c.height }];
      }
      rows.push(r);
      if (e.checked) manualPending.push([r, e]);
      else if ('url' in e) setUrl(r, e.url);
    }
  }

  // Filas del PDF que el proyecto no nombra (no debería pasar): al final, sin cambios.
  autoRows.forEach((r, i) => { if (!used.has(i)) rows.push(r); });

  // Las manuales que ya se habían revisado se vuelven a buscar en el feed.
  if (manualPending.length) {
    if (feedOk) {
      try {
        await lookupManualRows(manualPending.map(([r]) => r));
      } catch (err) {
        warnings.push(`No se pudieron buscar las filas manuales en el feed: ${err.message}`);
      }
    }
    for (const [r, e] of manualPending) {
      if (e.feedId && r.feedId !== e.feedId) {
        warnings.push(`Manual ${r.sku}: antes coincidía con ${e.feedId}, ahora ${r.feedId || 'no está en el feed'}`);
      }
      if ('url' in e) setUrl(r, e.url);
      if (e.images && !setImages(r, e.images)) {
        warnings.push(`Manual ${r.sku}: las imágenes del feed cambiaron, revisa su selección`);
      }
    }
  }

  state.rows = rows;
  state.utm = project.utm || '';
  if (utmInput) utmInput.value = state.utm;
  state.sections = project.sections && typeof project.sections === 'object' ? { ...project.sections } : {};
  if (importCustomOptions(project.customOptions)) refreshExtraOptions();

  return warnings;
}
