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

const LINK_WIDTH = 60;
const EXTRA_WIDTH = 22;
const OBS_COLUMN = 'observaciones';
const OBS_WIDTH = 105; // cabe la explicación más larga en una línea
// Columnas de tipo: celdas vacías con desplegable (opciones en options.js).
const EXTRA_COLUMNS = ['splash_type', 'cta_type', 'packshot_type'];
const LISTS_SHEET = 'listas';
const INLINE_LIMIT = 255; // Excel no admite listas en línea más largas.

// Fallo de cada fila: dos tonos de su color (claro en las filas blancas, oscuro en las grises,
// siguiendo el rayado alterno) y explicación para "observaciones".
const FAILS = {
  disabled:      { light: 'FFE8E8E8', dark: 'FFD0D0D0', text: 'Desactivado: la fila se desactivó durante la revisión.' },
  manualPending: { light: 'FFDCE9F6', dark: 'FFBDD7EE', text: 'Manual pendiente de revisar: la fila manual todavía no se ha buscado en el feed.' },
  manualMissing: { light: 'FFF1DFFC', dark: 'FFE0C2F7', text: 'Manual sin match: el código de la fila manual no está en el feed.' },
  feedDown:      { light: 'FFFCE1CF', dark: 'FFF6C4A4', text: 'Feed no disponible: no se pudo consultar el feed para esta fila.' },
  noCode:        { light: 'FFFFE8F3', dark: 'FFFFCFE5', text: 'Sin código: no se encontró un código de producto en el PDF.' },
  multiPending:  { light: 'FFFFF2C4', dark: 'FFFFE38A', text: 'Varios matches sin elegir: el código coincide con varios productos del feed y no se eligió ninguno.' },
  notInFeed:     { light: 'FFFFE0E4', dark: 'FFFFC4CC', text: 'No está en el feed: el código del PDF no coincide con ningún producto del feed.' }
};

// Clave de FAILS para la fila, o null si está activa y con ID en el feed (match).
// Mismo orden de comprobación que la columna "ID en feed" de la tabla.
function failKey(r) {
  if (!r.activo) return 'disabled';
  if (r.feedId) return null;
  if (r.manual && r.feedCheck === undefined) return 'manualPending';
  if (r.feedError) return 'feedDown';
  if (!r.sku || r.sku === 'XXXXXX') return 'noCode';
  if (r.candidates && !r.picked) return 'multiPending';
  if (r.manual) return 'manualMissing';
  return 'notInFeed';
}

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

// Plantilla, luego "link" si su casilla está activa, las columnas de tipo (siempre vacías)
// y, si se incluyen los fallidos, "observaciones" al final.
function exportColumns(withFailed) {
  const base = exLink.checked ? [...TEMPLATE_COLUMNS, 'link'] : [...TEMPLATE_COLUMNS];
  const cols = [...base, ...EXTRA_COLUMNS];
  if (withFailed) cols.push(OBS_COLUMN);
  return cols;
}

// Ancho por columna: plantilla, link, columnas extra y observaciones.
function columnWidths(columns) {
  return columns.map((key, i) => {
    if (i < TEMPLATE_COLUMNS.length) return EXCEL_WIDTHS[i];
    if (key === 'link') return LINK_WIDTH;
    if (key === OBS_COLUMN) return OBS_WIDTH;
    return EXTRA_WIDTH;
  });
}

// Una fila del Excel. product_id = ID del feed (o el código del PDF si no hay);
// header y section según sus casillas; link (URL del feed más el UTM) si la casilla
// Link está activa. Las columnas type-of-* se crean vacías.
function rowData(r, columns) {
  const out = {};
  for (const col of columns) out[col] = '';
  const sku = r.sku && r.sku !== 'XXXXXX' ? r.sku : '';
  out.product_id = String(r.feedId || sku).trim();
  if (exTitle.checked) out.header = r.titleFound ? r.title : '';
  if (exChapter.checked) {
    const page = Number(r.pages?.[0]) || 1;
    out.section = sectionForPage(page) || page;
  }
  if (exLink.checked) out.link = finalUrl(r.url, state.utm);
  return out;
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

// Rayado alterno para todas las filas: gris/blanco con match, tono oscuro/claro del color del motivo si falló.
function styleRow(row, i, fail) {
  const even = i % 2 === 0;
  const fill = solidFill(fail ? (even ? fail.dark : fail.light) : (even ? STRIPE_FILL : WHITE_FILL));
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

// Un solo Excel. Las pills eligen qué filas entran: con match (activas y con ID
// en el feed) y/o fallidas (resaltadas con el color de su motivo y explicadas en
// "observaciones"). Las filas mantienen el orden de la tabla.
async function downloadExcel() {
  const withMatched = exBriefing.checked;
  const withFailed = exUnused.checked;
  try {
    const picked = [];
    for (const r of state.rows) {
      const key = failKey(r);
      if (key ? withFailed : withMatched) picked.push({ r, fail: key ? FAILS[key] : null });
    }
    if (!picked.length) {
      setStatus('No hay filas para exportar con las opciones elegidas.');
      return;
    }

    const columns = exportColumns(withFailed);
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet(SHEET_NAME, {
      views: [{ state: 'frozen', xSplit: 2, ySplit: 1, zoomScale: 70 }]
    });
    const widths = columnWidths(columns);
    ws.columns = columns.map((key, i) => ({ header: key, key, width: widths[i] }));
    styleHeader(ws);

    const validations = buildValidations(wb);
    let failed = 0;
    let i = 0;
    for (const { r, fail } of picked) {
      const data = rowData(r, columns);
      if (fail) data[OBS_COLUMN] = fail.text;
      const row = ws.addRow(data);
      styleRow(row, i++, fail);
      if (fail) failed++;
      for (const col of EXTRA_COLUMNS) row.getCell(col).dataValidation = validations[col];
    }

    await saveWorkbook(wb, OUTPUT_NAME);
    const parts = [`Excel exportado: ${picked.length} filas`];
    if (withMatched) parts.push(`${picked.length - failed} con match`);
    if (withFailed) parts.push(`${failed} fallidas`);
    if (exLink.checked) parts.push('con columna link');
    setStatus(parts.join(' · ') + '.');
  } catch (err) {
    setStatus('Error al exportar: ' + err.message);
    console.error(err);
  }
}

// Sin ninguna pill activa no hay nada que descargar.
function syncDownloadBtn() {
  dlExcelBtn.disabled = !exBriefing.checked && !exUnused.checked;
}

// Las pills se recuerdan en este navegador (localStorage).
const PILLS_KEY = 'exportPills';

function loadPills() {
  try {
    const saved = JSON.parse(localStorage.getItem(PILLS_KEY));
    if (saved && typeof saved === 'object') {
      if (typeof saved.matched === 'boolean') exBriefing.checked = saved.matched;
      if (typeof saved.failed === 'boolean') exUnused.checked = saved.failed;
    }
  } catch { /* valor corrupto: se quedan los valores por defecto */ }
}

function savePills() {
  localStorage.setItem(PILLS_KEY, JSON.stringify({ matched: exBriefing.checked, failed: exUnused.checked }));
}

function onPillChange() {
  savePills();
  syncDownloadBtn();
}

export function initExport() {
  dlExcelBtn.addEventListener('click', downloadExcel);
  loadPills();
  exBriefing.addEventListener('change', onPillChange);
  exUnused.addEventListener('change', onPillChange);
  syncDownloadBtn();
}
