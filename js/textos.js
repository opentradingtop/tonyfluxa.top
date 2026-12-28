// Las paginas de solo texto: aviso.html y 404.html.
import { $, pagina } from './pagina.js';
const T = { aviso: ['Privacidad y créditos · Ru Flux', 'Privacy and credits · Ru Flux', 'Datenschutz und Nachweise · Ru Flux'], nada: ['Página no encontrada · Ru Flux', 'Page not found · Ru Flux', 'Seite nicht gefunden · Ru Flux'] };
pagina(T[$('main').dataset.titulo]);
