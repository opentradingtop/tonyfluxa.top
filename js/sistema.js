// El escritorio: ventanas, barra, menu Inicio, persianas, avisos y arranque. Cada programa se apunta con app() y solo pinta lo suyo.
import { h, pon, vacia, t, tt, est, ponIdioma, alCambiarIdioma, guarda, recuerda, cota, hora, fecha, espera, pita, dos, LENGUAS, quieto } from './base.js';
import { icono, zunzun, nombre, BANDERA } from './iconos.js';
import { estela } from './estela.js';
import { Disco, rotulo } from './disco.js';

export const FAMILIAS = [[['Rescate', 'Rescue', 'Rettung'], '#B91C1C'], [['Oficina', 'Office', 'Büro'], '#15803D'], [['Internet', 'Internet', 'Internet'], '#0284C7'], [['Multimedia', 'Media', 'Medien'], '#DB2777'], [['Juegos', 'Games', 'Spiele'], '#CA8A04'], [['Escuela', 'School', 'Schule'], '#2563EB'], [['Sistema', 'System', 'System'], '#475569']];
export const APPS = new Map();
/** f: familia; c: color; n: nombre; d: que hace; m(w): pinta la ventana; w,h: tamano; v: 'web' si es una web app. */
export const app = (id, o) => APPS.set(id, { id, w: 720, h: 480, ...o });
export const iconoDe = (id, s) => { const a = APPS.get(id) || s?.instaladas?.().find(x => x.id === id); return a?.letra ? `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4.2" fill="${a.c}"/><text x="12" y="17" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="14" fill="#fff">${a.letra}</text></svg>` : icono(a?.ico || id, a?.c || '#64748B', a?.dib); };

export const TEMAS = { ruflux: ['Ru Flux', '#0E7490', '#060A17', '#0F2A43', null], cobre: [['Cobre', 'Copper', 'Kupfer'], '#9A3412', '#160A05', '#43210F', null], zunzun: ['ZunzúnOS', '#0F766E', '#04140F', '#0B3B32', [[94, 234, 212], [34, 197, 94]]], noche: [['Noche', 'Night', 'Nacht'], '#334155', '#05070D', '#141B2B', [[148, 163, 184], [71, 85, 105]]], selva: [['Selva', 'Jungle', 'Dschungel'], '#166534', '#04120A', '#14401F', [[250, 204, 21], [34, 197, 94]]] };
const EXT = { txt: 'editor', md: 'editor', js: 'editor', log: 'editor', csv: 'hoja', xlsx: 'hoja', docx: 'escritor', odt: 'escritor', rtf: 'escritor', zdp: 'diapos', pdf: 'pdf', png: 'viewer', jpg: 'viewer', jpeg: 'viewer', gif: 'viewer', webp: 'viewer', wav: 'player', mp3: 'player', webm: 'video', avi: 'video', zip: 'alquimia', gz: 'alquimia', exe: 'nectar', vcf: 'contactos', htm: 'apps', html: 'apps' };

/** Lo que ZunzúnOS no llevaba: llego con Ru Flux. */
const SOLO_RU = ['arpa', 'conversor', 'flamboyan', 'gps', 'llavero', 'escaque', 'renueva', 'contactos', 'camara', 'mates', 'ingles', 'lengua', 'geografia', 'informatica', 'didacticos'];
export class Sistema {
  constructor(raiz, o = {}) {
    this.raiz = raiz; this.o = { clave: 'ruflux', ...(o.zz ? { clave: 'zunzunos', tema: 'zunzun', marca: 'ZunzúnOS' } : {}), ...o }; this.v = []; this.z = 10; this.esc = 0; this.nid = 0;
    this.cfg = { tema: this.o.tema || 'ruflux', h24: 1, seg: 0, vol: 80, brillo: 100, guardia: {}, conexiones: [], ocultos: [], pin: '', bateria: 1, ...(this.o.clave ? JSON.parse(recuerda(this.o.clave + '.cfg') || '{}') : {}) };
    est.vol = this.cfg.vol / 100;
    this.disco = new Disco(this.o.clave && this.o.clave + '.disco', this.o.zz); this.nace = Date.now(); this.anfitrion = o.nombre || 'Equipo-' + (this.cfg.num ??= String(1000 + Math.floor(Math.random() * 9000))); this.guardaCfg();
    raiz.classList.add('ru'); raiz.tabIndex = -1; this.monta();
    this.fuera = [alCambiarIdioma(() => this.repinta()), this.disco.mira(() => { this.pintaIconos(); this.v.forEach(w => w.alDisco?.()); })];
    const ro = new ResizeObserver(() => this.medida()); ro.observe(raiz); this.fuera.push(() => ro.disconnect());
    this.reloj = setInterval(() => this.pintaHora(), 1000);
    raiz.addEventListener('keydown', e => this.tecla(e)); raiz.addEventListener('pointerdown', () => { if (!raiz.contains(document.activeElement)) raiz.focus({ preventScroll: true }); });
  }
  acaba() { this.v.slice().forEach(w => w.cierra(true)); this.fuera.forEach(f => f()); clearInterval(this.reloj); this.raiz.replaceChildren(); }
  guardaCfg() { if (this.o.clave) guarda(this.o.clave + '.cfg', JSON.stringify(this.cfg)); }
  get estrecho() { return this.raiz.clientWidth < 720; }

