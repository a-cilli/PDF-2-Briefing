// Dibujar en la vista previa: botón "Dibujar" (aparece al pasar el mouse por la vista previa).
// Con el modo activo, arrastrar sobre una página crea un rectángulo morado y una fila manual
// en esa página, colocada en la tabla según su posición (arriba a abajo, izquierda a derecha).
// Esc o el mismo botón salen del modo.
// También: "elegir texto" (startPick) — un solo rectángulo cuyo texto del PDF va a una celda.
import { sidebar } from './dom.js';
import { state, requestRender } from '../state.js';
import { SAME_ROW_TOL } from '../config.js';
import { addBox, pageSize, pageEl, pageItems, openSidebar } from './preview.js';
import { createManualRow } from './table.js';
import { setStatus } from './toast.js';

const MIN_PX = 6;   // un rectángulo más chico que esto en pantalla se ignora (fue un clic)

let btn = null;

const PEN_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>
</svg>`;
const X_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true">
  <path d="M6 6l12 12M18 6L6 18"/>
</svg>`;

function setDrawing(on) {
  sidebar.classList.toggle('drawing', on);
  btn.innerHTML = on ? `${X_SVG}<span>Terminar</span>` : `${PEN_SVG}<span>Dibujar</span>`;
  btn.title = on
    ? 'Salir del modo dibujo (Esc)'
    : 'Dibuja un rectángulo sobre la página para crear un producto manual';
  btn.setAttribute('aria-pressed', String(on));
}

const isDrawing = () => sidebar.classList.contains('drawing');

/* ---------------- Orden en la tabla ---------------- */

// Centro vertical: así un rectángulo grande y el recuadro de un código se comparan igual.
const midY = l => l.y - l.h / 2;

// ¿a va antes que b en la lectura? Misma fila (SAME_ROW_TOL) → izquierda a derecha.
function readsBefore(a, b) {
  if (Math.abs(midY(a) - midY(b)) <= SAME_ROW_TOL) return a.x < b.x;
  return midY(a) < midY(b);
}

// Posición en state.rows para una fila nueva con esta ubicación.
// Va delante de la primera fila de la misma página que se lee después de ella;
// si no hay ninguna, detrás de la última fila de esa página; si la página no tiene filas,
// delante de la primera fila de una página posterior.
function insertIndex(loc) {
  let lastOnPage = -1;
  let firstLater = -1;
  state.rows.forEach((r, i) => {
    if (firstLater >= 0 && lastOnPage >= 0) return;
    const pg = r.pages?.[0];
    if (pg === loc.page) {
      lastOnPage = i;
      const other = (r.locs || []).find(l => l.page === loc.page);
      if (other && firstLater < 0 && readsBefore(loc, other)) firstLater = i;
    }
  });
  if (firstLater >= 0) return firstLater;
  if (lastOnPage >= 0) return lastOnPage + 1;
  const next = state.rows.findIndex(r => (r.pages?.[0] ?? 0) > loc.page);
  return next >= 0 ? next : state.rows.length;
}

/* ---------------- Leer texto de un rectángulo ---------------- */

