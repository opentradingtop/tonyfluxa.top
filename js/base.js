// Lo que usa todo lo demas: idioma, crear elementos y pequenas ayudas.
export const est = { i: 0 };
export const LENGUAS = ['es', 'en', 'de'];
const oyen = new Set();
export const alCambiarIdioma = f => { oyen.add(f); return () => oyen.delete(f); };
export function guarda(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } }
export function recuerda(k) { try { return localStorage.getItem(k); } catch { return null; } }
export function olvida(k) { try { localStorage.removeItem(k); } catch { /* sin sitio donde guardar */ } }
export function ponIdioma(i) { est.i = i; guarda('ruflux.idioma', LENGUAS[i]); const u = new URL(location.href); if (u.searchParams.has('l')) { u.searchParams.delete('l'); history.replaceState(null, '', u); } document.documentElement.lang = LENGUAS[i]; oyen.forEach(f => f(i)); }
export function idiomaInicial() {
  const q = new URLSearchParams(location.search).get('l'), v = q || recuerda('ruflux.idioma') || (navigator.language || 'es').slice(0, 2);
  est.i = LENGUAS.indexOf(v) < 0 ? 1 : LENGUAS.indexOf(v); if (LENGUAS.includes(q)) guarda('ruflux.idioma', q); document.documentElement.lang = LENGUAS[est.i]; return est.i;
}
export const t = (es, en, de) => [es, en, de][est.i] ?? es;
export const tt = a => Array.isArray(a) ? a[est.i] ?? a[0] : a;
/** h('div.clase#id', {onclick, style, value...}, hijos...) */
export function h(q, p, ...hijos) {
  if (p === null || typeof p !== 'object' || p instanceof Node || Array.isArray(p)) { if (p !== undefined && p !== null) hijos.unshift(p); p = {}; }
  const [, tag, id, cls] = /^([\w-]*)(?:#([\w-]+))?((?:\.[\w-]+)*)/.exec(q);
  const e = document.createElement(tag || 'div'); if (id) e.id = id; if (cls) e.className = cls.slice(1).replace(/\./g, ' ');
  for (const [k, v] of Object.entries(p)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'style' && typeof v === 'object') for (const [a, b] of Object.entries(v)) a.startsWith('--') ? e.style.setProperty(a, b) : e.style[a] = b;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
    else if (k === 'dataset') Object.assign(e.dataset, v);
    else if (k in e && !['list', 'form', 'type', 'width', 'height'].includes(k)) e[k] = v; else e.setAttribute(k, v === true ? '' : v);
  }
  pon(e, hijos); return e;
}
export function pon(e, ...hijos) { for (const x of hijos.flat(9)) if (x !== null && x !== undefined && x !== false) e.append(x instanceof Node ? x : String(x)); return e; }
export function vacia(e, ...hijos) { e.replaceChildren(); return pon(e, hijos); }
export const az = n => Math.floor(Math.random() * n);
export const elige = v => v[az(v.length)];
export const baraja = v => { for (let i = v.length - 1; i > 0; i--) { const j = az(i + 1); [v[i], v[j]] = [v[j], v[i]]; } return v; };
export const cota = (v, a, b) => Math.max(a, Math.min(b, v));
export const dos = n => String(n).padStart(2, '0');
export const espera = ms => new Promise(r => setTimeout(r, ms));
export const tam = n => n >= 1 << 30 ? (n / (1 << 30)).toFixed(1).replace('.', est.i === 1 ? '.' : ',') + ' GB' : n >= 1 << 20 ? Math.round(n / (1 << 20)) + ' MB' : n >= 1024 ? Math.round(n / 1024) + ' KB' : n + ' B';
export const hora = (d = new Date()) => dos(d.getHours()) + ':' + dos(d.getMinutes());
export const fecha = (d = new Date()) => est.i === 1 ? `${dos(d.getMonth() + 1)}/${dos(d.getDate())}/${d.getFullYear()}` : [dos(d.getDate()), dos(d.getMonth() + 1), d.getFullYear()].join(est.i === 2 ? '.' : '/');
export const MESES = () => t('enero,febrero,marzo,abril,mayo,junio,julio,agosto,septiembre,octubre,noviembre,diciembre', 'January,February,March,April,May,June,July,August,September,October,November,December', 'Januar,Februar,März,April,Mai,Juni,Juli,August,September,Oktober,November,Dezember').split(',');
export const DIAS = () => t('lun,mar,mié,jue,vie,sáb,dom', 'Mon,Tue,Wed,Thu,Fri,Sat,Sun', 'Mo,Di,Mi,Do,Fr,Sa,So').split(',');
export const escapa = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export function baja(nombre, datos, tipo = 'application/octet-stream') { const u = URL.createObjectURL(datos instanceof Blob ? datos : new Blob([datos], { type: tipo })), a = h('a', { href: u, download: nombre }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
let ac = null;
export const audio = () => { ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
export function pita(f = 660, d = .08, v = .05, tipo = 'square') { try { const a = audio(), o = a.createOscillator(), g = a.createGain(); o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(v * est.vol, a.currentTime); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + d); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + d); } catch { /* sin sonido */ } }
est.vol = .8;
