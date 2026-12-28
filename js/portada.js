// La portada: el idioma, el fondo, el simulador dentro de la pagina, el catalogo, las capas, la historia y las fotos.
import { h, pon, vacia, t, tt, est, alCambiarIdioma, quieto, cota, fecha } from './base.js';
import { $, $$, pagina } from './pagina.js';
import { estela } from './estela.js';
import { Sistema, APPS, FAMILIAS, iconoDe } from './programas.js';
import { uneRed } from './apps/internet.js';
import { DEMOS, anima, lienzo } from './demos.js';

pagina([document.title, 'Ru Flux and ZunzúnOS: operating systems written from scratch, by Tony Fluxá', 'Ru Flux und ZunzúnOS: von Grund auf geschriebene Betriebssysteme, von Tony Fluxá'],
  [$('meta[name=description]').content, 'Use Ru Flux and ZunzúnOS in your browser: the desktop and 58 programs, with ARPA Navigator, remote desktop, local network, Forensics, School and chess. Free download.', 'Ru Flux und ZunzúnOS im Browser benutzen: der Desktop und 58 Programme, mit ARPA Navigator, Fernsteuerung, lokalem Netz, Forensik, Schule und Schach. Kostenloser Download.']);

// ------------------------------------------------------------------ el fondo de la portada: la estela del escritorio, viva
{ const s = $('.portada'), c = $('canvas', s), ave = $('.ave', s), r = { x: -1, y: 0, f: 0, q: 0 };
  s.addEventListener('pointermove', e => { const b = s.getBoundingClientRect(); r.x = e.clientX - b.left; r.y = e.clientY - b.top; r.q = 1; }); s.addEventListener('pointerleave', () => r.q = 0);
  const pinta = anima(s, m => { const [x, w, H] = lienzo(c), mo = w < 800, lado = mo ? 190 : cota(Math.min(w * .28, H * .62), 220, 400), X = mo ? w - lado - 14 : w - lado * 1.18 - w * .03, Y = mo ? H - lado - 34 : (H - lado) / 2 - 10; r.f += (r.q - r.f) * .07;
    const v = quieto() ? 0 : m, dy = Math.sin(v * 1.7) * 6 + (r.x >= 0 ? (r.y / H - .5) * 22 * r.f : 0), dx = Math.sin(v * .9) * 4; ave.style.width = lado + 'px'; ave.style.transform = `translate(${X + dx}px,${Y + dy}px)`;
    x.clearRect(0, 0, w, H); estela(x, w, H * 1.15, X + lado * .3 + dx, Y + lado * .34 + dy, lado, { t: v, px: r.x, py: r.y, fuerza: r.f, brillo: mo ? .8 : 1.15, paso: 9 }); }); addEventListener('resize', pinta); }