  // ------------------------------------------------------------------ montaje
  monta() {
    this.fondo = h('canvas.ru-fondo', { 'aria-hidden': 'true' }); this.marca = h('div.ru-marca', { html: zunzun() + this.letrero() }); this.persianas = h('div.ru-persianas'); this.iconos = h('div.ru-iconos'); this.mesa = h('div.ru-mesa'); this.menu = h('div.ru-inicio', { hidden: true }); this.avisos = h('div.ru-avisos', { role: 'status' }); this.capa = h('div.ru-capa', { hidden: true }); this.brillo = h('div.ru-brillo');
    this.bInicio = h('button.ru-binicio', { onclick: e => { e.stopPropagation(); this.alternaInicio(); } }); this.tareas = h('div.ru-tareas'); this.escr = h('div.ru-escr'); this.hora = h('button.ru-hora', { onclick: () => this.abre('agenda') });
    this.bandeja = h('div.ru-bandeja'); this.barra = h('div.ru-barra', this.bInicio, this.tareas, this.escr, this.bandeja, this.hora);
    const cierra = e => { if (!this.menu.hidden && !this.menu.contains(e.target) && !this.bInicio.contains(e.target)) this.menu.hidden = true; if (!this.persianas.contains(e.target)) this.recoge(); };
    this.raiz.addEventListener('pointerdown', cierra);
    this.fondo.addEventListener('contextmenu', e => { e.preventDefault(); this.menuFondo(e); });
    pon(this.raiz, this.fondo, this.marca, this.iconos, this.persianas, this.mesa, this.barra, this.menu, this.avisos, this.brillo, this.capa);
    this.repinta(); this.medida();
  }
  letrero() { return this.o.marca ? `<svg class="nombre" viewBox="0 0 250 60"><text x="125" y="46" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="600" font-size="48" fill="#CCFBF1">${this.o.marca}</text></svg>` : nombre(); }
  repinta() {
    const T = TEMAS[this.cfg.tema] || TEMAS.ruflux; this.raiz.style.setProperty('--tema', T[1]); this.raiz.style.setProperty('--ar', T[2]); this.raiz.style.setProperty('--ab', T[3]); this.brillo.style.opacity = (100 - this.cfg.brillo) / 130;
    this.marca.hidden = !!this.cfg.papel; this.pintaPersianas(); this.pintaIconos(); this.pintaBarra(); this.pintaFondo(); if (!this.menu.hidden) this.pintaInicio();
    this.v.forEach(w => { w.titulo(); w.rehaz(); });
  }
  medida() { clearTimeout(this.tmed); this.pintaFondo(); this.raiz.classList.toggle('estrecho', this.estrecho); this.v.forEach(w => w.encaja()); }
  pintaFondo() {
    const w = this.raiz.clientWidth, H = this.raiz.clientHeight - 36, c = this.fondo; if (!w || H < 50) return; const k = Math.min(devicePixelRatio || 1, 2);
    c.width = w * k; c.height = (H + 36) * k; const x = c.getContext('2d'); x.scale(k, k); const T = TEMAS[this.cfg.tema] || TEMAS.ruflux, g = x.createLinearGradient(0, 0, w * .32, H * 1.1); g.addColorStop(0, T[2]); g.addColorStop(1, T[3]); x.fillStyle = g; x.fillRect(0, 0, w, H + 36);
    if (this.cfg.papel) { const im = new Image(); im.onload = () => { const e = Math.max(w / im.width, (H + 36) / im.height); x.drawImage(im, (w - im.width * e) / 2, (H + 36 - im.height * e) / 2, im.width * e, im.height * e); }; im.src = this.cfg.papel; return; }
    const lado = cota(Math.min(w, H) * .3, 60, 420), X = w - lado * 1.45, Y = H - lado * 1.62; estela(x, w, H, X + lado * .3, Y + lado * .34, lado, { colores: T[4], paso: 5 });
    Object.assign(this.marca.style, { left: X + 'px', top: Y + 'px', width: lado + 'px' });
  }
  /** Los programas que se ven: los del sistema, menos los ocultos, mas las web apps instaladas. */
  instaladas() { try { return JSON.parse(this.o.clave && recuerda(this.o.clave + '.apps') || '[]'); } catch { return []; } }
  visibles(f) { const o = this.o.zz ? this.cfg.ocultos.concat(SOLO_RU) : this.cfg.ocultos; return [...APPS.values(), ...this.instaladas()].filter(a => a.f === f && !o.includes(a.id) && (!this.ninos || f === 5 || ['paint', 'calc', 'editor', 'snake', 'blocks', 'escaque', 'player'].includes(a.id))); }
  pintaPersianas() {
    const u = this.esc > 0 && !this.persianasFuera; vacia(this.persianas, h('button.tri', { 'aria-label': t('Secciones', 'Sections', 'Bereiche'), onclick: () => { this.persianasFuera = !this.persianasFuera; this.pintaPersianas(); } }, u ? '▶' : '▼'));
    if (!u && !(this.esc === 0 && this.persianasFuera)) FAMILIAS.forEach(([n, c], f) => { const v = this.visibles(f); if (!v.length) return;
      const col = h('div.col', { hidden: true }, v.map(a => h('button.pr', { title: tt(a.d), onclick: () => { this.recoge(); this.abre(a.id); } }, h('span', { html: iconoDe(a.id, this) }), tt(a.n))));
      const b = h('button.cab', { style: { '--c': c }, 'aria-expanded': 'false', onclick: () => { const x = col.hidden; this.recoge(); col.hidden = !x; b.setAttribute('aria-expanded', x); } }, h('i'), tt(n)); pon(this.persianas, h('div.fam', b, col)); });
  }
  recoge() { this.persianas.querySelectorAll('.col').forEach(c => { c.hidden = true; c.previousSibling.setAttribute('aria-expanded', 'false'); }); }
  pintaIconos() {
    if (this.o.sinIconos) return; const v = this.disco.lista('/sys/ESCRITOR').slice(0, 14);
    vacia(this.iconos, [['arpa', 'ARPA Navigator'], ['redlocal'], ['remoto'], ['forense'], ['mates', ['Escuela', 'School', 'Schule']]].filter(([id]) => !this.ninos && !this.o.nombre && !(this.o.zz && SOLO_RU.includes(id))).map(([id, n]) => APPS.has(id) && this.iconoMesa(iconoDe(id), tt(n || APPS.get(id).n), () => this.abre(id))),
      v.map(x => { const p = '/sys/ESCRITOR/' + x.n, dest = x.n.endsWith('.acceso') ? this.disco.lee(p) : p, n = x.n.replace(/\.acceso$/, ''), car = this.disco.esCarpeta(dest);
        return this.iconoMesa(car ? icono('files', '#D97706') : iconoDe(this.programaDe(dest)), rotulo(n), () => this.abreRuta(dest), e => this.menuEn(e, [[t('Abrir', 'Open', 'Öffnen'), () => this.abreRuta(dest)], [t('Mover a la papelera', 'Move to bin', 'In den Papierkorb'), () => this.disco.tira(p)]])); }));
  }
  iconoMesa(ico, n, f, m) { return h('button.im', { onclick: f, oncontextmenu: e => { e.preventDefault(); m?.(e); } }, h('span', { html: ico }), h('b', n)); }
  pintaBarra() {
    vacia(this.bInicio, h('span', { html: zunzun() }), h('b', t('Inicio', 'Start', 'Start')));
    vacia(this.tareas, this.v.filter(w => w.esc === this.esc).map(w => h('button', { class: '', className: w === this.foco && !w.mini ? 'on' : '', title: w.tit, onclick: () => w === this.foco && !w.mini ? w.minimiza() : w.sube() }, w.tit)));
    vacia(this.escr, !this.o.zz && [0, 1, 2, 3].map(i => h('button', { className: i === this.esc ? 'on' : '', title: t('Escritorio ', 'Desktop ', 'Schreibtisch ') + (i + 1), 'aria-pressed': String(i === this.esc), onclick: () => this.cambiaEsc(i) }, this.v.some(w => w.esc === i) ? h('i') : i + 1)));
    vacia(this.bandeja, h('button', { title: t('Red: conectada por cable (simulada)', 'Network: wired (simulated)', 'Netz: per Kabel (simuliert)'), onclick: () => this.abre('redlocal'), html: '<svg viewBox="0 0 18 16"><path fill="#4ADE80" d="M0 10h4v6H0zM6 5h4v11H6zM12 0h4v16h-4z"/></svg>' }),
      h('button', { title: t('Batería', 'Battery', 'Akku') + ' 80 %', onclick: () => this.abre('config', 'bateria'), html: '<svg viewBox="0 0 26 16"><path fill="none" stroke="#CBD5E1" stroke-width="1.6" d="M1 2h21v12H1z"/><path fill="#CBD5E1" d="M23 5h2.4v6H23z"/><path fill="#4ADE80" d="M3 4h13v8H3z"/></svg>' }),
      h('button.brv', { title: t('Brillo y volumen', 'Brightness and volume', 'Helligkeit und Lautstärke'), onclick: e => this.panelBrillo(e) }, '☼ ♫'),
      h('button.ban', { title: t('Cambiar idioma', 'Change language', 'Sprache wechseln'), 'aria-label': t('Cambiar idioma', 'Change language', 'Sprache wechseln'), onclick: () => ponIdioma((est.i + 1) % 3), html: BANDERA[est.i] })); this.pintaHora();
  }
  pintaHora() { const d = new Date(); let H = hora(d); if (!this.cfg.h24) { const x = d.getHours(); H = (x % 12 || 12) + ':' + dos(d.getMinutes()) + (x < 12 ? ' AM' : ' PM'); } if (this.cfg.seg) H += ':' + dos(d.getSeconds()); const s = H + '|' + fecha(d); if (s !== this.uh || !this.hora.firstChild) { this.uh = s; vacia(this.hora, h('b', H), h('span', fecha(d))); } }
  panelBrillo(e) { const c = this.cfg, r = (k, n, f) => h('label.fila', n, h('input', { type: 'range', min: k === 'brillo' ? 20 : 0, max: 100, value: c[k], oninput: x => { c[k] = +x.target.value; f(); this.guardaCfg(); } })); this.globo(e, h('div.brillos', r('brillo', t('Brillo', 'Brightness', 'Helligkeit'), () => this.brillo.style.opacity = (100 - c.brillo) / 130), r('vol', t('Volumen', 'Volume', 'Lautstärke'), () => { est.vol = c.vol / 100; this.v.forEach(w => w.alVolumen?.()); pita(); }))); }

