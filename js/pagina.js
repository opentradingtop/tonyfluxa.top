// Lo comun a todas las paginas: la marca, las tres lenguas y los textos que cambian con ellas.
// El espanol esta escrito en la pagina; el ingles y el aleman, en data-en y data-de.
import { h, vacia, tt, est, LENGUAS, idiomaInicial, ponIdioma, alCambiarIdioma } from './base.js';
import { zunzun, nombre, BANDERA } from './iconos.js';

export const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const ES = new WeakMap();
export function pagina(titulo, resumen) {
  idiomaInicial(); const META = $('meta[name=description]');
  const traduce = () => {
    for (const e of $$('[data-en]')) { if (!ES.has(e)) ES.set(e, e.innerHTML); const x = est.i ? e.dataset[LENGUAS[est.i]] : ES.get(e); if (e.innerHTML !== x) e.innerHTML = x; }
    document.title = tt(titulo); if (resumen && META) META.content = tt(resumen);
    vacia($('.lenguas'), ['Español', 'English', 'Deutsch'].map((n, i) => h('button', { type: 'button', title: n, 'aria-label': n, 'aria-pressed': String(i === est.i), onclick: () => ponIdioma(i), html: BANDERA[i] })));
  };
  $$('[data-zunzun]').forEach(e => e.innerHTML = zunzun()); $$('[data-nombre]').forEach(e => e.innerHTML = nombre());
  traduce(); alCambiarIdioma(traduce);
}
