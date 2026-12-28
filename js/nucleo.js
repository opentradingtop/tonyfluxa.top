// El puente con los modulos de Rust del sistema (web/wasm/lib.rs). Vale igual en la pagina y en un hilo aparte.
let ex = null;
const enc = new TextEncoder(), dec = new TextDecoder();
export async function arranca() {
  if (ex) return;
  const url = new URL('ruweb.wasm', import.meta.url);
  const r = await fetch(url); if (!r.ok) throw new Error('ruweb.wasm ' + r.status);
  const { instance } = await WebAssembly.instantiate(await r.arrayBuffer(), { e: { ahora: () => Date.now() } });
  ex = instance.exports;
}
function crudo(a) {
  const b = enc.encode(a.join('\x1f')), p = ex.pide(b.length);
  new Uint8Array(ex.memory.buffer, p, b.length).set(b);
  const s = ex.manda(p, b.length);
  return new Uint8Array(ex.memory.buffer, s, ex.largo());
}
export const listo = () => !!ex;
export const pide = (...a) => JSON.parse(dec.decode(crudo(a)));
export const bytes = (...a) => crudo(a).slice();
