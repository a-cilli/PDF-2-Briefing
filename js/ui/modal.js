import { exportModal, openExportBtn, dlExcelBtn } from './dom.js';
import { isOptionDialogOpen, closeOptionDialog } from './extraOptions.js';

export function openModal() {
  exportModal.hidden = false;
  document.body.classList.add('modal-open');
  dlExcelBtn.focus();
}

export function closeModal() {
  closeOptionDialog();
  exportModal.hidden = true;
  document.body.classList.remove('modal-open');
  openExportBtn.focus();
}

// Abre con el botón, cierra con la X, Cancelar, el fondo o la tecla Escape.
export function initModal() {
  openExportBtn.addEventListener('click', openModal);
  exportModal.querySelectorAll('[data-close]').forEach(el =>
    el.addEventListener('click', closeModal)
  );
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || exportModal.hidden) return;
    // Escape cierra primero el sub-modal de opciones, si está abierto.
    if (isOptionDialogOpen()) closeOptionDialog();
    else closeModal();
  });
}