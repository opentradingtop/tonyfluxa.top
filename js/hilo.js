// El motor de ajedrez y su entrenador (rust/ajedrez) en un hilo aparte: pensar no para la pagina.
import { arranca, pide, bytes } from './nucleo.js';
const lista = arranca();
onmessage = async ({ data: { id, a, crudo } }) => { try { await lista; postMessage({ id, r: (crudo ? bytes : pide)(...a) }); } catch (e) { postMessage({ id, e: String(e.message || e) }); } };