  // ------------------------------------------------------------------ menu Inicio
  alternaInicio(si = this.menu.hidden) { if (si) { this.famSel = -1; this.pintaInicio(); this.menu.hidden = false; this.menu.querySelector('input')?.focus({ preventScroll: true }); } else this.menu.hidden = true; }
  pintaInicio() {
    const der = h('div.der'), abre = id => { this.menu.hidden = true; this.abre(id); };
    const ficha = a => h('button', { title: tt(a.d), onclick: () => abre(a.id) }, h('span', { html: iconoDe(a.id, this) }), tt(a.n));
    const pinta = f => { this.famSel = f; vacia(der, f < 0 ? h('p.nota', t('Elige una sección o escribe para buscar.', 'Pick a section or type to search.', 'Bereich wählen oder zum Suchen tippen.')) : this.visibles(f).map(ficha)); fams.forEach((b, i) => b.classList.toggle('on', i === f)); };
    const fams = FAMILIAS.map(([n, c], f) => h('button.fm', { onclick: () => pinta(f), onpointerenter: e => e.pointerType === 'mouse' && pinta(f) }, h('i', { style: { background: c } }), tt(n), h('em', '›')));
    const busca = h('input', { type: 'search', placeholder: t('Buscar programa', 'Find a program', 'Programm suchen'), 'aria-label': t('Buscar programa', 'Find a program', 'Programm suchen'), oninput: e => { const q = e.target.value.trim().toLowerCase(); if (!q) return pinta(-1); vacia(der, FAMILIAS.flatMap((_, f) => this.visibles(f)).filter(a => (tt(a.n) + ' ' + tt(a.d || '')).toLowerCase().includes(q)).slice(0, 12).map(ficha)); }, onkeydown: e => { if (e.key === 'Enter') der.querySelector('button')?.click(); } });
    vacia(this.menu, h('div.izq', h('div.cabe', h('span', { html: zunzun() }), h('b', this.o.marca || 'Ru Flux'), h('em', this.ninos ? t('Niños', 'Children', 'Kinder') : this.invitado ? t('Invitado', 'Guest', 'Gast') : t('Administrador', 'Administrator', 'Administrator'))), busca, fams.filter((_, f) => this.visibles(f).length), h('hr'),
      h('button.fm', { onclick: () => { this.menu.hidden = true; this.bloquea(); } }, h('i'), t('Cerrar sesión', 'Log out', 'Abmelden')), h('button.fm', { onclick: () => { this.menu.hidden = true; this.reinicia(); } }, h('i'), t('Reiniciar', 'Restart', 'Neu starten')), h('button.fm', { onclick: () => { this.menu.hidden = true; this.apaga(); } }, h('i'), t('Apagar', 'Shut down', 'Ausschalten'))), der);
    pinta(this.famSel ?? -1);
  }
  menuFondo(e) { const D = '/sys/ESCRITOR'; this.menuEn(e, [[t('Nueva carpeta', 'New folder', 'Neuer Ordner'), async () => { const n = await this.pide(t('Nombre de la carpeta', 'Folder name', 'Name des Ordners'), t('Mi carpeta', 'My folder', 'Mein Ordner')); if (n) this.disco.carpeta(D + '/' + this.disco.libre(D, n)); }], [t('Nuevo documento', 'New document', 'Neues Dokument'), async () => { const n = await this.pide(t('Nombre del documento', 'Document name', 'Name des Dokuments'), 'Nota.txt'); if (n) this.disco.escribe(D + '/' + this.disco.libre(D, n), ''); }], null, [t('Cambiar el fondo', 'Change wallpaper', 'Hintergrund ändern'), () => this.abre('config', 'fondo')], [t('Configuración', 'Settings', 'Einstellungen'), () => this.abre('config')], [t('Acerca de Ru Flux', 'About Ru Flux', 'Über Ru Flux'), () => this.abre('acerca')]]); }
  /** Menu en el sitio del raton. v: [texto, funcion] o null para la raya. */
  menuEn(e, v) { this.globo(e, h('div.menuc', v.map(x => x ? h('button', { disabled: !x[1], onclick: () => { this.quitaGlobo(); x[1](); } }, x[0]) : h('hr')))); }
  globo(e, dentro) { this.quitaGlobo(); const r = this.raiz.getBoundingClientRect(), g = this.gl = h('div.ru-globo', dentro); this.raiz.append(g); const x = cota(e.clientX - r.left, 4, r.width - g.offsetWidth - 4), y = cota(e.clientY - r.top, 4, r.height - g.offsetHeight - 40); g.style.left = x + 'px'; g.style.top = y + 'px'; setTimeout(() => this.raiz.addEventListener('pointerdown', this.fg = q => { if (!g.contains(q.target)) this.quitaGlobo(); }), 0); }
  quitaGlobo() { this.gl?.remove(); this.gl = null; if (this.fg) this.raiz.removeEventListener('pointerdown', this.fg); }

