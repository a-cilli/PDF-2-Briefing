import { exTitle, exChapter, exLink, exBriefing, exUnused, dlExcelBtn } from '../ui/dom.js';
import { state } from '../state.js';
import {
  TEMPLATE_COLUMNS, EXCEL_WIDTHS, SHEET_NAME, OUTPUT_NAME,
  HEADER_FILL, STRIPE_FILL, WHITE_FILL
} from '../config.js';
import { setStatus } from '../ui/toast.js';
import { finalUrl } from '../utils.js';
import { sectionForPage } from '../ui/sections.js';
import { allOptions } from './options.js';

const UNUSED_OUTPUT_NAME = 'Productos sin usar.xlsx';
const LINK_WIDTH = 60;
const EXTRA_WIDTH = 22;
// Columnas de tipo: celdas vacías con desplegable (opciones en options.js).
const EXTRA_COLUMNS = ['splash_type', 'cta_type', 'packshot_type'];
const LISTS_SHEET = 'listas';
const INLINE_LIMIT = 255; // Excel no admite listas en línea más largas.

// Fórmula del desplegable de cada columna. Si la lista cabe se escribe en línea;
// si no (o tiene comas o comillas) va a una hoja oculta y se referencia el rango.
function buildValidations(wb) {
  const formulas = {};
  let listsWs = null;
  EXTRA_COLUMNS.forEach((key, i) => {
    const options = allOptions(key);
    const inline = `"${options.join(',')}"`;
    if (inline.length <= INLINE_LIMIT && !options.some(v => /[,"]/.test(v))) {
      formulas[key] = inline;
      return;
    }
    if (!listsWs) listsWs = wb.addWorksheet(LISTS_SHEET, { state: 'hidden' });
    const col = listsWs.getColumn(i + 1);
    options.forEach((v, r) => { listsWs.getCell(r + 1, i + 1).value = v; });
    const letter = col.letter;
    formulas[key] = `${LISTS_SHEET}!$${letter}$1:$${letter}$${options.length}`;
  });
  const out = {};
  for (const key of EXTRA_COLUMNS) {
    out[key] = { type: 'list', allowBlank: true, showErrorMessage: true, formulae: [formulas[key]] };
  }
  return out;
}
const BORDER_THIN = { style: 'thin', color: { argb: 'FF000000' } };
const CELL_BORDER = { left: BORDER_THIN, right: BORDER_THIN };

// Plantilla, luego "link" si su casilla está activa, y al final las columnas de tipo (siempre vacías).
function exportColumns() {
  const base = exLink.checked ? [...TEMPLATE_COLUMNS, 'link'] : [...TEMPLATE_COLUMNS];
  return [...base, ...EXTRA_COLUMNS];
}

// Ancho por columna: plantilla, link y columnas extra.
function columnWidths(columns) {
  return columns.map((key, i) => {
    if (i < TEMPLATE_COLUMNS.length) return EXCEL_WIDTHS[i];
    if (key === 'link') return LINK_WIDTH;
    return EXTRA_WIDTH;
  });
}

// Solo filas activas. product_id siempre; header y section según sus casillas;
// link (URL del feed más el UTM) si la casilla Link está activa.
// Las columnas type-of-* se crean vacías.
function buildExcelRows(columns) {
  const active = state.rows.filter(r => r.activo);
  const missing = [];

  const data = active.map(r => {
    const productId = String(r.feedId || r.sku || '').trim();
    if (!productId) missing.push(state.rows.indexOf(r) + 1);

    const out = {};
    for (const col of columns) out[col] = '';
    out.product_id = productId;
    if (exTitle.checked) out.header = r.titleFound ? r.title : '';
    if (exChapter.checked) {
      const page = Number(r.pages?.[0]) || 1;
      out.section = sectionForPage(page) || page;
    }
    if (exLink.checked) out.link = finalUrl(r.url, state.utm);
    return out;
  });

  return { data, missing };
}

function solidFill(argb) {
  return { type: 'pattern', pattern: 'solid', fgColor: { argb } };
}

function styleHeader(ws) {
  const header = ws.getRow(1);
  header.height = 18;
  header.eachCell({ includeEmpty: true }, c => {
    c.fill = solidFill(HEADER_FILL);
    c.font = { name: 'Arial', size: 10, bold: true, color: { argb: 'FFFFFFFF' } };
    c.alignment = { vertical: 'middle', horizontal: 'left' };
    c.border = CELL_BORDER;
  });
}

function styleRow(row, i) {
  const fill = solidFill(i % 2 === 0 ? STRIPE_FILL : WHITE_FILL);
  row.eachCell({ includeEmpty: true }, c => {
    c.fill = fill;
    c.font = { name: 'Arial', size: 10 };
    c.alignment = { vertical: 'top' };
    c.border = CELL_BORDER;
  });
}

async function saveWorkbook(wb, name) {
  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

// Productos sin usar: desactivados, o activos sin ID en el feed.
const UNUSED_COLUMNS = [
  { header: 'ID en PDF', key: 'pdfId', width: 16 },
  { header: 'ID en feed', key: 'feedId', width: 16 },
  { header: 'Título en PDF', key: 'pdfTitle', width: 45 },
  { header: 'Título en feed', key: 'feedTitle', width: 45 },
  { header: 'Página', key: 'page', width: 10 },
  { header: 'Motivo', key: 'reason', width: 16 }
];

// Motivo por el que la fila no está lista; null si está activa y con ID en el feed.
// Mismo orden de comprobación que la columna "ID en feed" de la tabla.
function unusedReason(r) {
  if (!r.activo) return 'desactivado';
  if (r.feedId) return null;
  if (r.manual && r.feedCheck === undefined) return 'pendiente de revisar';
  if (r.feedError) return 'feed no disponible';
  if (!r.sku || r.sku === 'XXXXXX') return 'sin código';
  if (r.candidates && !r.picked) return 'varios matches sin elegir';
  return 'sin match';
}

function buildUnusedRows() {
  const out = [];
  for (const r of state.rows) {
    const reason = unusedReason(r);
    if (!reason) continue;
    out.push({
      pdfId: r.sku && r.sku !== 'XXXXXX' ? r.sku : '',
      feedId: r.feedId || '',
      pdfTitle: r.titleFound ? r.title : '',
      feedTitle: r.feedTitle || '',
      page: (r.pages || []).join(', '),
      reason
    });
  }
  return out;
}

async function downloadUnusedExcel() {
  const rows = buildUnusedRows();
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet('Sin usar', {
    views: [{ state: 'frozen', ySplit: 1, zoomScale: 70 }]
  });
  ws.columns = UNUSED_COLUMNS;
  styleHeader(ws);
  rows.forEach((d, i) => styleRow(ws.addRow(d), i));
  await saveWorkbook(wb, UNUSED_OUTPUT_NAME);
  return rows.length;
}

// Descarga los archivos elegidos con las pills del modal.
async function downloadExcel() {
  const parts = [];
  try {
    if (exBriefing.checked) {
      const msg = await downloadBriefing();
      if (!msg.ok) {
        setStatus(msg.text);
        return;
      }
      parts.push(msg.text);
    }
    if (exUnused.checked) {
      const unused = await downloadUnusedExcel();
      parts.push(`Productos sin usar: ${unused} fila(s).`);
    }
    setStatus(parts.join(' '));
  } catch (err) {
    setStatus('Error al exportar: ' + err.message);
    console.error(err);
  }
}

// Sin ninguna pill activa no hay nada que descargar.
function syncDownloadBtn() {
  dlExcelBtn.disabled = !exBriefing.checked && !exUnused.checked;
}

// Genera el Briefing File con el estilo de la plantilla y lo descarga.
async function downloadBriefing() {
  const columns = exportColumns();
  const { data, missing } = buildExcelRows(columns);

  if (missing.length) {
    return { ok: false, text: `No se exportó: ${missing.length} fila(s) activa(s) sin ID ni SKU (filas ${missing.join(', ')}).` };
  }
  if (!data.length) {
    return { ok: false, text: 'No hay filas activas para exportar.' };
  }

  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet(SHEET_NAME, {
    views: [{ state: 'frozen', xSplit: 2, ySplit: 1, zoomScale: 70 }]
  });

  const widths = columnWidths(columns);
  ws.columns = columns.map((key, i) => ({ header: key, key, width: widths[i] }));

  styleHeader(ws);

  const validations = buildValidations(wb);
  data.forEach((rowData, i) => {
    const row = ws.addRow(rowData);
    styleRow(row, i);
    for (const col of EXTRA_COLUMNS) {
      row.getCell(col).dataValidation = validations[col];
    }
  });

  await saveWorkbook(wb, OUTPUT_NAME);
  return { ok: true, text: `Excel exportado: ${data.length} filas${exLink.checked ? ' · con columna link' : ''}.` };
}

export function initExport() {
  dlExcelBtn.addEventListener('click', downloadExcel);
  exBriefing.addEventListener('change', syncDownloadBtn);
  exUnused.addEventListener('change', syncDownloadBtn);
  syncDownloadBtn();
}