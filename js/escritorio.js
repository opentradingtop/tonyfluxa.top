// El escritorio a pantalla completa (escritorio.html).
import { idiomaInicial, t, alCambiarIdioma } from './base.js';
import { Sistema, APPS } from './programas.js';
import { uneRed } from './apps/internet.js';
idiomaInicial();
const zz = new URLSearchParams(location.search).get('os') === 'zunzunos', s = new Sistema(document.getElementById('ru'), { zz }); window.ruflux = s; uneRed(s);
const tit = () => document.title = (zz ? 'ZunzúnOS' : 'Ru Flux') + t(': el escritorio en tu navegador', ': the desktop in your browser', ': der Schreibtisch im Browser'); tit(); alCambiarIdioma(tit);
const pide = () => { const m = /abrir=([\w-]+)/.exec(location.hash + '&' + location.search); return m && APPS.has(m[1]) ? m[1] : null; };
s.enciende(!!pide()).then(() => { const a = pide(); if (a) s.abre(a); else s.di(t('Doble clic en la barra de una ventana para maximizarla. Todo se guarda en este navegador.', 'Double-click a title bar to maximise. Everything is kept in this browser.', 'Doppelklick auf eine Titelleiste maximiert sie. Alles bleibt in diesem Browser.'), t('Bienvenido', 'Welcome', 'Willkommen')); });
addEventListener('hashchange', () => { const a = pide(); if (a) s.abre(a); });
