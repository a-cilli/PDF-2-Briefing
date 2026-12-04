// Exportar proyecto: guarda en un JSON todo lo que se cambió en los datos,
// para retomarlo después con "Continuar un proyecto" (ver restore.js).
// No guarda la vista (filtros, columnas ocultas, paneles abiertos).
import { state } from '../state.js';
import { exportCustomOptions } from '../export/options.js';
import { setStatus } from '../ui/toast.js';

export const PROJECT_APP = 'briefing-file';
export const PROJECT_VERSION = 1;

// Índices de las imágenes activas, solo si alguna está apagada (por defecto van todas).
function imageSelection(r) {
  const imgs = r.images || [];
  if (!imgs.length || imgs.every(it => it.on)) return undefined;
  return {
    on: imgs.map((it, i) => (it.on ? i : -1)).filter(i => i >= 0),
    total: imgs.length
  };
}

// Fila del PDF: se identifica por su posición en la lectura del PDF y guarda solo lo cambiado.
function pdfEntry(r) {
  const entry = { type: 'pdf', index: r.pdfIndex, sku: r.sku, page: r.pages?.[0] ?? null };
  const changes = {};
  if (r.activo === false) changes.activo = false;
  if (r.titleEdited) changes.title = r.titleFound ? r.title : null;
  if (r.urlEdited) changes.url = r.url;
  if (r.candidates && r.picked && r.feedId) changes.pick = r.feedId;
  const images = imageSelection(r);
  if (images) changes.images = images;
  if (Object.keys(changes).length) entry.changes = changes;
  return entry;
}

// Fila manual: se guarda entera. El resultado del feed se vuelve a buscar al cargar.
function manualEntry(r) {
  const entry = {
    type: 'manual',
    sku: r.sku || '',
    title: r.titleFound ? r.title : null,
    pages: r.pages || [],
    checked: r.feedCheck !== undefined,
    feedId: r.feedId || null,   // informativo: con qué producto coincidía al guardar
    feedTitle: r.feedTitle || null
  };
  // Rectángulo dibujado en la vista previa, en puntos del PDF (origen arriba a la izquierda).
  // Las manuales creadas desde la tabla no tienen.
  const loc = r.locs?.[0];
  if (loc) {
    entry.coords = { page: loc.page, x: loc.x, y: loc.y - loc.h, width: loc.w, height: loc.h };
  }
  if (r.urlEdited) entry.url = r.url;
  const images = imageSelection(r);
  if (images) entry.images = images;
  return entry;
}

export function buildProject() {
  return {
    app: PROJECT_APP,
    version: PROJECT_VERSION,
    savedAt: new Date().toISOString(),
    pdf: {
      name: state.fileName || `${state.lastName}.pdf`,
      numPages: state.numPages,
      rowCount: state.rows.filter(r => !r.manual).length
    },
    utm: state.utm,
    sections: state.sections,
    customOptions: exportCustomOptions(),
    rows: state.rows.map(r => (r.manual ? manualEntry(r) : pdfEntry(r)))
  };
}

function downloadProject() {
  if (!state.rows.length) {
    setStatus('No hay nada que exportar todavía.');
    return;
  }
  const json = JSON.stringify(buildProject(), null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${state.lastName} - proyecto.json`;
  a.click();
  URL.revokeObjectURL(url);
  setStatus('Proyecto exportado. Úsalo con "Continuar un proyecto" junto al mismo PDF.');
}

export function initProjectExport() {
  document.getElementById('exportJson').addEventListener('click', downloadProject);
}
