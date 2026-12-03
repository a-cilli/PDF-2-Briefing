import { toast } from './dom.js';

let toastTimer = null;

// Muestra un mensaje breve abajo de la pantalla. `ms`: cuánto tiempo queda visible.
export function setStatus(msg, ms = 4500) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), ms);
}