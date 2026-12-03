// "Opciones avanzadas" del modal de exportación: muestra las opciones de cada
// columna de tipo como pills y permite crear, editar y borrar opciones manuales.
import {
  OPTION_KEYS, DEFAULT_OPTIONS, customOptions,
  validateOption, addOption, updateOption, removeOption
} from '../export/options.js';

const advToggle = document.getElementById('advToggle');
const advSection = document.getElementById('advSection');
const advGroups = document.getElementById('advGroups');
const optDialog = document.getElementById('optDialog');
const optForm = document.getElementById('optForm');
const optTitle = document.getElementById('optTitle');
const optInput = document.getElementById('optInput');
const optError = document.getElementById('optError');
const optSubmit = document.getElementById('optSubmit');

// Opción que se está creando (index = -1) o editando.
let editing = null;

function pill(text, className) {
  const el = document.createElement('span');
  el.className = className;
  el.textContent = text;
  return el;
}

function iconButton(symbol, label, action, key, index) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'pill-icon';
  b.textContent = symbol;
  b.title = label;
  b.setAttribute('aria-label', `${label}: ${customOptions(key)[index]}`);
  b.dataset.action = action;
  b.dataset.key = key;
  b.dataset.index = index;
  return b;
}

function render() {
  advGroups.replaceChildren(...OPTION_KEYS.map(key => {
    const group = document.createElement('div');
    group.className = 'adv-group';

    const title = document.createElement('div');
    title.className = 'adv-title';
    title.textContent = key;

    const pills = document.createElement('div');
    pills.className = 'pills';
    for (const v of DEFAULT_OPTIONS[key]) pills.append(pill(v, 'pill'));
    customOptions(key).forEach((v, i) => {
      const p = pill(v, 'pill custom');
      const actions = document.createElement('span');
      actions.className = 'pill-actions';
      const inner = document.createElement('span');
      inner.className = 'pill-actions-inner';
      actions.append(inner);
      inner.append(
        iconButton('✎', 'Editar', 'edit', key, i),
        iconButton('×', 'Eliminar', 'delete', key, i)
      );
      p.append(actions);
      pills.append(p);
    });

    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'pill-add';
    add.textContent = '+';
    add.title = `Añadir opción a ${key}`;
    add.setAttribute('aria-label', add.title);
    add.dataset.action = 'add';
    add.dataset.key = key;
    pills.append(add);

    group.append(title, pills);
    return group;
  }));
}

function showError(msg) {
  optError.textContent = msg || '';
  optError.hidden = !msg;
}

function openDialog(key, index = -1) {
  editing = { key, index };
  const isEdit = index >= 0;
  optTitle.textContent = isEdit ? `Editar opción · ${key}` : `Nueva opción · ${key}`;
  optSubmit.textContent = isEdit ? 'Guardar' : 'Añadir';
  optInput.value = isEdit ? customOptions(key)[index] : '';
  showError(null);
  optDialog.hidden = false;
  optInput.focus();
  optInput.select();
}

// Vuelve a dibujar las pills (por ejemplo, tras cargar las opciones de un proyecto).
export function refreshExtraOptions() {
  render();
}

export function isOptionDialogOpen() {
  return !optDialog.hidden;
}

export function closeOptionDialog() {
  optDialog.hidden = true;
  editing = null;
}

export function initExtraOptions() {
  render();

  advToggle.addEventListener('click', () => {
    const open = advSection.hidden;
    advSection.hidden = !open;
    advToggle.setAttribute('aria-expanded', String(open));
  });

  advGroups.addEventListener('click', e => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, key } = btn.dataset;
    const index = Number(btn.dataset.index);
    if (action === 'add') openDialog(key);
    else if (action === 'edit') openDialog(key, index);
    else if (action === 'delete') {
      removeOption(key, index);
      render();
    }
  });

  optForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!editing) return;
    const { key, index } = editing;
    const value = optInput.value.trim();
    const error = validateOption(key, value, index);
    if (error) {
      showError(error);
      optInput.focus();
      return;
    }
    if (index >= 0) updateOption(key, index, value);
    else addOption(key, value);
    closeOptionDialog();
    render();
  });

  optDialog.querySelectorAll('[data-opt-cancel]').forEach(el =>
    el.addEventListener('click', closeOptionDialog)
  );
  optInput.addEventListener('input', () => showError(null));
}
