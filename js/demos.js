// Las demostraciones de la portada: una por cada programa destacado. Cada una recibe su hueco y se monta sola.
import { h, pon, vacia, t, est, az, elige, espera, pita, quieto } from './base.js';
import { arranca, pide } from './nucleo.js';
import { pregunta } from './apps/escuela.js';
import { motor, piezas, tablero } from './apps/juegos.js';

const R = Math.PI / 180, va = (rumbo, n) => [Math.sin(rumbo * R) * n, Math.cos(rumbo * R) * n], tres = n => String(Math.round(n) % 360).padStart(3, '0');
const coma = (n, d = 1) => n.toFixed(d).replace('.', est.i === 1 ? '.' : ',');
/** Pinta mientras se ve y para cuando sale de la pantalla. */
export function anima(el, f) { let id = 0, ve = false; const paso = m => { if (!ve) return; f(m / 1000); id = requestAnimationFrame(paso); }; new IntersectionObserver(([e]) => { ve = e.isIntersecting; cancelAnimationFrame(id); if (ve) quieto() ? f(3) : id = requestAnimationFrame(paso); }, { rootMargin: '60px' }).observe(el); return () => quieto() && f(3); }
export function lienzo(c) { const k = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, H = c.clientHeight; if (c.width !== Math.round(w * k) || c.height !== Math.round(H * k)) { c.width = Math.round(w * k); c.height = Math.round(H * k); } const x = c.getContext('2d'); x.setTransform(k, 0, 0, k, 0, 0); return [x, w, H]; }