// ------------------------------------------------------------------ el simulador
const hueco = $('#ru'), at = $('.atajos'); let sis, os = 'ru', visto = false;
function monta(cual) {
  sis?.acaba(); os = cual; const d = h('div', { style: { position: 'absolute', inset: 0 } }); hueco.style.position = 'relative'; hueco.replaceChildren(d); sis = window.ruflux = new Sistema(d, { zz: cual === 'zz' }); if (cual === 'ru') uneRed(sis); sis.apaga();
  $$('.cual button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.os === cual))); $('.entero').href = 'escritorio.html' + (cual === 'zz' ? '?os=zunzunos' : ''); atajos();
}
const enciende = () => { visto = true; return sis.encendido || sis.arrancando ? Promise.resolve() : (sis.arrancando = true, sis.enciende().finally(() => sis.arrancando = false)); };
const ATAJOS = { ru: ['arpa', 'remoto', 'redlocal', 'forense', 'mates', 'escaque'], zz: ['forense', 'remoto', 'redlocal', 'lumen', 'escritor', 'enjambre'] };
const atajos = () => vacia(at, ATAJOS[os].map(id => h('button', { type: 'button', onclick: () => abre(id) }, h('span', { html: iconoDe(id) }), id === 'mates' ? t('Escuela', 'School', 'Schule') : tt(APPS.get(id).n))));
async function abre(id) { if (os === 'zz' && !ATAJOS.zz.includes(id)) monta('ru'); $('#escritorio').scrollIntoView({ block: 'start', behavior: quieto() ? 'auto' : 'smooth' }); visto = true; const s = sis; if (s.arrancando) while (s.arrancando) await new Promise(r => setTimeout(r, 60)); else if (!s.encendido) { s.arrancando = true; await s.enciende(true); s.arrancando = false; } s.abre(id); }
monta('ru'); alCambiarIdioma(atajos);
$$('.cual button').forEach(b => b.onclick = async () => { if (b.dataset.os !== os) monta(b.dataset.os); enciende(); });
$$('[data-enciende]').forEach(b => b.addEventListener('click', enciende)); $$('[data-abre]').forEach(b => b.onclick = () => abre(b.dataset.abre));
$('.entero').addEventListener('click', e => { // si el navegador no da la pantalla entera (iPhone, por ejemplo), el escritorio se abre en su propia pagina
  if (!hueco.requestFullscreen || e.metaKey || e.ctrlKey) return; e.preventDefault(); const va = () => { if (!document.fullscreenElement) location.href = $('.entero').href; };
  hueco.requestFullscreen().then(enciende, va); setTimeout(va, 1200); });
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); if (!visto) enciende(); } }, { threshold: .55 }).observe(hueco);

// ------------------------------------------------------------------ demostraciones: se montan al acercarse
for (const z of $$('[data-demo]')) new IntersectionObserver(async ([e], o) => { if (!e.isIntersecting) return; o.disconnect(); const f = await DEMOS[z.dataset.demo](z); alCambiarIdioma(() => typeof f === 'function' ? f() : (z.replaceChildren(), DEMOS[z.dataset.demo](z))); }, { rootMargin: '500px' }).observe(z);

// ------------------------------------------------------------------ catalogo
{ const re = $('.rejilla'), fi = $('.ficha'), fa = $('.familias'), bu = $('.busca'); let f = -1, sel = 'arpa';
  const ficha = () => { const a = APPS.get(sel); vacia(fi, h('span', { html: iconoDe(sel) }), h('h3', tt(a.n)), h('p', tt(a.d)), h('p.donde', tt(FAMILIAS[a.f][0])), h('button.bt', { type: 'button', onclick: () => abre(sel) }, t('Abrir en el escritorio', 'Open on the desktop', 'Auf dem Desktop öffnen'))); $$('button', re).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === sel))); };
  const lista = () => { const q = bu.value.trim().toLowerCase(), v = [...APPS.values()].filter(a => (f < 0 || a.f === f) && (!q || (tt(a.n) + ' ' + tt(a.d)).toLowerCase().includes(q))).sort((a, b) => a.f - b.f); vacia(re, v.length ? v.map(a => h('button', { type: 'button', dataset: { id: a.id }, onclick: () => { sel = a.id; ficha(); }, ondblclick: () => abre(a.id) }, h('span', { html: iconoDe(a.id) }), tt(a.n))) : h('p', t('Ningún programa se llama así.', 'No program by that name.', 'Kein Programm mit diesem Namen.'))); if (v.length && !v.some(a => a.id === sel)) sel = v[0].id; ficha(); };
  const pinta = () => { vacia(fa, [[t('Todos', 'All', 'Alle'), '#0E7490'], ...FAMILIAS.map(([n, c]) => [tt(n), c])].map(([n, c], i) => h('button', { type: 'button', style: { '--c': c }, 'aria-pressed': String(i - 1 === f), onclick: () => { f = i - 1; pinta(); } }, n))); bu.placeholder = t('Buscar programa', 'Find a program', 'Programm suchen'); bu.setAttribute('aria-label', bu.placeholder); lista(); };
  bu.oninput = lista; pinta(); alCambiarIdioma(pinta); }