// Texto del PDF dentro del rectángulo (loc en puntos; loc.y = borde inferior).
// Una línea entra si su centro vertical cae dentro; de cada línea entran las palabras
// cuyo centro horizontal cae dentro (la posición de cada letra se estima por proporción).
// Las copias superpuestas del mismo texto (el PDF a veces lo dibuja dos veces) se cuentan una vez.
export function textInRect(loc) {
  const top = loc.y - loc.h;
  const left = loc.x;
  const right = loc.x + loc.w;
  const seen = new Set();
  const words = [];

  for (const it of pageItems(loc.page)) {
    const mid = it.y - it.height / 2;
    if (mid < top || mid > loc.y) continue;
    const key = `${Math.round(it.x)}|${Math.round(it.y)}|${it.text}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const charW = it.width / (it.text.length || 1);
    for (const m of it.text.matchAll(/\S+/g)) {
      const cx = it.x + charW * (m.index + m[0].length / 2);
      if (cx >= left && cx <= right) words.push({ text: m[0], x: it.x + charW * m.index, y: it.y });
    }
  }

  // Orden de lectura: líneas de arriba a abajo, palabras de izquierda a derecha.
  words.sort((a, b) => a.y - b.y || a.x - b.x);
  const lines = [];
  for (const w of words) {
    const line = lines[lines.length - 1];
    if (line && Math.abs(line.y - w.y) < 2) line.words.push(w);
    else lines.push({ y: w.y, words: [w] });
  }
  return lines
    .map(l => l.words.sort((a, b) => a.x - b.x).map(w => w.text).join(' '))
    .join(' ')
    .replace(/(\p{L})- (\p{Ll})/gu, '$1$2')   // une palabras cortadas con guion al final de línea
    .replace(/\s+/g, ' ')
    .trim();
}

/* ---------------- Elegir texto para una celda ---------------- */

let pick = null;   // { onText } mientras se espera el rectángulo de un título

const PICK_HINT = 'Dibuja un rectángulo sobre el texto en la vista previa · Esc cancela';

// Abre la vista previa en la página de la fila y espera un rectángulo.
// Al soltar, llama a onText con el texto encontrado (solo una vez).
export function startPick(r, onText) {
  if (isDrawing()) setDrawing(false);
  endPick();
  openSidebar();
  pick = { onText, row: r };
  sidebar.classList.add('picking');
  // Resalta (con un pulso lento) el recuadro numerado y la fila de la tabla
  // hasta que se dibuje el rectángulo o se cancele, para ver a qué fila va el texto.
  setPickTarget(r, true);

  const target = r.boxes?.[0] || pageEl(r.pages?.[0])?.parentElement;
  target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  setStatus(PICK_HINT, 15000);
}

export const isPickRow = r => pick?.row === r;

function setPickTarget(r, on) {
  for (const el of r.boxes || []) el.classList.toggle('pick-target', on);
  r.rowEl?.classList.toggle('pick-target', on);
}

function endPick() {
  if (pick) setPickTarget(pick.row, false);
  pick = null;
  sidebar.classList.remove('picking');
}

/* ---------------- Arrastre ---------------- */

function onPointerDown(e) {
  if ((!isDrawing() && !pick) || e.button !== 0) return;
  const pageDiv = e.target.closest('.page');
  if (!pageDiv) return;
  const page = Number(pageDiv.dataset.page);
  const size = pageSize(page);
  if (!size) return;

  e.preventDefault();
  pageDiv.setPointerCapture(e.pointerId);

  const rect = pageDiv.getBoundingClientRect();
  const clampX = x => Math.min(Math.max(x - rect.left, 0), rect.width);
  const clampY = y => Math.min(Math.max(y - rect.top, 0), rect.height);
  const x0 = clampX(e.clientX);
  const y0 = clampY(e.clientY);
  let x1 = x0;
  let y1 = y0;

  const draft = document.createElement('div');
  draft.className = 'hit draft' + (pick ? ' pick' : '');
  pageDiv.appendChild(draft);

  const paint = () => {
    draft.style.left = (Math.min(x0, x1) / rect.width) * 100 + '%';
    draft.style.top = (Math.min(y0, y1) / rect.height) * 100 + '%';
    draft.style.width = (Math.abs(x1 - x0) / rect.width) * 100 + '%';
    draft.style.height = (Math.abs(y1 - y0) / rect.height) * 100 + '%';
  };
  paint();

  const onMove = ev => {
    x1 = clampX(ev.clientX);
    y1 = clampY(ev.clientY);
    paint();
  };
  const finish = ev => {
    pageDiv.removeEventListener('pointermove', onMove);
    pageDiv.removeEventListener('pointerup', finish);
    pageDiv.removeEventListener('pointercancel', finish);
    draft.remove();
    if (ev.type === 'pointercancel') return;
    if (Math.abs(x1 - x0) < MIN_PX || Math.abs(y1 - y0) < MIN_PX) return;

    // Pantalla → puntos del PDF. loc.y es el borde inferior, igual que en los códigos.
    const sx = size.w / rect.width;
    const sy = size.h / rect.height;
    const round = n => Math.round(n * 100) / 100;
    const h = round(Math.abs(y1 - y0) * sy);
    const loc = {
      page,
      x: round(Math.min(x0, x1) * sx),
      y: round(Math.max(y0, y1) * sy),
      w: round(Math.abs(x1 - x0) * sx),
      h
    };

    if (pick) {
      const { onText } = pick;
      endPick();
      const text = textInRect(loc);
      if (text) onText(text);
      else setStatus('No se encontró texto en ese rectángulo. El texto puede ser parte de una imagen.');
      return;
    }
    createDrawnRow(loc);
  };
  pageDiv.addEventListener('pointermove', onMove);
  pageDiv.addEventListener('pointerup', finish);
  pageDiv.addEventListener('pointercancel', finish);
}

function createDrawnRow(loc) {
  const r = createManualRow(loc.page);
  r.locs = [loc];
  state.rows.splice(insertIndex(loc), 0, r);
  addBox(r, loc);
  // Si un filtro ocultaría la fila nueva, se quita para poder escribir su SKU.
  state.activeFilter = 'all';
  state.pendingEdit = r;   // la tabla abre su celda SKU
  requestRender();
  setStatus(`Producto manual creado en la página ${loc.page}. Escribe su SKU.`);
}

/* ---------------- Inicio ---------------- */

export function initDraw() {
  const bar = document.createElement('div');
  bar.className = 'draw-bar';
  btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'draw-btn';
  bar.appendChild(btn);
  sidebar.prepend(bar);
  setDrawing(false);

  btn.addEventListener('click', () => {
    endPick();
    setDrawing(!isDrawing());
  });
  sidebar.addEventListener('pointerdown', onPointerDown);

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || (!isDrawing() && !pick)) return;
    // Esc dentro de una celda en edición es para cancelar esa edición.
    if (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (pick) {
      endPick();
      setStatus('Lectura de texto cancelada.');
    } else setDrawing(false);
  });
}