// ------------------------------------------------------------------ ARPA: distancia y momento de maximo acercamiento
const BARCOS = [['ALBATROS', 45, 4, 270, 12], ['SIRIUS', 312, 2.6, 8, 9], ['LUNA', 18, 5.4, 196, 9]];
const cpa = ([, b, d, tr, ts], rumbo, nudos) => { const r = va(b, d), o = va(rumbo, nudos), v = va(tr, ts).map((x, i) => x - o[i]), q = v[0] ** 2 + v[1] ** 2, m = q ? Math.max(0, -(r[0] * v[0] + r[1] * v[1]) / q) : 0; return { cpa: Math.hypot(r[0] + v[0] * m, r[1] + v[1] * m), min: m * 60 }; };
function arpa(z) {
  const e = { rumbo: 0, nudos: 12 }, c = h('canvas', { tabIndex: 0, role: 'slider', 'aria-valuemin': 0, 'aria-valuemax': 359 }), da = h('div.datos'), ju = h('p.juicio', { 'aria-live': 'polite' }), lr = h('span'), ir = h('input', { type: 'range', min: 0, max: 359, value: 0, oninput: () => { e.rumbo = +ir.value; di(); } }), ln = h('span'), inu = h('input', { type: 'range', min: 4, max: 20, value: 12, oninput: () => { e.nudos = +inu.value; di(); } });
  pon(z, h('div.radar', c, ju, h('label', lr, ir), h('label', ln, inu), da)); let bien = false, otra;
  const di = () => {
    ir.value = e.rumbo; lr.textContent = t('Rumbo ', 'Heading ', 'Kurs ') + tres(e.rumbo) + '°'; ln.textContent = t('Velocidad ', 'Speed ', 'Fahrt ') + e.nudos + t(' nudos', ' knots', ' kn'); c.setAttribute('aria-label', t('Tu rumbo', 'Your heading', 'Dein Kurs')); c.setAttribute('aria-valuenow', Math.round(e.rumbo));
    const v = BARCOS.map(b => [b[0], cpa(b, e.rumbo, e.nudos)]), mal = v.filter(x => x[1].cpa < 1 && x[1].min > 0);
    vacia(da, v.map(([n, x]) => { const k = mal.some(q => q[0] === n) ? 'mal' : ''; return [h('span', { className: k }, n), h('span', { className: k }, 'CPA ' + coma(x.cpa, 2)), h('span', { className: k }, x.min ? 'TCPA ' + Math.round(x.min) + ' min' : t('se aleja', 'moving away', 'entfernt sich'))]; }));
    ju.className = 'juicio' + (mal.length ? ' mal' : ''); vacia(ju, mal.length ? t(`Riesgo con ${mal.map(x => x[0]).join(' y ')}`, `Risk with ${mal.map(x => x[0]).join(' and ')}`, `Gefahr mit ${mal.map(x => x[0]).join(' und ')}`) : e.rumbo > 0 && e.rumbo <= 180 ? t('Vía libre, y cayendo a estribor, como manda el reglamento.', 'All clear, and turning to starboard, as the rules ask.', 'Alles frei, und nach Steuerbord, wie es die Regeln verlangen.') : t('Vía libre, aunque ante un barco por estribor se evita caer a babor.', 'All clear, though with a ship to starboard you avoid turning to port.', 'Alles frei, aber bei einem Schiff an Steuerbord vermeidet man Backbord.'));
    if (!mal.length !== bien) { bien = !mal.length; if (bien && z.tocado) pita(880, .14, .04, 'triangle'); } otra?.();
  };
  const gira = q => { const r = c.getBoundingClientRect(), a = Math.atan2(q.clientX - r.left - r.width / 2, r.top + r.height / 2 - q.clientY) / R; e.rumbo = Math.round((a + 360) % 360); z.tocado = true; di(); };
  c.onpointerdown = q => { c.setPointerCapture(q.pointerId); gira(q); }; c.onpointermove = q => { if (q.buttons) gira(q); };
  c.onkeydown = q => { const d = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[q.key]; if (d) { q.preventDefault(); e.rumbo = (e.rumbo + d + 360) % 360; z.tocado = true; di(); } };
  otra = anima(c, s => {
    const [x, w] = lienzo(c), m = w / 2, r = m - 28, k = r / 6; x.clearRect(0, 0, w, w); x.save(); x.beginPath(); x.arc(m, m, m - 1, 0, 7); x.fillStyle = '#0D1F1A'; x.fill(); x.beginPath(); x.arc(m, m, r, 0, 7); x.fillStyle = '#010805'; x.fill(); x.clip();
    const b = s * .9 % (2 * Math.PI) - Math.PI / 2, g = x.createConicGradient?.(b, m, m); if (g) { g.addColorStop(0, 'rgba(74,222,128,0)'); g.addColorStop(.8, 'rgba(74,222,128,0)'); g.addColorStop(1, 'rgba(74,222,128,.34)'); x.fillStyle = g; x.fillRect(0, 0, w, w); }
    x.strokeStyle = '#14532D'; x.lineWidth = 1; for (const n of [2, 4, 6]) { x.beginPath(); x.arc(m, m, n * k, 0, 7); x.stroke(); } x.font = '16px "Ru VGA",monospace'; x.fillStyle = '#4C9A6A'; x.textAlign = 'left'; for (const n of [2, 4]) x.fillText(n + t(' M', ' NM', ' sm'), m + 5, m - n * k - 5);
    const pt = ([a, y]) => [m + a * k, m - y * k], raya = (p, q, col, gui) => { x.strokeStyle = col; x.setLineDash(gui || []); x.beginPath(); x.moveTo(...pt(p)); x.lineTo(...pt(q)); x.stroke(); x.setLineDash([]); };
    const o = va(e.rumbo, e.nudos); x.lineWidth = 2; raya([0, 0], va(e.rumbo, 6), '#FDBA74', [2, 6]); raya([0, 0], o.map(q => q * .1), '#FDBA74');
    const barco = (p, ru, col, n) => { const [a, y] = pt(p); x.save(); x.translate(a, y); x.rotate(ru * R); x.strokeStyle = col; x.fillStyle = '#010805'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -11); x.lineTo(7, 8); x.lineTo(-7, 8); x.closePath(); x.fill(); x.stroke(); x.restore(); if (n) { x.fillStyle = col; const de = a > w * .55, al = de && y > 78; x.textAlign = de ? 'right' : 'left'; x.fillText(n, a + (al ? 12 : de ? -14 : 14), y + (al ? -16 : 5)); } };
    for (const q of BARCOS) { const u = cpa(q, e.rumbo, e.nudos), p = va(q[1], q[2]), v = va(q[3], q[4]), malo = u.cpa < 1 && u.min > 0, col = malo ? (Math.floor(s * 3) % 2 ? '#F87171' : '#FCA5A5') : '#86EFAC'; raya(p, p.map((a, i) => a + v[i] * .1), col); if (u.min) { const a = u.min / 60, d = p.map((a1, i) => a1 + v[i] * a), mi = o.map(q1 => q1 * a); raya(p, d, malo ? 'rgba(248,113,113,.4)' : 'rgba(134,239,172,.22)', [4, 5]); raya(mi, d, malo ? '#F87171' : 'rgba(134,239,172,.45)'); const [cx, cy] = pt(d); x.strokeStyle = col; x.lineWidth = 1.5; x.strokeRect(cx - 4, cy - 4, 8, 8); x.lineWidth = 2; } barco(p, q[3], col, q[0]); }
    barco([0, 0], e.rumbo, '#FDBA74'); x.restore();
    x.font = '16px "Ru VGA",monospace'; x.fillStyle = '#7FB796'; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let a = 0; a < 360; a += 30) { const [sx, sy] = va(a, r + 14); x.fillText(tres(a), m + sx, m - sy); } x.textBaseline = 'alphabetic';
  }); di();
}