// ------------------------------------------------------------------ por dentro
const CAPAS = [
  ['#0E7490', ['Programas', 'Programs', 'Programme'], ['Escritor, Archivos, Forense, ESCAQUE, el Terminal… Cada uno corre en su propio proceso, aislado de los demás y del núcleo.', 'Writer, Files, Forensics, ESCAQUE, the Terminal… Each runs in its own process, isolated from the others and from the kernel.', 'Writer, Dateien, Forensik, ESCAQUE, das Terminal… Jedes läuft in einem eigenen Prozess, getrennt von den anderen und vom Kernel.']],
  ['#7C3AED', ['Motores', 'Engines', 'Engines'], ['Corola ejecuta páginas HTML como programas y Colibrí, su JavaScript. Polen contesta a los programas de Linux, y así funciona Firefox sin modificar. Néctar abre programas sencillos de Windows.', 'Corola runs HTML pages as programs, and Colibrí their JavaScript. Polen answers Linux programs, which is how unmodified Firefox works. Néctar opens simple Windows programs.', 'Corola führt HTML-Seiten als Programme aus, Colibrí ihr JavaScript. Polen beantwortet Linux-Programme, so läuft unverändertes Firefox. Néctar öffnet einfache Windows-Programme.']],
  ['#A16207', ['Escritorio', 'Desktop', 'Desktop'], ['El gestor de ventanas, los cuatro escritorios, los gestos del panel táctil y el inicio de sesión. Todo lo dibuja el procesador, sin tarjeta gráfica.', 'The window manager, four desktops, touchpad gestures and login. The processor draws everything, without a graphics card.', 'Die Fensterverwaltung, vier Desktops, Touchpad-Gesten und die Anmeldung. Alles zeichnet der Prozessor, ohne Grafikkarte.']],
  ['#15803D', ['Red y seguridad', 'Network and security', 'Netz und Sicherheit'], ['TCP/IP, TLS 1.3 y WPA2 propios. La guardia de red pregunta antes de que un programa salga a Internet y apunta cada conexión.', 'Its own TCP/IP, TLS 1.3 and WPA2. The network guard asks before a program goes online and logs every connection.', 'Eigenes TCP/IP, TLS 1.3 und WPA2. Der Netzwächter fragt, bevor ein Programm ins Internet geht, und protokolliert jede Verbindung.']],
  ['#C2410C', ['Núcleo', 'Kernel', 'Kernel'], ['x86-64, con multitarea en todos los núcleos del procesador, procesos aislados y memoria bajo demanda. La memoria, las tareas, las interrupciones y la entrada ya están en Rust.', 'x86-64, multitasking on every processor core, isolated processes and memory on demand. Memory, tasks, interrupts and input are already in Rust.', 'x86-64, Multitasking auf allen Prozessorkernen, getrennte Prozesse und Speicher bei Bedarf. Speicher, Tasks, Interrupts und Eingabe sind bereits in Rust.']],
  ['#475569', ['Controladores', 'Drivers', 'Treiber'], ['USB de los cuatro tipos, discos AHCI y NVMe, sonido, red por cable, WiFi Intel y Broadcom, cámaras, GPS e impresoras.', 'All four kinds of USB, AHCI and NVMe disks, sound, wired network, Intel and Broadcom WiFi, cameras, GPS and printers.', 'Alle vier USB-Arten, AHCI- und NVMe-Platten, Ton, Kabelnetz, Intel- und Broadcom-WLAN, Kameras, GPS und Drucker.']],
];
{ let sel = 4; const z = $('.capas'); const pinta = foco => { const pone = i => () => { sel = i; pinta(i); };
    vacia(z, h('div.pila', { 'aria-hidden': 'true' }, h('div.plano', CAPAS.map(([c], i) => h('button', { type: 'button', tabIndex: -1, className: i === sel ? 'on' : '', style: { '--c': c, '--z': (CAPAS.length - 1 - i) * 46 - 110 }, onclick: pone(i) }, h('i'))).reverse())),
      h('div.lista-capas', CAPAS.map(([c, n, d], i) => [h('button', { type: 'button', style: { '--c': c }, 'aria-expanded': String(i === sel), onclick: pone(i) }, tt(n)), i === sel && h('p', { style: { '--c': c } }, tt(d))]))); if (foco !== undefined) $$('.lista-capas button', z)[foco].focus({ preventScroll: true }); }; pinta(); alCambiarIdioma(() => pinta()); }

