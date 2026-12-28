// El fondo de Ru Flux: el degradado y las lineas que salen de las alas (las mismas cuentas que rust/marca), aqui con tiempo y con raton.
const mez = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const COBRE = [253, 186, 116], COBRE2 = [194, 65, 12], AGUA2 = [14, 116, 144];
export function estela(c, w, h, x0, y0, lado, o = {}) {
  const { t = 0, px = -1, py = 0, fuerza = 0, brillo = 1, paso = 6 } = o, N = 34;
  c.lineWidth = o.grueso || 1;
  for (let k = 0; k < N; k++) {
    const f = k / (N - 1), col = f < .5 ? mez(COBRE, COBRE2, f * 2) : mez(COBRE2, AGUA2, f * 2 - 1), g = c.createLinearGradient(0, 0, x0, 0), a = o.colores?.[f < .5 ? 0 : 1] || col;
    g.addColorStop(0, `rgba(${a},${.075 * brillo})`); g.addColorStop(.83, `rgba(${a},${.3 * brillo})`); g.addColorStop(1, `rgba(${a},0)`);
    c.strokeStyle = g; c.beginPath();
    for (let x = x0; x > -paso; x -= paso) {
      const s = (x0 - x) / x0, ab = s * s * (3 - 2 * s);
      let y = y0 + (f - .5) * (lado * .2 + h * .62 * ab) + Math.sin((.42 * s + .16 * f + .5 + t * .06) * 2 * Math.PI) * h * .15 * ab + s * h * .02;
      if (t) y += Math.sin(t * 1.1 + s * 5 + f * 2.4) * 7 * ab;
      if (fuerza) { const dx = x - px, dy = y - py, d = dx * dx + dy * dy; y += dy / (Math.sqrt(d) + 30) * 46 * fuerza * Math.exp(-d / 26000); }
      x === x0 ? c.moveTo(x, y) : c.lineTo(x, y);
    }
    c.stroke();
  }
}