// ------------------------------------------------------------------ escritorio remoto: cifrado de verdad
function remoto(z) {
  const ta = h('textarea', { spellcheck: false, maxLength: 260, 'aria-label': t('Tu equipo', 'Your computer', 'Dein Rechner') }), co = h('div.copia', { 'aria-live': 'off' }), ca = h('div.cable', { 'aria-hidden': 'true' }), flecha = '<svg viewBox="0 0 14 20"><path d="M1 1v15l4-4 3 7 2.6-1.2L7.6 11H13z" fill="#fff" stroke="#000"/></svg>', cur = h('div.cur', { html: flecha }), n1 = h('span'), n2 = h('span'), de = h('div.eq', cur, n2, co), iz = h('div.eq', n1, ta);
  pon(z, h('div.hilo', iz, ca, de)); let clave, n = 0, u = 0; const INI = () => t('Hola, X220.\nTe escribo desde el sofá.', 'Hello, X220.\nWriting to you from the sofa.', 'Hallo, X220.\nIch schreibe dir vom Sofa.');
  const hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join(' ');
  const manda = async () => {
    const yo = ++u, tx = ta.value; try { clave ??= await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); const iv = new Uint8Array(12); new DataView(iv.buffer).setUint32(8, ++n); const cif = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, clave, new TextEncoder().encode(tx))); if (yo !== u) return; vacia(ca, h('em', '#' + n + ' '), hex(cif.slice(0, 80))); if (!quieto()) await espera(110); const cl = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, clave, cif)); if (yo === u) co.textContent = cl; } catch { ca.textContent = t('Tu navegador solo cifra con HTTPS.', 'Your browser only encrypts over HTTPS.', 'Dein Browser verschlüsselt nur über HTTPS.'); co.textContent = tx; }
  };
  ta.oninput = manda; iz.onpointermove = e => { const a = iz.getBoundingClientRect(), b = de.getBoundingClientRect(); cur.style.transform = `translate(${(e.clientX - a.left) / a.width * b.width}px,${(e.clientY - a.top) / a.height * b.height}px)`; };
  const pinta = () => { n1.textContent = t('MacBook · tú', 'MacBook · you', 'MacBook · du'); n2.textContent = t('X220 · en otro cuarto', 'X220 · another room', 'X220 · im Nebenzimmer'); if (!z.suyo) { ta.value = INI(); manda(); } }; ta.addEventListener('input', () => z.suyo = true); cur.style.transform = 'translate(120px,90px)'; pinta(); return pinta;
}

