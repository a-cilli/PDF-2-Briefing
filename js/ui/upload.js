import { dropZone, progressText, uploadError, fileInput } from './dom.js';
import { state } from '../state.js';
import { readPdf } from '../pdf/reader.js';
import { extract } from '../pdf/card.js';
import { enrichFromFeed } from '../feed/lookup.js';
import { waitForFeed } from '../feed/status.js';
import { setStatus } from './toast.js';
import { showWorkspace, setBusy, showUploadError } from './views.js';
import { renderSidebar } from './preview.js';
import { renderTable } from './table.js';
import { readProjectFile, checkPdfName, checkPdfContent, applyProject } from '../project/restore.js';

const isPdf = f => /\.pdf$/i.test(f.name) || f.type === 'application/pdf';
const isJson = f => /\.json$/i.test(f.name) || f.type === 'application/json';

// Lee el PDF, busca códigos y títulos, espera el feed y muestra el espacio de trabajo.
// Con `project` (Continuar un proyecto), al final aplica los cambios guardados en el JSON.
export async function handleFile(file, project = null) {
  if (!file) return;
  if (!isPdf(file)) {
    showUploadError('Ese archivo no es un PDF.');
    return;
  }

  uploadError.hidden = true;
  if (project) {
    try {
      checkPdfName(project, file);
    } catch (err) {
      showUploadError(err.message);
      return;
    }
  }
  setBusy(true);
  state.activeFilter = 'all';

  try {
    const doc = await readPdf(file, msg => (progressText.textContent = msg));

    progressText.textContent = 'Buscando códigos y títulos…';
    const result = extract(doc);
    const autoRows = result.products;
    autoRows.forEach((r, i) => {
      r.activo = true;
      r.manual = false;
      r.boxes = [];
      r.pdfIndex = i;   // identifica la fila en un proyecto guardado
    });
    if (project) checkPdfContent(project, doc.numPages, autoRows);

    state.fileName = file.name;
    state.lastName = file.name.replace(/\.pdf$/i, '');
    state.numPages = doc.numPages;
    state.sections = {};
    state.rows = autoRows;

    // La tabla no se muestra hasta que el feed esté listo.
    progressText.textContent = 'PDF listo. Esperando el feed…';
    let feedOk = true;
    let feedMsg = '';
    try {
      await waitForFeed(msg => (progressText.textContent = msg));

      progressText.textContent = 'Consultando feed local…';
      await enrichFromFeed(state.rows);
      feedMsg = `${doc.numPages} páginas · ${result.hitCount} códigos encontrados.`;
    } catch (feedErr) {
      // Sin feed utilizable: las filas se muestran marcadas con el error.
      feedOk = false;
      state.rows.forEach(r => (r.feedError = feedErr.message));
      feedMsg = `Sin feed: ${feedErr.message}. Revisa que feed_server.py esté corriendo.`;
      console.error(feedErr);
    }

    if (project) {
      progressText.textContent = 'Aplicando los cambios del proyecto…';
      const warnings = await applyProject(project, autoRows, feedOk);
      if (!feedOk) setStatus(feedMsg + ' Los productos elegidos de multimatch no se pudieron aplicar.', 9000);
      else if (warnings.length) {
        console.warn('Avisos al continuar el proyecto:', warnings);
        const shown = warnings.slice(0, 3).join(' · ');
        const more = warnings.length > 3 ? ` · y ${warnings.length - 3} más (ver consola)` : '';
        setStatus(`Proyecto restaurado con ${warnings.length} aviso(s): ${shown}${more}`, 12000);
      } else setStatus('Proyecto restaurado.');
    } else {
      setStatus(feedMsg);
    }

    // Después de aplicar el proyecto, así también salen los rectángulos dibujados que traía.
    renderSidebar(doc, state.rows);
    showWorkspace();
    renderTable();
  } catch (err) {
    showUploadError((project ? '' : 'Error al procesar el PDF: ') + err.message);
    console.error(err);
  } finally {
    setBusy(false);
  }
}

// Une una zona de arrastrar y soltar con su input de archivo.
function bindDrop(zone, input, onFile) {
  zone.addEventListener('click', () => input.click());
  zone.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      input.click();
    }
  });
  input.addEventListener('change', () => {
    if (input.files[0]) onFile(input.files[0]);
    input.value = '';
  });
  ['dragenter', 'dragover'].forEach(ev =>
    zone.addEventListener(ev, e => {
      e.preventDefault();
      zone.classList.add('over');
    })
  );
  ['dragleave', 'drop'].forEach(ev =>
    zone.addEventListener(ev, e => {
      e.preventDefault();
      zone.classList.remove('over');
    })
  );
  zone.addEventListener('drop', e => {
    if (e.dataTransfer.files[0]) onFile(e.dataTransfer.files[0]);
  });
}

// ---------- Proyecto nuevo / Continuar un proyecto ----------

const modeBtns = [...document.querySelectorAll('[data-mode]')];
const projectZone = document.getElementById('projectZone');
const projPdfZone = document.getElementById('projPdf');
const projJsonZone = document.getElementById('projJson');
const projPdfInput = document.getElementById('projPdfInput');
const projJsonInput = document.getElementById('projJsonInput');

const picked = { pdf: null, json: null };

function setMode(mode) {
  modeBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
  dropZone.hidden = mode !== 'new';
  projectZone.hidden = mode !== 'continue';
  uploadError.hidden = true;
}

// Muestra el nombre del archivo elegido en su mitad de la caja.
function showPicked(zone, file) {
  zone.classList.toggle('filled', Boolean(file));
  zone.querySelector('.proj-file').textContent = file ? file.name : '';
}

// Con los dos archivos elegidos, se continúa el proyecto.
async function tryContinue() {
  if (!picked.pdf || !picked.json) return;
  let project;
  try {
    project = await readProjectFile(picked.json);
  } catch (err) {
    showUploadError(err.message);
    return;
  }
  // Mientras se procesa, se ve la caja normal con el spinner.
  projectZone.hidden = true;
  dropZone.hidden = false;
  modeBtns.forEach(b => (b.disabled = true));
  await handleFile(picked.pdf, project);
  modeBtns.forEach(b => (b.disabled = false));
  // Si hubo un error se vuelve a la caja dividida para cambiar un archivo.
  if (!uploadError.hidden) {
    const msg = uploadError.textContent;
    setMode('continue');
    showUploadError(msg);
  }
}

function initProjectMode() {
  modeBtns.forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));

  bindDrop(projPdfZone, projPdfInput, f => {
    if (!isPdf(f)) return showUploadError('Ese archivo no es un PDF.');
    uploadError.hidden = true;
    picked.pdf = f;
    showPicked(projPdfZone, f);
    tryContinue();
  });
  bindDrop(projJsonZone, projJsonInput, f => {
    if (!isJson(f)) return showUploadError('Ese archivo no es un JSON.');
    uploadError.hidden = true;
    picked.json = f;
    showPicked(projJsonZone, f);
    tryContinue();
  });
}

// Clic, teclado, arrastrar y soltar en la zona de subida.
export function initUpload() {
  bindDrop(dropZone, fileInput, f => handleFile(f));
  initProjectMode();

  // Evita que el navegador abra el archivo si se suelta fuera de la zona.
  window.addEventListener('dragover', e => e.preventDefault());
  window.addEventListener('drop', e => e.preventDefault());
}
