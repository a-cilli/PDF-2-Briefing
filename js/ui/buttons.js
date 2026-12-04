import { setStatus } from './toast.js';

const COPY_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
</svg>`;

const CHECK_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M20 6L9 17l-5-5"/>
</svg>`;

const LINK_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
</svg>`;

// Copia texto al portapapeles. Si la API moderna no está disponible, usa un campo oculto.
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    if (!ok) throw new Error('el navegador bloqueó el portapapeles');
  }
}

// Añade un botón de copiar al borde derecho de la celda.
// getText se llama al hacer clic, así siempre copia el valor actual.
// Si no hay texto, no añade el botón.
export function withCopy(td, getText) {
  if (!getText()) return td;

  td.classList.add('copyable');

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-btn';
  btn.title = 'Copiar';
  btn.setAttribute('aria-label', 'Copiar texto');
  btn.innerHTML = COPY_SVG;

  btn.addEventListener('click', async e => {
    e.stopPropagation();
    e.preventDefault();
    const text = getText();
    try {
      await copyText(text);
      btn.innerHTML = CHECK_SVG;
      btn.classList.add('done');
      setTimeout(() => {
        btn.innerHTML = COPY_SVG;
        btn.classList.remove('done');
      }, 1200);
      const preview = text.length > 60 ? text.slice(0, 60) + '…' : text;
      setStatus(`Copiado: ${preview}`);
    } catch (err) {
      setStatus('No se pudo copiar: ' + err.message);
    }
  });

  // Doble clic en el botón no debe abrir la edición de la celda.
  btn.addEventListener('dblclick', e => e.stopPropagation());

  td.appendChild(btn);
  return td;
}

const PASTE_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>
</svg>`;

// Añade un botón de pegar: reemplaza el valor de la celda por el texto del portapapeles.
// Va a la izquierda del botón de copiar (si lo hay). Si el portapapeles no tiene texto, no cambia nada.
export function withPaste(td, onPaste) {
  const hasCopy = !!td.querySelector('.copy-btn');
  td.classList.add('copyable', hasCopy ? 'has-two-btns' : 'has-paste');

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-btn paste-btn' + (hasCopy ? ' second' : '');
  btn.title = 'Pegar (reemplaza el texto)';
  btn.setAttribute('aria-label', 'Pegar texto del portapapeles');
  btn.innerHTML = PASTE_SVG;

  btn.addEventListener('click', async e => {
    e.stopPropagation();
    e.preventDefault();
    let text;
    try {
      text = await navigator.clipboard.readText();
    } catch {
      setStatus('No se pudo leer el portapapeles: el navegador bloqueó el permiso.');
      return;
    }
    text = text.replace(/\s+/g, ' ').trim();
    if (!text) {
      setStatus('El portapapeles no tiene texto.');
      return;
    }
    onPaste(text);
    const preview = text.length > 60 ? text.slice(0, 60) + '…' : text;
    setStatus(`Pegado: ${preview}`);
  });

  // Doble clic en el botón no debe abrir la edición de la celda.
  btn.addEventListener('dblclick', e => e.stopPropagation());

  td.appendChild(btn);
  return td;
}

const PICK_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><path d="M9 9h6M12 9v7"/>
</svg>`;

// Añade un botón "leer del PDF": al hacer clic se dibuja un rectángulo en la vista previa
// y su texto reemplaza el de la celda (ver draw.js). Va a la izquierda de los demás botones.
export function withPick(td, onClick) {
  const others = td.querySelectorAll('.copy-btn').length;
  td.classList.add('copyable');
  td.style.paddingRight = `${(others + 1) * 30 + 12}px`;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-btn pick-btn';
  btn.style.right = `${6 + others * 30}px`;
  btn.title = 'Leer del PDF: dibuja un rectángulo sobre el texto';
  btn.setAttribute('aria-label', 'Leer el texto de un rectángulo del PDF');
  btn.innerHTML = PICK_SVG;

  btn.addEventListener('click', e => {
    e.stopPropagation();
    e.preventDefault();
    onClick();
  });
  btn.addEventListener('dblclick', e => e.stopPropagation());

  td.appendChild(btn);
  return td;
}

// Añade un botón de enlace al borde derecho de la celda.
// Abre la URL sin querystring (todo lo que va desde "?") en una pestaña nueva.
export function withOpenLink(td, getUrl) {
  if (!getUrl()) return td;

  td.classList.add('copyable');

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-btn';
  btn.title = 'Abrir enlace en una pestaña nueva';
  btn.setAttribute('aria-label', 'Abrir enlace');
  btn.innerHTML = LINK_SVG;

  btn.addEventListener('click', e => {
    e.stopPropagation();
    e.preventDefault();
    const base = getUrl().split('?')[0];
    window.open(base, '_blank', 'noopener');
  });

  // Doble clic en el botón no debe abrir la edición de la celda.
  btn.addEventListener('dblclick', e => e.stopPropagation());

  td.appendChild(btn);
  return td;
}