// ------------------------------------------------------------------ red local: sin servidor, los mensajes esperan
function red(z) {
  const S = 'http://www.w3.org/2000/svg', s = (q, p, ...x) => { const e = document.createElementNS(S, q); for (const [k, v] of Object.entries(p)) k.startsWith('on') ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v); e.append(...x); return e; };
  const N = [['MacBook', 285, 340, true], ['X220', 74, 196], ['ThinkPad Edge', 150, 40], ['Eee PC', 424, 40], ['X220-2', 496, 196]].map(([n, x, y, yo]) => ({ n, x, y, yo, on: true, cola: 0, tiene: 0 }));
  const svg = s('svg', { viewBox: '0 0 570 390', class: 'redon', role: 'group' }), gl = s('g', {}), gp = s('g', {}), gn = s('g', {}), di = h('p', { 'aria-live': 'polite' }); svg.append(gl, gn, gp); pon(z, h('div.redcaja', svg, di));
  const L = []; N.forEach((a, i) => N.slice(i + 1).forEach(b => { const l = s('line', { class: 'lin', x1: a.x, y1: a.y, x2: b.x, y2: b.y }); gl.append(l); L.push([a, b, l]); }));
  const tecla = f => e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); f(e); } };
  async function vuela(a, b) { const c = s('rect', { class: 'paq', width: 18, height: 13, x: -9, y: -6 }); gp.append(c); const T = quieto() ? 1 : 26; for (let i = 0; i <= T; i++) { const k = i / T, q = k * k * (3 - 2 * k); c.setAttribute('transform', `translate(${a.x + (b.x - a.x) * q} ${a.y + (b.y - a.y) * q})`); await espera(16); } c.remove(); }
  const yo = N[0]; async function manda(b) { if (b.yo) return cuenta(); if (!b.on) { b.cola++; pinta(); return dice(t(`${b.n} está apagado. El mensaje queda pendiente (${b.cola}).`, `${b.n} is off. The message waits (${b.cola}).`, `${b.n} ist aus. Die Nachricht wartet (${b.cola}).`)); } await vuela(yo, b); b.tiene++; pita(880, .07, .03, 'triangle'); pinta(); dice(t(`Entregado a ${b.n}, directo de equipo a equipo.`, `Delivered to ${b.n}, straight from computer to computer.`, `An ${b.n} zugestellt, direkt von Rechner zu Rechner.`)); }
  async function luz(b) { b.on = !b.on; pinta(); if (!b.on || !b.cola) return cuenta(); const n = b.cola; b.cola = 0; dice(t(`${b.n} ha vuelto: llega lo que esperaba.`, `${b.n} is back: what was waiting arrives.`, `${b.n} ist zurück: Das Wartende kommt an.`)); for (let i = 0; i < n; i++) { await vuela(yo, b); b.tiene++; pinta(); } pita(880, .07, .03, 'triangle'); }
  const dice = x => di.textContent = x, cuenta = () => { const v = N.filter(x => x.on).length; dice(t(`${v} equipos encendidos, ${v * (v - 1) / 2} conexiones directas, ningún servidor.`, `${v} computers on, ${v * (v - 1) / 2} direct links, no server.`, `${v} Rechner an, ${v * (v - 1) / 2} direkte Verbindungen, kein Server.`)); };
  function pinta() { gn.replaceChildren(...N.map(b => { const w = Math.max(116, b.n.length * 8 + 52), g = s('g', { class: 'nodo' + (b.on ? '' : ' no') + (b.yo ? ' yo' : ''), transform: `translate(${b.x - w / 2} ${b.y - 30})` }), cu = s('g', { tabindex: b.yo ? -1 : 0, role: 'button', 'aria-label': b.yo ? b.n : t('Mandar un mensaje a ', 'Send a message to ', 'Nachricht senden an ') + b.n, onclick: () => manda(b), onkeydown: tecla(() => manda(b)) }, s('rect', { class: 'caja', width: w, height: 60, rx: 4 }), Object.assign(s('text', { x: 12, y: 26 }), { textContent: b.n }), Object.assign(s('text', { x: 12, y: 47, opacity: .75 }), { textContent: b.yo ? t('tú', 'you', 'du') : b.cola ? t('espera ', 'waiting ', 'wartet ') + b.cola : b.tiene ? '✉ ' + b.tiene : b.on ? t('en línea', 'online', 'online') : t('apagado', 'off', 'aus') })); g.append(cu);
    if (!b.yo) g.append(s('g', { class: 'luz', tabindex: 0, role: 'switch', 'aria-checked': b.on, 'aria-label': b.n + t(': encendido', ': power', ': Strom'), onclick: () => luz(b), onkeydown: tecla(() => luz(b)), transform: `translate(${w - 34} 5)` }, s('rect', { width: 30, height: 28, fill: 'transparent' }), s('path', { d: 'M15 6v8M10 9a7 7 0 1 0 10 0', fill: 'none', stroke: b.on ? '#15803D' : '#B91C1C', 'stroke-width': 2.4, 'stroke-linecap': 'round' }))); return g; })); L.forEach(([a, b, l]) => l.setAttribute('opacity', a.on && b.on ? 1 : .12)); }
  pinta(); cuenta(); return () => { pinta(); cuenta(); };
}