// ------------------------------------------------------------------ historia
const HITOS = [
  ['2026-11-19', 'ZunzúnOS 2.1', ['La primera versión grabada en el ThinkPad X220: núcleo de 64 bits, escritorio, red, sonido y programas propios.', 'The first version written to the ThinkPad X220: a 64-bit kernel, desktop, network, sound and programs of its own.', 'Die erste Version auf dem ThinkPad X220: 64-Bit-Kernel, Desktop, Netzwerk, Ton und eigene Programme.']],
  ['2026-11-28', 'ZunzúnOS 2.8', ['La red local se une también por Internet, entre casas distintas y sin nube.', 'The local network also joins over the Internet, between different houses and without a cloud.', 'Das lokale Netz verbindet sich auch übers Internet, zwischen verschiedenen Häusern und ohne Cloud.']],
  ['2026-12-01', 'ZunzúnOS 2.15', ['Escritorio remoto entre ZunzúnOS y Debian, con cifrado de extremo a extremo.', 'Remote desktop between ZunzúnOS and Debian, encrypted end to end.', 'Fernsteuerung zwischen ZunzúnOS und Debian, Ende-zu-Ende-verschlüsselt.']],
  ['2026-12-03', 'ZunzúnOS 2.16', ['Un sistema de 32 bits para los Asus Eee PC, en la misma memoria USB.', 'A 32-bit system for the Asus Eee PC, on the same USB stick.', 'Ein 32-Bit-System für den Asus Eee PC, auf demselben USB-Stick.']],
  ['2026-12-12', 'ZunzúnOS 2.18', ['Firefox carga páginas en un PC de verdad: el fallo estaba en el TCP propio, no en Firefox.', 'Firefox loads pages on a real PC: the fault was in our own TCP, not in Firefox.', 'Firefox lädt Seiten auf einem echten PC: Der Fehler lag im eigenen TCP, nicht in Firefox.']],
  ['2026-12-13', 'Ru Flux 0.1', ['La primera piedra: entra Rust con el bus PCI, el Monitor y Acerca de. Al día siguiente ya hay cuatro escritorios.', 'The first stone: Rust arrives with the PCI bus, the Monitor and About. Four desktops follow at once.', 'Der erste Stein: Rust kommt mit dem PCI-Bus, dem Monitor und „Über“. Gleich danach folgen vier Desktops.']],
  ['2026-12-16', 'Ru Flux 0.8.4', ['El X220 se conecta por WiFi con un controlador propio escrito en Rust.', 'The X220 joins WiFi with its own driver, written in Rust.', 'Das X220 geht mit einem eigenen, in Rust geschriebenen Treiber ins WLAN.']],
  ['2026-12-24', 'Ru Flux 0.9.0', ['La misma imagen arranca en un MacBook Pro de 2009.', 'The same image boots on a 2009 MacBook Pro.', 'Dasselbe Abbild startet auf einem MacBook Pro von 2009.']],
  ['2026-12-25', 'Ru Flux 0.9.7', ['Corola: un archivo HTML se instala como un programa, sin navegador.', 'Corola: an HTML file installs as a program, without a browser.', 'Corola: Eine HTML-Datei wird als Programm installiert, ohne Browser.']],
  ['2026-12-26', 'Ru Flux 0.9.12', ['El sistema entero habla alemán, su tercer idioma.', 'The whole system speaks German, its third language.', 'Das ganze System spricht Deutsch, seine dritte Sprache.']],
  ['2026-12-27', 'Ru Flux 0.9.14', ['Si la memoria USB se suelta, el sistema espera y sigue por donde iba. Es la versión que puedes descargar.', 'If the USB stick comes loose, the system waits and carries on where it was. This is the version you can download.', 'Löst sich der USB-Stick, wartet das System und macht weiter, wo es war. Diese Version kannst du herunterladen.']],
];
{ const z = $('.tiempo'), D = f => Math.round((Date.parse(f) - Date.parse(HITOS[0][0])) / 864e5), FIN = D(HITOS.at(-1)[0]), via = h('div.via'), hi = h('div.hito', { 'aria-live': 'polite' }); let i = 0;
  const ve = k => { i = cota(k, 0, HITOS.length - 1); const [f, n, d] = HITOS[i]; vacia(hi, h('div.dia', fecha(new Date(f + 'T12:00'))), h('h3', n), h('p', tt(d)), h('p.paso', h('button.bt.hueca', { type: 'button', disabled: !i, onclick: () => ve(i - 1) }, t('Antes', 'Before', 'Vorher')), h('button.bt.hueca', { type: 'button', disabled: i === HITOS.length - 1, onclick: () => ve(i + 1) }, t('Después', 'After', 'Danach')))); $$('button', via).forEach((b, q) => q === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); };
  const pinta = () => { vacia(via, HITOS.map(([f, n], k) => h('button', { type: 'button', className: n.startsWith('Ru') ? 'ru' : '', title: n, 'aria-label': n, style: { left: D(f) / FIN * 100 + '%' }, onclick: () => ve(k) }))); ve(i); }; pon(z, via, hi); pinta(); alCambiarIdioma(pinta); }

