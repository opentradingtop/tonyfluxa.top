// El disco del simulador: un arbol de carpetas que se guarda en este navegador (y en ningun otro sitio).
import { guarda, recuerda, olvida, t } from './base.js';
const D = h => ({ h: h || {} }), F = (d, m) => ({ d, m: m || Date.now() });
const LEEME = zz => zz ? t(`ZUNZÚNOS

El primero: un sistema operativo de 64 bits con núcleo propio, escrito en C desde cero en 2026.
Su nombre es el de un colibrí cubano. De él nació Ru Flux.
Esto es una recreación para la web: puedes tocarlo todo, no se rompe nada.

Para probar el de verdad: github.com/opentradingtop/zunzunos
`, `ZUNZÚNOS

The first one: a 64-bit operating system with its own kernel, written in C from scratch in 2026.
It is named after a Cuban hummingbird. Ru Flux grew out of it.
This is a recreation for the web: touch everything, nothing breaks.

To try the real one: github.com/opentradingtop/zunzunos
`, `ZUNZÚNOS

Das erste: ein 64-Bit-Betriebssystem mit eigenem Kernel, 2026 von Grund auf in C geschrieben.
Es heißt nach einem kubanischen Kolibri. Aus ihm entstand Ru Flux.
Das hier ist eine Nachbildung fürs Web: Fass alles an, es geht nichts kaputt.

Das echte System: github.com/opentradingtop/zunzunos
`) : t(`RU FLUX

Sistema operativo de 64 bits con núcleo propio, escrito desde cero y en marcha hacia Rust.
Esto es una recreación para la web: puedes tocarlo todo, no se rompe nada.

- Lo que guardes se queda en este navegador. Nadie más lo ve.
- El ajedrez, la Escuela y el GPS usan el mismo código Rust que el sistema de verdad.
- ARPA Navigator y el Conversor a HTML son las aplicaciones auténticas.

Para probar el de verdad: github.com/opentradingtop/ru-flux
`, `RU FLUX

A 64-bit operating system with its own kernel, written from scratch and moving to Rust.
This is a recreation for the web: touch everything, nothing breaks.

- What you save stays in this browser. Nobody else sees it.
- Chess, School and GPS use the same Rust code as the real system.
- ARPA Navigator and the HTML converter are the genuine applications.

To try the real one: github.com/opentradingtop/ru-flux
`, `RU FLUX

Ein 64-Bit-Betriebssystem mit eigenem Kernel, von Grund auf geschrieben, auf dem Weg zu Rust.
Das hier ist eine Nachbildung fürs Web: Fass alles an, es geht nichts kaputt.

- Was du speicherst, bleibt in diesem Browser. Niemand sonst sieht es.
- Schach, Schule und GPS nutzen denselben Rust-Code wie das echte System.
- ARPA Navigator und der HTML-Konverter sind die echten Anwendungen.

Das echte System: github.com/opentradingtop/ru-flux
`);
const inicial = zz => D({
  sys: D({
    DOCS: D({ 'LEEME.TXT': F(LEEME(zz)), 'Presupuesto.csv': F('Concepto,Enero,Febrero,Marzo\nAlquiler,850,850,850\nComida,320,295,341\nLuz,64,71,58\nInternet,30,30,30\nTotal,=SUMA(B2:B5),=SUMA(C2:C5),=SUMA(D2:D5)\n'),
      'Carta.html': F(t('<h1>Cuaderno de bitácora</h1><p>Hoy el <b>X220</b> ha arrancado desde una memoria USB de cuatro gigas, con un núcleo que hace un mes no existía.</p><p>El teclado escribe, el ratón se mueve y la WiFi, por fin, conecta.</p>', '<h1>Logbook</h1><p>Today the <b>X220</b> booted from a four-gigabyte USB stick, with a kernel that did not exist a month ago.</p><p>The keyboard types, the mouse moves and the WiFi, at last, connects.</p>', '<h1>Logbuch</h1><p>Heute ist das <b>X220</b> von einem USB-Stick mit vier Gigabyte gestartet, mit einem Kernel, den es vor einem Monat noch nicht gab.</p><p>Die Tastatur schreibt, die Maus bewegt sich und das WLAN verbindet sich endlich.</p>')),
      'Presentación.zdp': F(t('# Ru Flux\nUn sistema operativo entero, escrito desde cero\n---\n# Qué lleva\n- Núcleo, controladores y red propios\n- Escritorio con cuatro pantallas\n- Oficina, música, juegos y escuela\n---\n# Dónde funciona\n- ThinkPad X220 y Edge\n- MacBook Pro de 2009\n---\n# Gracias\nPulsa Esc para salir', '# Ru Flux\nA whole operating system, written from scratch\n---\n# What is in it\n- Its own kernel, drivers and network\n- A desktop with four screens\n- Office, music, games and school\n---\n# Where it runs\n- ThinkPad X220 and Edge\n- 2009 MacBook Pro\n---\n# Thank you\nPress Esc to leave', '# Ru Flux\nEin ganzes Betriebssystem, von Grund auf geschrieben\n---\n# Was drin ist\n- Eigener Kernel, Treiber und Netzwerk\n- Desktop mit vier Bildschirmen\n- Büro, Musik, Spiele und Schule\n---\n# Wo es läuft\n- ThinkPad X220 und Edge\n- MacBook Pro von 2009\n---\n# Danke\nMit Esc beenden')),
      'Solicitud.pdf': F('%PDF-ruflux'), 'Contactos.vcf': F('BEGIN:VCARD\nVERSION:3.0\nFN:Ada Lovelace\nTEL:+44 20 7946 0018\nEMAIL:ada@example.org\nEND:VCARD\nBEGIN:VCARD\nVERSION:3.0\nFN:Alan Turing\nTEL:+44 20 7946 0123\nEMAIL:alan@example.org\nEND:VCARD\nBEGIN:VCARD\nVERSION:3.0\nFN:Grace Hopper\nTEL:+1 202 555 0147\nEMAIL:grace@example.org\nEND:VCARD\n'),
      Descargas: D(), Dibujos: D(), Grabaciones: D(), Capturas: D(), Red: D({ Adjuntos: D() }), Recibidos: D() }),
    ESCRITOR: D({ 'LEEME.TXT.acceso': F('/sys/DOCS/LEEME.TXT'), 'DOCS.acceso': F('/sys/DOCS') }),
    PROGRAMAS: D({ 'hola.exe': F('MZ'), 'reloj.exe': F('MZ') }), FORENSE: D(), MODELOS: D(),
    ZUNZUN: D({ 'CONFIG.TXT': F(zz ? 'idioma=es\ntema=zunzun\n' : 'idioma=es\ntema=ruflux\nescritorios=4\n'), 'DIAGNOST.TXT': F('nucleo: 4 hilos en marcha\nusb: ehci, 2 concentradores\nwifi: Intel 6205, conectada\n') }) }),
  ata0p1: D({ Windows: D({ System32: D({ 'ntoskrnl.exe': F('MZ'), LogFiles: D({ 'SrtTrail.txt': F('Boot critical file c:\\windows\\system32\\drivers\\storahci.sys is corrupt.') }) }) }), Users: D({ Marta: D({ Documents: D({ 'tesis.docx': F('PK'), 'fotos-verano.zip': F('PK') }), Pictures: D({ 'playa.jpg': F('JFIF') }) }) }) }),
  rd: D({ bin: D(), 'version.txt': F(zz ? 'ZunzúnOS 2.20\n' : 'Ru Flux 0.9.14\n'), tmp: D() }), papelera: D(),
});
export class Disco {
  constructor(clave, zz) { this.clave = clave; this.zz = zz; this.oyen = new Set(); try { this.r = clave && JSON.parse(recuerda(clave)); } catch { this.r = null; } if (!this.r?.h?.sys) this.r = inicial(zz); }
  partes(p) { const o = []; for (const x of p.split('/')) if (x === '..') o.pop(); else if (x && x !== '.') o.push(x); return o; }
  normal(p, cwd = '/') { return '/' + this.partes(p.startsWith('/') ? p : cwd + '/' + p).join('/'); }
  nodo(p) { let n = this.r; for (const x of this.partes(p)) { n = n?.h?.[x]; if (!n) return null; } return n; }
  hay(p) { return !!this.nodo(p); }
  esCarpeta(p) { return !!this.nodo(p)?.h; }
  lista(p) { const n = this.nodo(p); if (!n?.h) return []; return Object.entries(n.h).map(([k, v]) => ({ n: k, carpeta: !!v.h, tam: v.h ? 0 : this.peso(v), m: v.m || 0 })).sort((a, b) => b.carpeta - a.carpeta || a.n.localeCompare(b.n)); }
  peso(v) { return v.b ?? (v.d || '').length; }
  lee(p) { return this.nodo(p)?.d ?? null; }
  padre(p) { const v = this.partes(p), n = v.pop(); return ['/' + v.join('/'), n]; }
  protegido(p) { return /^\/(ata0p1|rd)(\/|$)/.test(this.normal(p)) && !/^\/rd\/tmp\//.test(p); }
  escribe(p, d, mas) { const [c, n] = this.padre(p), q = this.nodo(c); if (!q?.h || !n || this.protegido(p)) return false; q.h[n] = { ...F(d), ...mas }; this.cambia(); return true; }
  carpeta(p) { let n = this.r; if (this.protegido(p)) return false; for (const x of this.partes(p)) { n.h[x] ??= D(); n = n.h[x]; if (!n.h) return false; } this.cambia(); return true; }
  quita(p) { const [c, n] = this.padre(p), q = this.nodo(c); if (!q?.h?.[n] || this.protegido(p) || c === '/') return false; delete q.h[n]; this.cambia(); return true; }
  libre(c, n) { if (!this.hay(c + '/' + n)) return n; const i = n.lastIndexOf('.'), a = i > 0 ? n.slice(0, i) : n, b = i > 0 ? n.slice(i) : ''; for (let k = 2; ; k++) if (!this.hay(`${c}/${a} (${k})${b}`)) return `${a} (${k})${b}`; }
  copia(a, b) { const n = this.nodo(a), [c, m] = this.padre(b), q = this.nodo(c); if (!n || !q?.h || this.protegido(b) || (b + '/').startsWith(a + '/')) return false; q.h[m] = structuredClone(n); this.cambia(); return true; }
  mueve(a, b) { return a === b || this.copia(a, b) && (this.quita(a), true); }
  tira(p) { const n = this.nodo(p), [, m] = this.padre(p); if (!n || this.protegido(p)) return false; const k = this.libre('/papelera', m); this.r.h.papelera.h[k] = { ...structuredClone(n), de: this.normal(p) }; return this.quita(p); }
  recupera(k) { const n = this.r.h.papelera.h[k]; if (!n) return false; const [c, m] = this.padre(n.de || '/sys/DOCS/' + k); this.carpeta(c); const de = this.libre(c, m); delete n.de; this.nodo(c).h[de] = n; delete this.r.h.papelera.h[k]; this.cambia(); return c + '/' + de; }
  /** Avisa a quien mire y guarda. Si no cabe, sigue en memoria mientras dure la visita. */
  cambia() { clearTimeout(this.tm); this.tm = setTimeout(() => { if (this.clave) this.cabe = guarda(this.clave, JSON.stringify(this.r)); this.oyen.forEach(f => f()); }, 60); }
  mira(f) { this.oyen.add(f); return () => this.oyen.delete(f); }
  foto() { return JSON.stringify(this.r); }
  vuelve(x) { this.r = JSON.parse(x); this.cambia(); }
  borraTodo() { if (this.clave) olvida(this.clave); this.r = inicial(this.zz); this.cambia(); }
}
/** El nombre que se ensena de las carpetas del sistema: cambia con el idioma, como en Ru Flux, sin tocar el disco. */
export const rotulo = n => ({ DOCS: t('Documentos', 'Documents', 'Dokumente'), ESCRITOR: t('Escritorio', 'Desktop', 'Schreibtisch'), Descargas: t('Descargas', 'Downloads', 'Downloads'), Capturas: t('Capturas', 'Screenshots', 'Bildschirmfotos'), Dibujos: t('Dibujos', 'Drawings', 'Zeichnungen'), Grabaciones: t('Grabaciones', 'Recordings', 'Aufnahmen'), Recibidos: t('Recibidos', 'Received', 'Empfangen'), PROGRAMAS: t('Programas', 'Programs', 'Programme'), papelera: t('Papelera', 'Bin', 'Papierkorb') })[n] || n;