// ------------------------------------------------------------------ Forense: un caso corto
const PRUEBAS = [
  ['21:06', ['Windows Update', 'Windows Update', 'Windows Update'], ['KB5048652: descargada, instalación empezada.\nEstado: a medio instalar. Espera un reinicio para terminar.', 'KB5048652: downloaded, installation started.\nState: half installed. Waiting for a restart to finish.', 'KB5048652: geladen, Installation begonnen.\nStatus: halb installiert. Wartet auf einen Neustart.']],
  ['21:08', ['Controladores', 'Drivers', 'Treiber'], ['storahci.sys, el que maneja el disco.\nCambiado a las 21:08, seis minutos antes del último apagado. La firma no cuadra.', 'storahci.sys, the one that drives the disk.\nChanged at 21:08, six minutes before the last shutdown. The signature does not match.', 'storahci.sys, der Treiber der Festplatte.\nGeändert um 21:08, sechs Minuten vor dem letzten Ausschalten. Die Signatur passt nicht.']],
  ['21:14', ['Último apagado', 'Last shutdown', 'Letztes Ausschalten'], ['Apagado correcto. El volumen quedó limpio: no fue un corte de luz.', 'Clean shutdown. The volume is healthy: it was not a power cut.', 'Sauber ausgeschaltet. Das Volume ist in Ordnung: kein Stromausfall.']],
  ['SMART', ['El disco', 'The disk', 'Die Platte'], ['Samsung SSD 860, 250 GB. SMART: bien.\nSectores cambiados: 0.', 'Samsung SSD 860, 250 GB. SMART: good.\nReallocated sectors: 0.', 'Samsung SSD 860, 250 GB. SMART: gut.\nErsetzte Sektoren: 0.']],
];
const SOSP = [
  [['El disco', 'The disk', 'Die Platte'], ['No: SMART está bien y no hay ni un sector cambiado.', 'No: SMART is good and not one sector was reallocated.', 'Nein: SMART ist gut und kein Sektor wurde ersetzt.']],
  [['La actualización', 'The update', 'Das Update'], ['Sospechosa, pero solo un 7 %: a medio instalar, Windows sabe deshacerla.', 'Suspicious, but only 7%: when half installed, Windows knows how to undo it.', 'Verdächtig, aber nur 7 %: Halb installiert kann Windows es zurücknehmen.']],
  [['El controlador', 'The driver', 'Der Treiber'], ['Caso resuelto. storahci.sys está dañado y sin él Windows no lee su propio disco: 91 %. Se arregla volviendo a la copia anterior.', 'Case closed. storahci.sys is damaged and without it Windows cannot read its own disk: 91%. Going back to the previous copy fixes it.', 'Fall gelöst. storahci.sys ist beschädigt, ohne ihn liest Windows die eigene Platte nicht: 91 %. Die vorige Kopie behebt es.']],
  [['Un corte de luz', 'A power cut', 'Ein Stromausfall'], ['No: el último apagado fue correcto.', 'No: the last shutdown was clean.', 'Nein: Das letzte Ausschalten war sauber.']],
];
function forense(z) {
  let i = 0, j = -1; const pinta = () => vacia(z, h('div.pruebas', h('div.linea', { role: 'group', 'aria-label': t('Pruebas', 'Evidence', 'Beweise') }, PRUEBAS.map((p, k) => h('button', { type: 'button', 'aria-pressed': String(k === i), onclick: () => { i = k; pinta(); z.querySelectorAll('.linea button')[k].focus(); } }, h('b', p[0]), p[1][est.i]))), h('div.hoja', { 'aria-live': 'polite' }, PRUEBAS[i][2][est.i]),
    h('div.sosp', { role: 'group' }, h('p', t('¿Quién ha sido?', 'Who did it?', 'Wer war es?')), SOSP.map((q, k) => h('button', { type: 'button', 'aria-pressed': String(k === j), onclick: () => { j = k; pita(k === 2 ? 880 : 200, .12, .04, 'triangle'); pinta(); z.querySelectorAll('.sosp button')[k].focus(); } }, q[0][est.i]))), h('p.fallo', { 'aria-live': 'polite' }, j < 0 ? '' : SOSP[j][1][est.i])));
  pinta(); return pinta;
}