  // ------------------------------------------------------------------ programas y archivos
  programaDe(p) { return EXT[(p.split('.').pop() || '').toLowerCase()] || 'editor'; }
  abreRuta(p) { if (!this.disco.hay(p)) return this.di(t('No encuentro ese archivo.', 'That file is not there.', 'Diese Datei gibt es nicht.')); return this.disco.esCarpeta(p) ? this.abre('files', p) : this.abre(this.programaDe(p), p); }
  abre(id, arg) {
    const web = this.instaladas().find(a => a.id === id), a = APPS.get(id) || web; if (!a) return null; if (web && !APPS.has(id)) { a.m = APPS.get('apps').corre; a.d ??= ''; }
    const ya = this.v.find(w => w.a.id === id && (a.una || arg === undefined && !a.varias)); if (ya) { ya.sube(); if (arg !== undefined) { ya.arg = arg; ya.alArg ? ya.alArg(arg) : ya.rehaz(true); } return ya; }
    if (this.v.length > 23) { this.di(t('Demasiadas ventanas: cierra alguna.', 'Too many windows: close some.', 'Zu viele Fenster: Schließe einige.')); return null; }
    const w = new Ventana(this, a, arg); this.v.push(w); w.sube(); w.rehaz(); this.oAbre?.(id); return w;
  }
  cambiaEsc(i) { this.esc = i; this.v.forEach(w => w.ve()); this.persianasFuera = false; this.pintaPersianas(); this.foco = null; const w = this.v.filter(x => x.esc === i && !x.mini).sort((a, b) => b.el.style.zIndex - a.el.style.zIndex)[0]; if (w) w.sube(); else this.pintaBarra(); }
  tecla(e) {
    if (e.key === 'Escape') { if (this.gl) this.quitaGlobo(); else if (!this.menu.hidden) this.menu.hidden = true; }
    if (!this.o.zz && e.altKey && /^Digit[1-4]$/.test(e.code)) { e.preventDefault(); return this.cambiaEsc(+e.code[5] - 1); }
    const w = this.foco; if (!w || w.mini || !this.capa.hidden) return; w.teclas.forEach(f => f(e));
  }