// ------------------------------------------------------------------ fotos: capturas del sistema de verdad
const FOTOS = [
  ['x220-desktop', ['El escritorio en un ThinkPad X220', 'The desktop on a ThinkPad X220', 'Der Desktop auf einem ThinkPad X220'], 1024, 768], ['x220-writer-virtual-desktops', ['Escritor y los escritorios virtuales, en el X220', 'Writer and the virtual desktops, on the X220', 'Writer und die virtuellen Desktops auf dem X220'], 1024, 768],
  ['x220-files', ['Archivos, en el X220', 'Files, on the X220', 'Dateien auf dem X220'], 1024, 768], ['x220-settings', ['Configuración, en el X220', 'Settings, on the X220', 'Einstellungen auf dem X220'], 1024, 768], ['qemu-german', ['El sistema en alemán, en QEMU', 'The system in German, in QEMU', 'Das System auf Deutsch, in QEMU'], 1280, 800],
  ['qemu-escaque', ['ESCAQUE y su entrenador, en QEMU', 'ESCAQUE and its trainer, in QEMU', 'ESCAQUE und sein Trainer, in QEMU'], 1280, 800], ['qemu-system-monitor', ['El Monitor con los cuatro núcleos a tope, en QEMU', 'The Monitor with four cores at full load, in QEMU', 'Der Monitor mit vier ausgelasteten Kernen, in QEMU'], 1280, 800], ['qemu-terminal', ['El Terminal, en QEMU', 'The Terminal, in QEMU', 'Das Terminal, in QEMU'], 1280, 800],
];
{ const z = $('.fotos'), src = n => `img/fotos/${n}.webp`; let i = 0; const pinta = () => { const [n, d, w, H] = FOTOS[i]; vacia(z, h('figure', h('button', { type: 'button', 'aria-label': t('Ampliar', 'Enlarge', 'Vergrößern'), onclick: () => { const g = h('dialog', { onclick: () => g.close(), onclose: () => g.remove() }, h('img', { src: src(n), alt: tt(d) })); document.body.append(g); g.showModal(); } }, h('img', { src: src(n), alt: tt(d), width: w, height: H, loading: 'lazy' })), h('figcaption', tt(d))), h('div.tira', FOTOS.map(([m, e], k) => h('button', { type: 'button', 'aria-label': tt(e), 'aria-current': k === i ? 'true' : null, onclick: () => { i = k; pinta(); } }, h('img', { src: src(m), alt: '', loading: 'lazy' }))))); }; pinta(); alCambiarIdioma(pinta); }

// ------------------------------------------------------------------ la persiana de la seccion en la que estas
{ const v = $$('.cabecera nav a'), o = new IntersectionObserver(q => q.forEach(e => { const a = v.find(x => x.hash === '#' + e.target.id); if (a) a.classList.toggle('aqui', e.isIntersecting); }), { rootMargin: '-45% 0px -50% 0px' }); v.forEach(a => { const s = $(a.hash); if (s) o.observe(s); }); }
