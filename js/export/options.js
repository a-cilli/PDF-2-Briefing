// Opciones de los desplegables de las columnas de tipo del Excel.
// Las de fábrica son fijas; las manuales se guardan en localStorage.

const STORAGE_KEY = 'pdfCrawler.extraOptions';

export const DEFAULT_OPTIONS = {
  cta_type: ['Clean /W Token', 'Plus /W Token', 'Blanco', 'Verde', 'Clean', 'Plus'],
  packshot_type: ['Option-1', 'Option-2'],
  splash_type: [
    'None', 'Oferta_01', 'Oferta_02', 'Nuevo', 'COLECCION_COMPLETA_01', 'COLECCION_COMPLETA_02',
    'Transparente', 'Coppel_motos-01', 'Coppel_motos-03', 'Frio/Calor', 'Usa_tu_Credito',
    'Entrega', 'Exclusivo', 'Garantia'
  ]
};

export const OPTION_KEYS = Object.keys(DEFAULT_OPTIONS);

function loadCustom() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    const out = {};
    for (const key of OPTION_KEYS) {
      out[key] = Array.isArray(saved[key]) ? saved[key].filter(v => typeof v === 'string') : [];
    }
    return out;
  } catch {
    return Object.fromEntries(OPTION_KEYS.map(k => [k, []]));
  }
}

const custom = loadCustom();

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(custom));
}

export function customOptions(key) {
  return custom[key];
}

// Todas las opciones de una columna: primero las de fábrica, luego las manuales.
export function allOptions(key) {
  return [...DEFAULT_OPTIONS[key], ...custom[key]];
}

// Devuelve un mensaje de error, o null si el valor es válido para esa columna.
// `ignoreIndex` es la opción manual que se está editando (no cuenta como duplicada).
export function validateOption(key, value, ignoreIndex = -1) {
  if (!value) return 'Escribe un valor.';
  const lower = value.toLowerCase();
  const dupDefault = DEFAULT_OPTIONS[key].some(v => v.toLowerCase() === lower);
  const dupCustom = custom[key].some((v, i) => i !== ignoreIndex && v.toLowerCase() === lower);
  if (dupDefault || dupCustom) return 'Esa opción ya existe.';
  return null;
}

export function addOption(key, value) {
  custom[key].push(value);
  save();
}

export function updateOption(key, index, value) {
  custom[key][index] = value;
  save();
}

// Copia de las opciones manuales, para guardarlas en el proyecto.
export function exportCustomOptions() {
  return Object.fromEntries(OPTION_KEYS.map(k => [k, [...custom[k]]]));
}

// Agrega las opciones de un proyecto que aún no existen. Devuelve cuántas se agregaron.
export function importCustomOptions(saved) {
  let added = 0;
  for (const key of OPTION_KEYS) {
    const list = Array.isArray(saved?.[key]) ? saved[key] : [];
    for (const v of list) {
      if (typeof v !== 'string' || !v.trim()) continue;
      if (validateOption(key, v)) continue;   // ya existe
      custom[key].push(v);
      added++;
    }
  }
  if (added) save();
  return added;
}

export function removeOption(key, index) {
  custom[key].splice(index, 1);
  save();
}