  // ------------------------------------------------------------------ avisos y cuadros
  di(texto, tit) { const a = h('div.av', h('b', tit || this.o.marca || 'Ru Flux'), h('span', texto), h('button', { 'aria-label': t('Cerrar', 'Close', 'Schließen'), onclick: () => a.remove() }, '×')); this.avisos.append(a); while (this.avisos.children.length > 3) this.avisos.firstChild.remove(); setTimeout(() => a.remove(), 6000); }
  cuadro(tit, dentro, botones, w = 440) {
    return new Promise(ok => {
      const fin = v => { capa.remove(); this.raiz.focus({ preventScroll: true }); ok(v); }, capa = h('div.ru-modal', { onkeydown: e => { e.stopPropagation(); if (e.key === 'Escape') fin(null); if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'BUTTON') { e.preventDefault(); caja.querySelector('.pie .on')?.click(); } } });
      const caja = h('div.vent.act.fija', { role: 'dialog', 'aria-label': tit, style: { width: `min(${w}px, 94%)` } }, h('div.tb', h('span', tit), h('div.bs', h('button.x', { 'aria-label': t('Cerrar', 'Close', 'Schließen'), onclick: () => fin(null) }, '×'))), h('div.cu.di', dentro, h('div.pie', botones.map(([n, v, p]) => h('button.b', { className: 'b' + (p ? ' on' : ''), onclick: async () => { const r = typeof v === 'function' ? await v() : v; if (r !== undefined) fin(r); } }, n)))));
      capa.append(caja); this.raiz.append(capa); (caja.querySelector('input,textarea') || caja.querySelector('.pie .on') || caja).focus({ preventScroll: true });
    });
  }
  avisa(tit, x) { return this.cuadro(tit, h('p', x), [['OK', true, 1]]); }
  pregunta(tit, x, si, no) { return this.cuadro(tit, typeof x === 'string' ? h('p', x) : x, [[no || t('Cancelar', 'Cancel', 'Abbrechen'), false], [si || t('Aceptar', 'OK', 'OK'), true, 1]]); }
  pide(tit, val = '', o = {}) { const i = h('input.campo', { value: val, type: o.tipo || 'text', maxLength: 120, style: { width: '100%' } }); setTimeout(() => { i.focus({ preventScroll: true }); i.select(); }, 30); return this.cuadro(tit, h('label', o.texto && h('p', o.texto), i), [[t('Cancelar', 'Cancel', 'Abbrechen'), null], [t('Aceptar', 'OK', 'OK'), () => i.value.trim().replace(/\//g, '-') || undefined, 1]]); }
  /** Elegir un archivo que ya existe o, con `guardar`, el sitio y el nombre de uno nuevo. */
  async archivo({ guardar, ext, dir = '/sys/DOCS', nombre: nom = '' } = {}) {
    let cwd = dir, sel = ''; const li = h('div.lista.alta'), ruta = h('div.ruta'), i = h('input.campo', { value: nom, style: { width: '100%' } });
    const pinta = () => { ruta.textContent = cwd; vacia(li, cwd !== '/' && h('button.li', { onclick: () => { cwd = this.disco.normal(cwd + '/..'); pinta(); } }, '..'), this.disco.lista(cwd).filter(x => x.carpeta || !ext || ext.some(e => x.n.toLowerCase().endsWith('.' + e))).map(x => { const b = h('button.li', { onclick: () => { if (x.carpeta) { cwd = this.disco.normal(cwd + '/' + x.n); sel = ''; pinta(); } else { sel = cwd + '/' + x.n; if (guardar) i.value = x.n; li.querySelectorAll('.on').forEach(q => q.classList.remove('on')); b.classList.add('on'); } }, ondblclick: () => { if (!x.carpeta) b.closest('.vent').querySelector('.pie .on').click(); } }, h('span', { html: x.carpeta ? icono('files', '#D97706') : iconoDe(this.programaDe(x.n)) }), rotulo(x.n)); return b; })); };
    pinta(); return this.cuadro(guardar ? t('Guardar como', 'Save as', 'Speichern unter') : t('Abrir', 'Open', 'Öffnen'), h('div', ruta, li, guardar && h('label.fila', t('Nombre', 'Name', 'Name'), i)), [[t('Cancelar', 'Cancel', 'Abbrechen'), null], [guardar ? t('Guardar', 'Save', 'Speichern') : t('Abrir', 'Open', 'Öffnen'), () => { if (!guardar) return sel || undefined; let n = i.value.trim().replace(/\//g, '-'); if (!n) return undefined; if (ext && !ext.some(e => n.toLowerCase().endsWith('.' + e))) n += '.' + ext[0]; if (this.disco.protegido(cwd + '/' + n)) { this.di(t('Ese disco está protegido contra escritura.', 'That disk is write-protected.', 'Dieses Laufwerk ist schreibgeschützt.')); return undefined; } return this.disco.normal(cwd + '/' + n); }, 1]], 520);
  }
  /** La guardia de red: ningun programa sale a Internet sin permiso. Aqui las salidas que pregunta son de verdad. */
  async guardia(id, sitio, que) {
    const g = this.cfg.guardia[id], apunta = r => { this.cfg.conexiones.unshift({ id, sitio, r, m: Date.now() }); this.cfg.conexiones.length = Math.min(this.cfg.conexiones.length, 40); this.guardaCfg(); return r; };
    if (g === 'si') return apunta(true); if (g === 'no') { this.di(t('La guardia de red tiene bloqueado este programa. Se cambia en Configuración, Conexiones.', 'The network guard blocks this program. Change it in Settings, Connections.', 'Der Netzwächter sperrt dieses Programm. Ändern unter Einstellungen, Verbindungen.')); return apunta(false); }
    const n = tt((APPS.get(id) || this.instaladas().find(a => a.id === id))?.n || id), r = await this.cuadro(t('Permiso de Internet', 'Internet permission', 'Internet-Erlaubnis'), h('div', h('p', h('b', n), t(' quiere conectarse a ', ' wants to connect to ', ' möchte sich verbinden mit '), h('b', sitio), '.'), que && h('p.nota', que), h('p.nota', t('Esta conexión es real: sale de tu navegador.', 'This connection is real: it leaves your browser.', 'Diese Verbindung ist echt: Sie geht von deinem Browser aus.'))), [[t('Bloquear', 'Block', 'Sperren'), 'no'], [t('Solo ahora', 'Just once', 'Nur jetzt'), 'una'], [t('Permitir siempre', 'Always allow', 'Immer erlauben'), 'si', 1]], 480);
    if (r === 'si' || r === 'no') this.cfg.guardia[id] = r; return apunta(r === 'si' || r === 'una');
  }
  /** Imprimir: vista previa, impresoras (tambien las que comparten otros equipos) y guardar como PDF con el navegador. */
  async imprime(tit, html) {
    const imp = this.cfg.impresoras || ['Samsung ML-1640 (USB)'], marco = h('iframe', { title: tit, sandbox: 'allow-same-origin allow-modals', srcdoc: `<!doctype html><meta charset=utf-8><title>${tit.replace(/</g, '')}</title><style>body{font:14px/1.5 Georgia,serif;margin:26px;color:#111}img,canvas{max-width:100%}table{border-collapse:collapse}td,th{border:1px solid #999;padding:3px 7px}pre{white-space:pre-wrap}</style>${html}`, style: { width: '100%', height: '260px', border: '1px solid #94A3B8', background: '#fff' } }), sel = h('select.campo', imp.concat(this.cfg.compartidas || []).map(x => h('option', x)));
    const r = await this.cuadro(t('Imprimir', 'Print', 'Drucken') + ': ' + tit, h('div', marco, h('label.fila', t('Impresora', 'Printer', 'Drucker'), sel)), [[t('Cancelar', 'Cancel', 'Abbrechen'), null], ['PDF', () => { marco.contentWindow.focus(); marco.contentWindow.print(); return undefined; }], [t('Imprimir', 'Print', 'Drucken'), () => sel.value, 1]], 560);
    if (r) { (this.cola ??= []).push({ tit, imp: r, m: Date.now() }); this.di(t(`«${tit}» enviado a ${r} (impresora simulada).`, `“${tit}” sent to ${r} (simulated printer).`, `„${tit}“ an ${r} gesendet (simulierter Drucker).`), t('Impresoras', 'Printers', 'Drucker')); this.disco.cambia(); }
  }

  // ------------------------------------------------------------------ encender y apagar
  async enciende(rapido) {
    const c = this.capa; c.hidden = false; c.className = 'ru-capa arranca'; const barra = h('i'), log = h('pre'); vacia(c, h('div.caja', h('div.bz', { html: zunzun() + this.letrero() }), h('div.prog', barra), log));
    const L = [this.o.zz ? 'zunzunos 2.20 x86_64' : 'ru flux 0.9.14 x86_64', ...(this.o.zz ? [] : ['smp: 4 ' + t('núcleos en marcha', 'cores running', 'Kerne laufen')]), 'pci: ahci, xhci, hda, e1000e', 'usb: ' + t('teclado, ratón', 'keyboard, mouse', 'Tastatur, Maus'), this.o.zz ? 'vfs: /sys fat32 ZUNZUN' : 'vfs: /sys fat32 RU FLUX', 'wm: ' + (this.o.zz ? t('escritorio', 'desktop', 'Schreibtisch') : t('4 escritorios', '4 desktops', '4 Schreibtische'))], paso = quieto() || rapido ? 60 : 260; let ya = false; c.onclick = () => ya = true;
    for (let i = 0; i < L.length && !ya; i++) { log.textContent += L[i] + '\n'; barra.style.width = (i + 1) / L.length * 100 + '%'; await espera(paso); }
    c.onclick = null; c.classList.add('fuera'); await espera(ya ? 60 : 320); c.hidden = true; c.className = 'ru-capa'; this.nace = Date.now(); this.encendido = true; this.oEnciende?.();
  }
  bloquea() { // la pantalla de inicio de sesion
    const c = this.capa; c.hidden = false; c.className = 'ru-capa sesion'; const entra = (inv, nin) => { this.invitado = inv; if (!!nin !== !!this.ninos) this.v.slice().forEach(w => w.cierra(true)); this.ninos = nin; c.hidden = true; this.repinta(); };
    const pin = async () => { if (!this.cfg.pin) return entra(false, false); const x = await this.pide('PIN', '', { tipo: 'password' }); if (x === this.cfg.pin) entra(false, false); else if (x !== null) this.di(t('PIN incorrecto.', 'Wrong PIN.', 'Falsche PIN.')); };
    const pinta = () => vacia(c, h('div.caja', h('div.bz', { html: zunzun() + this.letrero() }), h('div.quien', h('button', { onclick: pin }, h('span', 'A'), t('Administrador', 'Administrator', 'Administrator')), this.cfg.ninos ? h('button', { onclick: () => entra(false, true) }, h('span', '★'), t('Niños', 'Children', 'Kinder')) : h('button', { onclick: () => entra(true, false) }, h('span', '?'), t('Invitado', 'Guest', 'Gast'))), h('div.leng', ['Español', 'English', 'Deutsch'].map((n, i) => h('button', { className: i === est.i ? 'on' : '', onclick: () => { ponIdioma(i); pinta(); } }, h('span', { html: BANDERA[i] }), n))), h('button.b', { onclick: () => this.apaga() }, t('Apagar', 'Shut down', 'Ausschalten')))); pinta();
  }
  cierraTodo() { this.v.slice().forEach(w => w.cierra(true)); }
  async reinicia() { this.cierraTodo(); await this.enciende(); }
  apaga() { this.cierraTodo(); this.encendido = false; const c = this.capa; c.hidden = false; c.className = 'ru-capa apagado'; vacia(c, h('div.caja', h('div.bz', { html: zunzun() }), h('button.encender', { onclick: () => this.enciende() }, h('span', { html: '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M12 3v8M6.6 6.6a7.6 7.6 0 1 0 10.8 0"/></svg>' }), t('Encender', 'Switch on', 'Einschalten')))); this.oApaga?.(); }
}

export class Ventana {
  constructor(s, a, arg) {
    this.s = s; this.a = a; this.arg = arg; this.e = {}; this.esc = s.esc; this.teclas = []; this.fin = []; this.tit = tt(a.n);
    this.cu = h('div.cu'); this.tt_ = h('span', this.tit);
    const bs = h('div.bs', h('button', { 'aria-label': t('Minimizar', 'Minimise', 'Minimieren'), onclick: () => this.minimiza() }, h('i.mi')), h('button', { 'aria-label': t('Maximizar', 'Maximise', 'Maximieren'), onclick: () => this.maximiza() }, h('i.ma')), h('button.x', { 'aria-label': t('Cerrar', 'Close', 'Schließen'), onclick: () => this.cierra() }, '×'));
    this.tb = h('div.tb', { ondblclick: e => { if (!e.target.closest('.bs')) this.maximiza(); } }, this.tt_, bs);
    this.el = h('section.vent', { 'aria-label': this.tit, onpointerdown: () => { if (s.foco !== this) this.sube(); } }, this.tb, this.cu, ['n', 's', 'e', 'o', 'ne', 'no', 'se', 'so'].map(d => h('div.tir.' + d, { onpointerdown: e => this.estira(e, d) })));
    const R = s.mesa.getBoundingClientRect(), W = s.mesa.clientWidth, H = s.mesa.clientHeight, k = s.nid++ % 6; this.w = Math.min(a.w, W - 16); this.hh = Math.min(a.h, H - 10); this.x = cota(Math.round((W - this.w) / 2 - 90 + k * 28), 0, Math.max(0, W - this.w)); this.y = cota(Math.round((H - this.hh) / 2 - 40 + k * 22), 0, Math.max(0, H - this.hh)); void R;
    this.tb.addEventListener('pointerdown', e => this.arrastra(e)); s.mesa.append(this.el); if (a.max || s.estrecho || a.w > W - 30 || a.h > H - 6) this.max = true; this.encaja();
  }
  titulo(x) { if (x !== undefined) this.tp = x; const n = tt(this.a.n); this.tit = this.tp ? (this.a.id === 'files' || this.a.solo ? '' : n + ' - ') + this.tp : n; if (this.a.id === 'files' && this.tp) this.tit = n + ' - ' + this.tp; this.tt_.textContent = this.tit; this.el.setAttribute('aria-label', this.tit); this.s.pintaBarra(); }
  /** Vuelve a pintar el contenido: al abrir, al cambiar de idioma o al recibir otro archivo. Lo que haya en `e` se conserva. */
  rehaz(nuevo) { if (nuevo) this.e = {}; this.limpia(); this.cu.replaceChildren(); this.cu.className = 'cu ' + (this.a.k || ''); this.alDisco = this.alArg = this.alVolumen = null; try { this.a.m(this); } catch (e) { console.error(e); this.cu.append(h('p.nota', 'Error: ' + e.message)); } }
  limpia() { this.fin.forEach(f => f()); this.fin = []; this.teclas = []; }
  al(f) { this.fin.push(f); return f; }
  cada(f, ms) { const i = setInterval(() => { if (!this.mini && document.visibilityState === 'visible') f(); }, ms); this.fin.push(() => clearInterval(i)); return () => clearInterval(i); }
  luego(f, ms) { const i = setTimeout(f, ms); this.fin.push(() => clearTimeout(i)); }
  anima(f) { let vivo = true, a = 0; const g = x => { if (!vivo) return; if (!this.mini && this.esc === this.s.esc) f(x, a ? Math.min(x - a, 60) : 16); a = x; requestAnimationFrame(g); }; requestAnimationFrame(g); const p = () => vivo = false; this.fin.push(p); return p; }
  tecla(f) { this.teclas.push(f); }
  /** Un lienzo nitido que se ajusta al hueco; `f(ctx, ancho, alto)` lo pinta cada vez que cambia. */
  lienzo(caja, f) { const c = h('canvas', { style: { position: 'absolute', left: 0, top: 0 } }); caja.append(c); const m = () => { const w = caja.clientWidth, H = caja.clientHeight, k = Math.min(devicePixelRatio || 1, 2); if (!w || !H) return; c.width = w * k; c.height = H * k; c.style.width = w + 'px'; c.style.height = H + 'px'; const x = c.getContext('2d'); x.scale(k, k); c.W = w; c.H = H; c.x = x; f?.(x, w, H); }; const r = new ResizeObserver(m); r.observe(caja); this.fin.push(() => r.disconnect()); m(); c.pinta = () => { if (c.x) { c.x.save(); f(c.x, c.W, c.H); c.x.restore(); } }; return c; }
  encaja() { const W = this.s.mesa.clientWidth, H = this.s.mesa.clientHeight, e = this.el.style; if (this.s.estrecho) this.max = true; this.el.classList.toggle('max', !!this.max); if (this.max) Object.assign(e, { left: 0, top: 0, width: '100%', height: '100%' }); else { this.x = cota(this.x, 60 - this.w, W - 60); this.y = cota(this.y, 0, Math.max(0, H - 26)); Object.assign(e, { left: this.x + 'px', top: this.y + 'px', width: this.w + 'px', height: this.hh + 'px' }); } }
  sube() { if (this.esc !== this.s.esc) this.s.cambiaEsc(this.esc); this.mini = false; this.ve(); this.el.style.zIndex = ++this.s.z; this.s.v.forEach(w => w.el.classList.toggle('act', w === this)); this.s.foco = this; this.s.pintaBarra(); }
  ve() { this.el.hidden = this.mini || this.esc !== this.s.esc; }
  minimiza() { this.mini = true; this.ve(); if (this.s.foco === this) this.s.foco = null; this.s.pintaBarra(); }
  maximiza() { if (this.s.estrecho) return; this.max = !this.max; this.encaja(); }
  cierra(ya) { if (!ya && this.antes && this.antes() === false) return; this.limpia(); this.alCerrar?.(); this.el.remove(); const v = this.s.v; v.splice(v.indexOf(this), 1); if (this.s.foco === this) { this.s.foco = null; const w = v.filter(x => x.esc === this.s.esc && !x.mini).sort((a, b) => b.el.style.zIndex - a.el.style.zIndex)[0]; if (w) return w.sube(); } this.s.pintaBarra(); }
  sigue(e, f) { const x0 = e.clientX, y0 = e.clientY, q = e.currentTarget; e.preventDefault(); q.setPointerCapture(e.pointerId); this.s.raiz.classList.add('moviendo'); const m = v => f(v.clientX - x0, v.clientY - y0), u = () => { q.removeEventListener('pointermove', m); this.s.raiz.classList.remove('moviendo'); }; q.addEventListener('pointermove', m); q.addEventListener('pointerup', u, { once: true }); q.addEventListener('pointercancel', u, { once: true }); }
  arrastra(e) { if (e.target.closest('.bs') || e.button || this.s.estrecho) return; const a = this.x, b = this.y, eraMax = this.max, R = this.s.mesa.getBoundingClientRect(); this.sigue(e, (dx, dy) => { if (this.max) { if (Math.hypot(dx, dy) < 8) return; this.max = false; } if (eraMax) { this.x = e.clientX - R.left - this.w / 2 + dx; this.y = dy; } else { this.x = a + dx; this.y = b + dy; } this.encaja(); }); }
  estira(e, d) { if (this.max) return; e.stopPropagation(); const { x, y, w, hh } = this; this.sigue(e, (dx, dy) => { if (d.includes('e')) this.w = Math.max(260, w + dx); if (d.includes('s')) this.hh = Math.max(160, hh + dy); if (d.includes('o')) { this.w = Math.max(260, w - dx); this.x = x + w - this.w; } if (d.includes('n')) { this.hh = Math.max(160, hh - dy); this.y = y + hh - this.hh; } this.encaja(); }); }
}
/** Botones, barras y listas que se repiten en los programas. */
export const bot = (n, f, on, p) => h('button.b', { className: 'b' + (on ? ' on' : ''), type: 'button', onclick: f, ...p }, n);
export const tabs = (v, i, f) => h('div.tabs', { role: 'tablist' }, v.map((n, k) => h('button', { role: 'tab', 'aria-selected': String(k === i), className: k === i ? 'on' : '', onclick: () => f(k) }, n)));
export const progreso = v => h('div.prog', h('i', { style: { width: v + '%' } }));
