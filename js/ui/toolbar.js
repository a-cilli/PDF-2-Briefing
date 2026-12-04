import { toggleTools, toolsRow } from './dom.js';
import { state } from '../state.js';

const tabs = () => toolsRow.querySelectorAll('.tool-tab');

// Abre o cierra el panel de una pestaña (Filtrar filas, Filtrar columnas, Imágenes).
function setPanel(tab, open) {
  const panel = document.getElementById(tab.dataset.panel);
  panel.hidden = !open;
  tab.setAttribute('aria-expanded', String(open));
}

// Punto en la pestaña cuando su panel está cerrado pero cambia lo que se ve en la tabla
// (hay un filtro de filas o columnas ocultas). Se llama cada vez que se dibuja la tabla.
export function syncToolTabs() {
  for (const tab of tabs()) {
    let on = false;
    if (tab.dataset.panel === 'panelRows') on = state.activeFilter !== 'all';
    if (tab.dataset.panel === 'panelCols') on = state.hiddenCols.size > 0;
    tab.classList.toggle('has-change', on);
  }
}

// Muestra u oculta la barra de herramientas y sus paneles. Todo empieza plegado en cada carga.
export function initToolsToggle() {
  toggleTools.addEventListener('click', () => {
    const willOpen = toolsRow.hidden;
    toolsRow.hidden = !willOpen;
    toggleTools.setAttribute('aria-expanded', String(willOpen));
  });

  for (const tab of tabs()) {
    tab.addEventListener('click', () => {
      setPanel(tab, tab.getAttribute('aria-expanded') !== 'true');
    });
  }
  syncToolTabs();
}