// ------------------------------------------------------------------ Escuela: preguntas del modulo de Rust
const CLASES = [[['Geografía', 'Geography', 'Geografie'], ['geo.banderas', 'geo.mundo', 'geo.continentes', 'geo.rios']], [['Mates', 'Maths', 'Mathe'], ['mat.reloj', 'mat.fracciones', 'mat.tablas']], [['Inglés', 'English', 'Englisch'], ['ing.palabras', 'ing.numeros', 'ing.gramatica']], [['Informática', 'Computing', 'Informatik'], ['inf.partes', 'inf.seguridad', 'inf.archivos']]];
async function escuela(z) {
  let m = 0, bien = 0, van = 0, p, ultima; const cu = h('div', { style: { display: 'grid', alignContent: 'center' } }), ma = h('div.mats', { role: 'group' }), cta = h('span'), sig = h('button.bt', { type: 'button', onclick: () => otra() });
  pon(z, h('div.clase', ma, cu, h('div.sig', cta, sig))); const w = { a: { c: '#1D4ED8' }, lienzo: (caja, f) => { const c = h('canvas', { style: { position: 'absolute', inset: 0, width: '100%', height: '100%' } }); caja.append(c); c.pinta = () => { const [x, W, H] = lienzo(c); if (W && H) f(x, W, H); }; new ResizeObserver(c.pinta).observe(c); return c; } };
  const cab = () => { vacia(ma, CLASES.map(([n], k) => h('button', { type: 'button', 'aria-pressed': String(k === m), onclick: () => { m = k; cab(); otra(); } }, n[est.i]))); sig.textContent = t('Otra', 'Next', 'Nächste'); cta.textContent = van ? t(`${bien} de ${van}`, `${bien} of ${van}`, `${bien} von ${van}`) : ''; };
  const otra = () => { for (let k = 0; k < 30; k++) { p = pide('pregunta', elige(CLASES[m][1]), '10', String(1 + az(3)), String(est.i)); if (p?.responde.t === 'op' && p.pide + p.grande !== ultima) break; } ultima = p.pide + p.grande; vacia(cu, pregunta(w, p, '#1D4ED8', b => { van++; if (b) bien++; cab(); })); };
  try { await arranca(); cab(); otra(); } catch { cu.textContent = t('No se ha podido cargar el módulo.', 'The module could not be loaded.', 'Das Modul konnte nicht geladen werden.'); } return () => { cab(); otra(); };
}

// ------------------------------------------------------------------ ESCAQUE: mate en una
const MATES = ['r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', '2kr4/p2p4/2p5/8/5B2/8/4B3/6K1 w - - 0 1', '4k3/R7/8/8/8/8/8/1R4K1 w - - 0 1'];
async function ajedrez(z) {
  const M = motor(), pie = h('p', { 'aria-live': 'polite' }), ti = h('div.tab'), bo = h('button.bt', { type: 'button', hidden: true, onclick: () => pone(n + 1) }); pon(z, h('div.mate', ti, pie, bo)); let n = 0, T, ya = false;
  const cab = () => { bo.textContent = t('El siguiente', 'Next one', 'Das nächste'); if (!ya) pie.textContent = t('Problema ', 'Puzzle ', 'Aufgabe ') + (n + 1) + ' / ' + MATES.length; };
  const pone = async k => { n = k % MATES.length; ya = false; bo.hidden = true; T.pon(await M.pide('aje.nueva', MATES[n])); cab(); };
  const juega = async m => { pita(420, .04, .04, 'triangle'); const s = await M.pide('aje.juega', m); T.pon(s); if (s.fin === 'Mate') { ya = true; T.o.leg = []; T.pinta(); pita(880, .16, .05, 'triangle'); pie.textContent = t('Jaque mate.', 'Checkmate.', 'Schachmatt.'); bo.hidden = false; return; } pie.textContent = s.jaque ? t('Es jaque, pero el rey se escapa.', 'It is check, but the king escapes.', 'Schach, aber der König entkommt.') : t('Eso no da mate. Prueba otra.', 'That is not mate. Try again.', 'Das ist kein Matt. Versuch es noch einmal.'); await espera(900); T.pon(await M.pide('aje.atras', '1')); };
  try { await piezas(M); T = tablero({ juega }); ti.append(T.el); await pone(0); } catch { pie.textContent = t('No se ha podido cargar el motor.', 'The engine could not be loaded.', 'Die Engine konnte nicht geladen werden.'); } return cab;
}
export const DEMOS = { arpa: z => { arpa(z); }, remoto, red, forense, escuela, ajedrez };
