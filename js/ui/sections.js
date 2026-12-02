import { state } from '../state.js';

// Sección en Horizon por página del PDF: { [página]: valor }.
// Solo vive en memoria (state.sections); no se guarda en el navegador y se vacía al cargar otro PDF.
const modal = document.getElementById('sectionsModal');
const openBtn = document.getElementById('openSections');
const body = document.getElementById('sectionsBody');
const scroller = modal.querySelector('.sections-scroll');

const load = () => state.sections;

function save(map) {
  const clean = {};
  for (const [page, value] of Object.entries(map)) {
    if (String(value).trim()) clean[page] = value;
  }
  state.sections = clean;
}

// Valor escrito para una página, o '' si no hay ninguno.
export function sectionForPage(page) {
  return String(state.sections[page] ?? '').trim();
}

export function syncSectionsButton() {
  openBtn.disabled = !state.numPages;
}

// ---------- Tabla ----------

const inputs = () => [...body.querySelectorAll('input')];

function render() {
  const map = load();
  body.innerHTML = '';
  for (let p = 1; p <= state.numPages; p++) {
    const tr = document.createElement('tr');
    tr.dataset.page = p;

    const tdPage = document.createElement('td');
    tdPage.className = 'sec-page';
    tdPage.textContent = p;

    const tdSec = document.createElement('td');
    tdSec.className = 'sec-cell';
    const input = document.createElement('input');
    input.type = 'text';
    input.value = map[p] ?? '';
    input.dataset.page = p;
    input.autocomplete = 'off';
    input.spellcheck = false;
    const handle = document.createElement('span');
    handle.className = 'fill-handle';
    handle.title = 'Arrastra para copiar hacia abajo';
    tdSec.append(input, handle);

    tr.append(tdPage, tdSec);
    body.appendChild(tr);
  }
}

function persistAll() {
  const map = {};
  for (const input of inputs()) map[input.dataset.page] = input.value;
  save(map);
}

// ---------- Arrastrar para rellenar (como en Excel) ----------

let drag = null; // { from, to, value }

function rowIndexAt(y) {
  const rows = [...body.rows];
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i].getBoundingClientRect();
    if (y < r.bottom) return i;
  }
  return rows.length - 1;
}

function paintRange() {
  [...body.rows].forEach((tr, i) =>
    tr.classList.toggle('fill-target', !!drag && i > drag.from && i <= drag.to)
  );
}

let scrollTimer = null;
let lastY = 0;

function autoScroll() {
  const box = scroller.getBoundingClientRect();
  const edge = 30;
  let dy = 0;
  if (lastY > box.bottom - edge) dy = 12;
  else if (lastY < box.top + edge) dy = -12;
  if (dy) {
    scroller.scrollTop += dy;
    drag.to = Math.max(drag.from, rowIndexAt(lastY));
    paintRange();
  }
}

function onMove(e) {
  if (!drag) return;
  lastY = e.clientY;
  drag.to = Math.max(drag.from, rowIndexAt(e.clientY));
  paintRange();
}

function onUp() {
  if (!drag) return;
  const all = inputs();
  for (let i = drag.from + 1; i <= drag.to; i++) all[i].value = drag.value;
  persistAll();
  drag = null;
  paintRange();
  clearInterval(scrollTimer);
  document.body.classList.remove('fill-dragging');
  window.removeEventListener('mousemove', onMove);
  window.removeEventListener('mouseup', onUp);
}

function onHandleDown(e) {
  const handle = e.target.closest('.fill-handle');
  if (!handle || e.button !== 0) return;
  e.preventDefault();
  const input = handle.previousElementSibling;
  const from = inputs().indexOf(input);
  drag = { from, to: from, value: input.value };
  lastY = e.clientY;
  document.body.classList.add('fill-dragging');
  scrollTimer = setInterval(autoScroll, 30);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onUp);
}

// ---------- Modal ----------

function openModal() {
  render();
  modal.hidden = false;
  document.body.classList.add('modal-open');
  inputs()[0]?.focus();
}

function closeModal() {
  persistAll();
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  openBtn.focus();
}

export function initSections() {
  openBtn.addEventListener('click', openModal);
  modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  body.addEventListener('input', persistAll);
  body.addEventListener('mousedown', onHandleDown);

  // Enter / flechas arriba-abajo para moverse entre celdas.
  body.addEventListener('keydown', e => {
    if (!['Enter', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
    const all = inputs();
    const i = all.indexOf(e.target);
    const next = e.key === 'ArrowUp' || (e.key === 'Enter' && e.shiftKey) ? i - 1 : i + 1;
    if (all[next]) {
      e.preventDefault();
      all[next].focus();
      all[next].select();
    }
  });
}
