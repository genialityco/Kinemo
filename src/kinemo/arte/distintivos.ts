/** Un dibujo vivo por experiencia. Cada uno se entiende quieto y responde cuando alguien lo toca. */
import { entre, Estallido, mezcla, rebote, sale, sobre, suave, TAU, type Colores, type Obra, type Pincel, type Taller } from "./util";

/** Busto de frente, para fotos y pantallas. `que` cambia el personaje. */
function busto(p: Pincel, x: number, y: number, r: number, que: number, col: { figura: string; acento: string; fondo: string }) {
  p.tinta(col.figura);
  if (que === 1) { p.circulo(x, y - r * 0.05, r * 0.86, 0.012, 1).llenar(); p.tinta(col.fondo).caja(x, y - r * 0.02, r * 1.12, r * 0.74, 0, 1, 2).llenar(); p.tinta(col.figura).circulo(x, y, r * 0.3).llenar(); p.tinta(col.figura).poligono([[x - r * 1.05, y + r * 2], [x - r * 0.8, y + r * 0.98], [x + r * 0.8, y + r * 0.98], [x + r * 1.05, y + r * 2]], 1, 3).llenar(); p.tinta(col.acento).caja(x, y + r * 1.42, r * 0.5, r * 0.3).llenar(); return; }
  if (que === 3) p.tinta(col.acento).poligono([[x - r * 0.7, y + r * 0.8], [x + r * 0.7, y + r * 0.8], [x + r * 1.5, y + r * 2.05], [x - r * 1.5, y + r * 2.05]], 1, 9).llenar();
  p.tinta(col.figura).circulo(x, y, r * 0.62, 0.03, 4).llenar();
  p.poligono([[x - r * 1.02, y + r * 2], [x - r * 0.72, y + r * 0.98], [x - r * 0.22, y + r * 0.76], [x + r * 0.22, y + r * 0.76], [x + r * 0.72, y + r * 0.98], [x + r * 1.02, y + r * 2]], 1, 5).llenar();
  if (que === 0) { p.circulo(x - r * 0.42, y - r * 0.36, r * 0.36, 0.05, 6).llenar(); p.circulo(x + r * 0.1, y - r * 0.52, r * 0.4, 0.05, 7).llenar(); p.circulo(x + r * 0.46, y - r * 0.2, r * 0.32, 0.05, 8).llenar(); }
  if (que === 2) { p.tinta(col.acento).poligono([[x - r * 0.62, y - r * 0.42], [x - r * 0.72, y - r * 1.12], [x - r * 0.32, y - r * 0.76], [x, y - r * 1.26], [x + r * 0.32, y - r * 0.76], [x + r * 0.72, y - r * 1.12], [x + r * 0.62, y - r * 0.42]], 1, 9).llenar(); }
  if (que === 3) { p.tinta(col.acento).poligono([[x - r * 0.66, y - r * 0.24], [x + r * 0.66, y - r * 0.24], [x + r * 0.5, y + r * 0.16], [x, y + r * 0.02], [x - r * 0.5, y + r * 0.16]], 0.8, 2).llenar(); }
  if (que === 4) { p.poligono([[x - r * 1.15, y - r * 0.4], [x + r * 1.15, y - r * 0.4], [x + r * 0.62, y - r * 0.58], [x + r * 0.46, y - r * 1.1], [x - r * 0.46, y - r * 1.1], [x - r * 0.62, y - r * 0.58]], 1, 3).llenar(); p.tinta(col.acento).caja(x, y - r * 0.62, r * 1.08, r * 0.16).llenar(); }
}

/* ---------- Robot pintor: trazos ---------- */
const RETRATOS: number[][][] = [
  /* una sola línea, sin levantar el pincel */
  [[-62, 96], [-26, 84], [-24, 58], [-46, 34], [-58, -8], [-74, -40], [-58, -84], [-14, -104], [36, -98], [62, -66], [56, -30], [30, -52], [-10, -58], [-40, -36], [-34, -16], [-14, -20], [-8, -12], [-26, -8], [-30, -14], [-6, -26], [6, 2], [-2, 16], [10, 20], [24, -4], [36, -18], [50, -12], [40, -4], [30, -10], [44, -20], [52, 0], [44, 34], [20, 58], [-4, 60], [-16, 42], [4, 38], [22, 34], [8, 46], [14, 60], [20, 82], [64, 96]],
  [[-70, 98], [-44, 78], [-60, 40], [-66, -14], [-48, -70], [0, -96], [48, -72], [68, -14], [62, 44], [46, 78], [30, 56], [44, 16], [38, -34], [8, -52], [-26, -40], [-42, -8], [-36, 26], [-12, 54], [14, 54], [32, 34], [16, 30], [0, 36], [-12, 30], [4, 26], [2, 8], [-8, 2], [0, -14], [-18, -14], [-28, -8], [-14, -4], [2, -18], [18, -16], [30, -8], [18, -4], [12, -14], [26, 24], [18, 62], [30, 82], [74, 98]],
];
const robot = (taller: Taller): Obra => {
  const { p, color, azar } = taller;
  let retrato = Math.floor(azar() * RETRATOS.length), avance = 0; const mios: { x: number; y: number; v: number }[] = [];
  const base = [150, 176];
  return {
    pintar(t, dt, d) {
      /* en un marco angosto el dibujo se achica para que quepa el codo del brazo */
      const talla = Math.min(1, taller.mx / 232); p.c.save(); p.c.scale(talla, talla);
      const pts = RETRATOS[retrato].map(([x, y]) => [x * 1.28 - 42, y * 1.28 - 22]);
      const manual = d.dentro && d.fuerza > 0.3;
      if (!manual) avance += dt * 0.15;
      if (avance > 1.45) { avance = 0; retrato = (retrato + 1) % RETRATOS.length; }
      const u = dt ? sale(entre(avance) * 0.5) / sale(0.5) : 1;
      const se = 1 - suave((avance - 1.25) / 0.2);
      /* el lienzo */
      p.tinta(color.papel).caja(-42, -18, 238, 292, -0.02, 1.4, 1).llenar();
      p.tinta(color.tinta).caja(-42, 134, 262, 10, -0.02, 1, 2).llenar(); p.poligono([[-128, 138], [-116, 138], [-140, 200], [-152, 200]], 1, 3).llenar(); p.poligono([[32, 136], [44, 136], [66, 200], [54, 200]], 1, 4).llenar();
      p.tinta(color.detalle, se).linea(pts, 6.5, u).trazar();
      mios.forEach((m) => { m.v -= dt * 0.22; }); while (mios.length && mios[0].v <= 0) mios.shift();
      for (let i = 1; i < mios.length; i++) { const a = mios[i - 1], b = mios[i]; if (Math.hypot(a.x - b.x, a.y - b.y) > 60) continue; p.tinta(color.detalle, entre(b.v * 2)); p.c.lineWidth = 6.5; p.c.lineCap = "round"; p.c.beginPath(); p.c.moveTo(a.x, a.y); p.c.lineTo(b.x, b.y); p.c.stroke(); }
      const punta = sobre(pts, avance > 1 ? mezcla(1, 0.6, suave((avance - 1) * 4)) : u);
      let x = avance > 1 ? mezcla(punta[0], 74, suave((avance - 1) * 5)) : punta[0], y = avance > 1 ? mezcla(punta[1], -80 + Math.sin(t * 3) * 6, suave((avance - 1) * 5)) : punta[1];
      if (d.fuerza > 0.02) { x = mezcla(x, entre(d.x / talla, -165, 110), suave(d.fuerza)); y = mezcla(y, entre(d.y / talla, -175, 140), suave(d.fuerza)); if (manual) mios.push({ x, y, v: 1 }); if (mios.length > 260) mios.shift(); }
      /* el brazo: dos huesos que siempre alcanzan la punta */
      const [bx, by] = base, hx = x + 20, hy = y - 26, L = 142, M = 138, dist = entre(Math.hypot(hx - bx, hy - by), 20, L + M - 2), a = Math.atan2(hy - by, hx - bx), g = Math.acos(entre((L * L + dist * dist - M * M) / (2 * L * dist), -1, 1)), cx = bx + Math.cos(a + g) * L, cy = by + Math.sin(a + g) * L;
      p.tinta(color.tinta).c.globalAlpha = 1;
      p.caja(bx, 190, 74, 24, 0, 1, 5).llenar(); p.hueso(bx, by, cx, cy, 20, 14, 1).llenar().separar(4); p.hueso(cx, cy, hx, hy, 14, 9, 2).llenar().separar(4);
      p.hueso(hx + 2, hy - 2, x + 5, y - 7, 6, 4, 3).llenar();
      p.circulo(bx, by, 25, 0.03, 6).llenar().separar(4); p.circulo(cx, cy, 18, 0.03, 7).llenar().separar(4); p.tinta(color.detalle).circulo(cx, cy, 6.5).llenar(); p.circulo(bx, by, 9).llenar(); p.circulo(x, y, 5.5).llenar();
      p.c.restore();
    },
  };
};

/* ---------- Photobooth IA móvil: una pantalla que camina hacia la gente ---------- */
const andante = ({ p, color, azar, mx }: Taller): Obra => {
  let x = -30, que = 1 + Math.floor(azar() * 4), cambio = 0, flash = 0, meta = 60, paso = 0;
  const cambiar = () => { que = 1 + (que % 4); flash = 1; cambio = 0; };
  return {
    tocar: cambiar,
    pintar(t, dt, d) {
      cambio += dt; if (cambio > 2.6) cambiar(); flash = Math.max(0, flash - dt * 2.6);
      if (d.fuerza > 0.2) meta = d.x; else if (Math.abs(meta - x) < 4) meta = (azar() - 0.5) * Math.min(260, (mx - 90) * 2);
      const lim = Math.max(20, mx - 92); meta = entre(meta, -lim, lim);
      const v = entre((meta - x) * 1.6, -95, 95); x += v * dt; paso += Math.abs(v) * dt * 0.062; const anda = entre(Math.abs(v) / 40), lado = v < 0 ? -1 : 1;
      const y = -26 - Math.abs(Math.sin(paso)) * 9 * anda, g = Math.sin(paso) * 0.045 * anda + entre(v / 1400, -0.07, 0.07);
      p.tinta(color.tinta, 0.16).c.globalAlpha = 0.16; p.c.beginPath(); p.c.ellipse(x, 190, 96, 9, 0, 0, TAU); p.c.fill();
      for (const s of [0, Math.PI]) { const f = Math.sin(paso + s) * anda, h = Math.max(0, Math.cos(paso + s)) * anda, ox = x + (s ? 26 : -26), kx = ox + f * 17 + lado * h * 10, ky = 140 - h * 9, px = ox + f * 32, py = 184 - h * 20; p.tinta(color.tinta).hueso(ox, 96, kx, ky, 11, 9, s ? 1 : 2).llenar(); p.hueso(kx, ky, px, py, 9, 7, 3).llenar(); p.caja(px + lado * 8, py + 4, 30, 11, 0, 0.8, 4).llenar(); }
      const { c } = p; c.save(); c.translate(x, y); c.rotate(g);
      p.tinta(color.tinta).caja(0, -22, 186, 262, 0, 1.8, 5).llenar(); p.tinta(color.detalle).caja(0, -22, 162, 236, 0, 1.2, 6).llenar();
      p.caja(0, -22, 162, 236, 0, 1.2, 6); c.save(); c.clip();
      const entra = rebote(entre(cambio * 2.2)); busto(p, Math.sin(t * 1.4) * 3, mezcla(46, -34, entra), 58, que, { figura: color.tinta, acento: color.papel, fondo: color.papel });
      if (flash > 0) p.tinta("#fff", flash).caja(0, -22, 170, 244).llenar(); c.restore(); c.restore();
      if (flash > 0) for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.06 + (i / 8) * 0.88), r = 168 + (1 - flash) * 26; p.tinta(color.detalle, flash).hueso(x + Math.cos(a) * r, y - 22 + Math.sin(a) * r * 0.96, x + Math.cos(a) * (r + 16), y - 22 + Math.sin(a) * (r + 16) * 0.96, 3.4, 1.4).llenar(); }
      c.globalAlpha = 1;
    },
  };
};

/* ---------- Photo Wall: cuadros que se voltean hasta encontrarse ---------- */
const muro = ({ p, color, azar }: Taller): Obra => {
  const N = 5, L = 72, e = new Estallido(azar); let yo = [1 + Math.floor(azar() * 3), 1 + Math.floor(azar() * 3)], fiesta = 0;
  const f = Array.from({ length: N * N }, (_, i) => ({ g: 1, m: 1, q: Math.floor(azar() * 5), i, ultimo: 0 }));
  const pos = (i: number) => [((i % N) - (N - 1) / 2) * (L + 5), (Math.floor(i / N) - (N - 1) / 2) * (L + 5)];
  const cual = (x: number, y: number) => { const c = Math.round(x / (L + 5) + (N - 1) / 2), r = Math.round(y / (L + 5) + (N - 1) / 2); return c < 0 || r < 0 || c >= N || r >= N ? -1 : r * N + c; };
  return {
    tocar(x, y) { const i = cual(x, y); if (i < 0) return; if (i === yo[1] * N + yo[0]) { const [a, b] = pos(i); e.lanzar(a, b, 40, 300); fiesta = 1.1; } else f[i].m++; },
    pintar(t, dt, d) {
      if (fiesta > 0) { fiesta -= dt; if (fiesta <= 0) { const n = Math.floor(azar() * N * N); yo = [n % N, Math.floor(n / N)]; f.forEach((q) => { q.m++; q.q = Math.floor(azar() * 5); }); } }
      const bajo = d.dentro ? cual(d.x, d.y) : -1; if (bajo >= 0 && t - f[bajo].ultimo > 0.7) { f[bajo].m++; f[bajo].ultimo = t; }
      const ola = (t * 0.42) % 3.4;
      for (const q of f) {
        const [x, y] = pos(q.i), dd = (q.i % N) / N + Math.floor(q.i / N) / N; if (!d.dentro && Math.abs(ola - dd) < 0.02 && t - q.ultimo > 1) { q.m++; q.ultimo = t; }
        q.g += (q.m - q.g) * Math.min(1, dt * 5.5); const an = Math.abs(Math.cos(q.g * Math.PI)), espalda = Math.round(q.g) % 2 === 0, mio = q.i === yo[1] * N + yo[0], alza = (1 - an) * 6 + (mio ? Math.sin(t * 3) * 2.5 + 2 : 0);
        const { c } = p; c.save(); c.translate(x, y - alza); c.scale(Math.max(0.03, an) * (mio && fiesta > 0 ? 1.25 : 1), mio && fiesta > 0 ? 1.25 : 1);
        const fondo = mio ? color.detalle : espalda ? color.papel : color.tinta; p.tinta(fondo).caja(0, 0, L, L, 0, 1.2, q.i).llenar();
        p.caja(0, 0, L, L, 0, 1.2, q.i); c.clip(); busto(p, 0, -3, 20, q.q, mio ? { figura: color.tinta, acento: color.papel, fondo: color.papel } : espalda ? { figura: color.tinta, acento: color.tinta, fondo: color.papel } : { figura: color.papel, acento: color.papel, fondo: color.tinta });
        c.restore();
      }
      e.pintar(p, dt, color);
    },
  };
};

/* ---------- Cara en oblea: la duda dura poco ---------- */
const oblea = ({ p, color, azar }: Taller): Obra => {
  type M = { x: number; y: number; r: number; v: number }; let mordidas: M[] = [], espera = 2.2, vuelve = 0; const e = new Estallido(azar), R = 158;
  const morder = (x: number, y: number) => { if (vuelve > 0) return; const a = Math.atan2(y, x), d = Math.min(R * 0.97, Math.max(R * 0.62, Math.hypot(x, y))); mordidas.push({ x: Math.cos(a) * d, y: Math.sin(a) * d, r: 42 + azar() * 12, v: 0 }); e.lanzar(Math.cos(a) * d, Math.sin(a) * d, 16, 150, 2.4, a); espera = 1.9; if (mordidas.length > 6) vuelve = 1.5; };
  return {
    tocar: morder,
    pintar(t, dt, d) {
      espera -= dt; if (espera < 0) { const a = -0.9 + mordidas.length * 0.83 + azar() * 0.2; morder(Math.cos(a) * R, Math.sin(a) * R); }
      if (vuelve > 0) { vuelve -= dt; if (vuelve <= 0) mordidas = []; }
      const { c } = p, nace = vuelve > 0 ? 1 - suave((1.2 - vuelve) * 2) : 1, g = Math.sin(t * 0.8) * 0.05 + d.fuerza * entre(d.x / 1400, -0.1, 0.1);
      c.save(); c.rotate(g); c.scale(nace, nace);
      p.tinta(color.detalle).circulo(0, 0, R, 0.016, 2).llenar();
      p.tinta(color.papel, 0.9).circulo(0, 0, R - 13, 0.012, 3).llenar();
      c.save(); p.circulo(0, 0, R - 13, 0.012, 3); c.clip(); p.tinta(color.detalle, 0.34); c.lineWidth = 3; for (let i = -8; i <= 8; i++) { c.beginPath(); c.moveTo(i * 21 - 170, -170); c.lineTo(i * 21 + 170, 170); c.moveTo(i * 21 + 170, -170); c.lineTo(i * 21 - 170, 170); c.stroke(); } c.restore();
      /* la foto impresa: alguien que se ríe */
      p.tinta(color.tinta).circulo(0, 12, 76, 0.02, 5).llenar(); p.circulo(-50, -40, 40, 0.04, 6).llenar(); p.circulo(2, -62, 46, 0.04, 7).llenar(); p.circulo(50, -36, 40, 0.04, 8).llenar(); p.poligono([[-100, 150], [-72, 96], [-24, 82], [24, 82], [72, 96], [100, 150]], 1, 3); c.save(); p.circulo(0, 0, R - 13, 0.012, 3); c.clip(); p.tinta(color.tinta).poligono([[-112, 160], [-76, 98], [-24, 82], [24, 82], [76, 98], [112, 160]], 1, 3).llenar(); c.restore();
      const cerca = d.fuerza * suave(1 - (Math.hypot(d.x, d.y) - 90) / 130), abre = 1 + cerca * 0.9;
      p.tinta(color.papel).c.lineWidth = 6; c.lineCap = "round";
      for (const s of [-1, 1]) { c.beginPath(); if (cerca > 0.4) { p.circulo(s * 27, 4, 8.5 * cerca + 2).llenar(); } else { c.arc(s * 27, 10, 12, Math.PI * 1.12, Math.PI * 1.88); c.stroke(); } }
      c.beginPath(); c.moveTo(-27, 36); c.quadraticCurveTo(0, 36 + 30 * abre, 27, 36); c.quadraticCurveTo(0, 42, -27, 36); c.fill();
      /* los mordiscos quitan de verdad */
      c.globalCompositeOperation = "destination-out"; c.globalAlpha = 1;
      for (const m of mordidas) { m.v = Math.min(1, m.v + dt * 9); const a = Math.atan2(m.y, m.x); for (const [k, q] of [[0, 1], [-0.62, 0.72], [0.62, 0.72]]) p.circulo(m.x + Math.cos(a + 1.57) * k * m.r, m.y + Math.sin(a + 1.57) * k * m.r, m.r * q * m.v, 0.05, 1).llenar(); if (m.x || m.y) p.circulo(m.x * 1.22, m.y * 1.22, m.r * 1.1 * m.v, 0.03).llenar(); }
      c.globalCompositeOperation = "source-over"; c.restore();
      e.pintar(p, dt, color, 300);
    },
  };
};

/* ---------- Mininovelas: primeros planos con mucho drama ---------- */
const novela = ({ p, color, azar }: Taller): Obra => {
  let plano = Math.floor(azar() * 3), desde = 0, golpe = 1; const e = new Estallido(azar);
  const cortar = () => { plano = (plano + 1) % 3; desde = 0; golpe = 1; };
  const ojo = (x: number, y: number, s: number, abre: number, mira: number) => {
    const { c } = p; p.tinta(color.papel); c.beginPath(); c.moveTo(x - 52, y + 4); c.quadraticCurveTo(x, y - 44 * abre, x + 52, y + 4); c.quadraticCurveTo(x, y + 36 * abre, x - 52, y + 4); c.fill(); c.save(); c.clip(); p.tinta(color.tinta).circulo(x + mira, y, 23).llenar(); p.tinta(color.papel).circulo(x + mira - 8, y - 9, 6).llenar(); c.restore();
    p.tinta(color.papel).hueso(x - 44 * s, y - 62 - 18 * abre, x + 44 * s, y - 50 - 34 * abre * 0.6, 5, 9, 2).llenar();
  };
  return {
    tocar: cortar,
    pintar(t, dt, d) {
      desde += dt; golpe = Math.max(0, golpe - dt * 2.2); if (desde > 3.6) cortar();
      const { c } = p, z = 1 + desde * 0.045 + golpe * 0.18, sac = golpe > 0.55 ? Math.sin(t * 70) * 5 * golpe : 0;
      /* fotogramas que pasan por detrás */
      for (const [x, g, s] of [[-34, -0.07, 1], [30, 0.06, 2]]) p.tinta(color.detalle, 0.55).caja(x, 0, 340, 236, g + Math.sin(t * 0.7 + s) * 0.012, 1.6, s).llenar();
      p.tinta(color.tinta).caja(0, 0, 372, 250, 0, 1.6, 4).llenar(); p.caja(0, 0, 350, 178, 0, 1, 5); c.save(); c.clip(); c.translate(sac, 0); c.scale(z, z);
      if (plano === 0) {
        const abre = 0.55 + 0.6 * suave(desde * 2.4) + (d.fuerza * 0.2), mira = d.fuerza > 0.1 ? entre(d.x / 9, -20, 20) : Math.sin(desde * 1.7) * 12;
        ojo(-74, 14, 1, abre, mira); ojo(74, 14, -1, abre, mira);
        const l = Math.max(0, desde - 1.1), yl = 40 + l * l * 34; if (l > 0) { p.tinta(color.detalle); c.beginPath(); c.moveTo(94, yl - 22); c.quadraticCurveTo(112, yl + 4, 94, yl + 12); c.quadraticCurveTo(76, yl + 4, 94, yl - 22); c.fill(); }
      } else if (plano === 1) {
        const cerca = mezcla(96, 60, suave(desde / 2.6)) - d.fuerza * 6; p.tinta(color.detalle).circulo(0, 6, 88, 0.02, 8).llenar();
        for (const s of [-1, 1]) { c.save(); c.translate(s * cerca, 12); c.scale(-s, 1); p.tinta(color.papel).poligono([[-44, 96], [-50, 34], [-62, -10], [-54, -56], [-16, -76], [18, -62], [26, -34], [24, -18], [40, 4], [27, 9], [31, 20], [25, 27], [27, 38], [12, 46], [-6, 44], [-2, 96]], 1, s + 3).llenar(); p.tinta(color.tinta).poligono(s < 0 ? [[-64, 30], [-74, -30], [-50, -78], [-6, -88], [24, -60], [-6, -50], [-24, -18], [-26, 6], [-34, 40]] : [[-60, -4], [-62, -52], [-30, -84], [12, -80], [28, -52], [-12, -54], [-24, -30], [-36, 2]], 1.2, s + 6).llenar(); c.lineWidth = 4.5; c.lineCap = "round"; c.beginPath(); c.arc(12, -14, 8, 0.3, 2.7); c.stroke(); c.restore(); }
      } else {
        p.tinta(color.papel).circulo(0, 118, 92, 0.03, 3).llenar(); const y = 6 - suave(desde * 1.2) * 14; p.hueso(-6, 74, 8, y + 26, 5, 4).llenar();
        p.tinta(color.detalle).circulo(8, y, 31, 0.06, 2).llenar(); p.tinta(color.tinta).linea([[8, y], [16, y - 8], [2, y - 14], [-8, y + 2], [10, y + 14], [28, y - 2], [12, y - 24]], 3.6).trazar();
        for (let i = 0; i < 7; i++) { const u = (desde * 0.3 + i * 0.17) % 1; p.tinta(color.detalle, 1 - u).triangulo(-120 + i * 42 + Math.sin(u * 6 + i) * 12, -90 + u * 190, 7, u * 6 + i).llenar(); }
      }
      c.restore(); if (golpe > 0.8) p.tinta("#fff", (golpe - 0.8) * 4).caja(0, 0, 350, 178).llenar();
      c.globalAlpha = 1; p.tinta(color.papel, 0.9); for (let i = 0; i < 9; i++) for (const y of [-107, 107]) { const x = -160 + i * 40 - ((t * 22) % 40) + 20; if (Math.abs(x) < 170) p.caja(x, y, 17, 10, 0, 0.7, i).llenar(); }
      if (golpe > 0) for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + 0.26, r = 1 + (1 - golpe) * 0.12, x = Math.cos(a) * 196 * r, y = Math.sin(a) * 150 * r; p.tinta(color.detalle, golpe).hueso(x, y, x * 1.1, y * 1.12, 4, 1.5).llenar(); }
      e.pintar(p, dt, color);
    },
  };
};

/* ---------- Minitejo: triángulos que estallan ---------- */
const tejo = ({ p, color, azar }: Taller): Obra => {
  const e = new Estallido(azar); let v = -1, de = [0, 0], a = [0, 0], luz = 0, espera = 0.8, puntos = 0, clavado: number[] | null = null;
  const mechas = [[-34, -58], [36, -50], [-4, -92], [30, -14], [-38, -16]];
  const tirar = (x: number, y: number) => { if (v >= 0 && v < 1) return; v = 0; de = [(azar() - 0.5) * 90, 236]; a = [entre(x, -108, 108), entre(y, -128, 70)]; espera = 2.7; clavado = null; };
  return {
    tocar: tirar,
    pintar(t, dt, d) {
      espera -= dt; if (espera < 0) { const m = mechas[Math.floor(azar() * 5)]; tirar(m[0] + (azar() - 0.5) * 26, m[1] + (azar() - 0.5) * 26); }
      luz = Math.max(0, luz - dt * 1.5); const { c } = p, sac = luz > 0.6 ? Math.sin(t * 80) * 5 * luz : 0; c.save(); c.translate(sac, 0);
      if (luz > 0) for (let i = 0; i < 18; i++) { const g = (i / 18) * TAU + 0.1, r = 150 + (1 - luz) * 60; p.tinta(color.detalle, luz).hueso(a[0] * 0.3 + Math.cos(g) * r, -30 + Math.sin(g) * r, a[0] * 0.3 + Math.cos(g) * (r + 34 * luz + 8), -30 + Math.sin(g) * (r + 34 * luz + 8), 6, 2).llenar(); }
      p.tinta(color.tinta).poligono([[-128, -160], [128, -160], [162, 112], [-162, 112]], 1.6, 1).llenar(); p.poligono([[-162, 120], [162, 120], [156, 154], [-156, 154]], 1.4, 2).llenar();
      p.tinta(luz > 0 ? color.detalle : color.papel, luz > 0 ? 0.25 + luz * 0.6 : 0.13).poligono([[-108, -142], [108, -142], [136, 92], [-136, 92]], 1.4, 3).llenar(); c.globalAlpha = 1;
      c.lineWidth = 11; p.tinta(color.papel); c.lineWidth = 11; c.beginPath(); c.ellipse(0, -42, 50, 38, 0, 0, TAU); c.stroke();
      mechas.forEach(([x, y], i) => p.tinta(color.detalle).triangulo(x, y, 17 + Math.sin(t * 4 + i) * 1.4, i * 1.3 + 0.2).llenar());
      if (clavado) { p.tinta(color.papel).circulo(clavado[0], clavado[1], 17, 0.03, 4).llenar(); p.tinta(color.tinta).circulo(clavado[0], clavado[1], 7).llenar(); }
      p.tinta(color.papel); for (let i = 0; i < 6; i++) { p.tinta(i < puntos ? color.detalle : color.papel, i < puntos ? 1 : 0.35).caja(-70 + i * 28, 137, 16, 12, 0, 0.7, i).llenar(); } c.globalAlpha = 1;
      if (d.fuerza > 0.1 && v < 0) { p.tinta(color.papel, d.fuerza); c.lineWidth = 3; c.setLineDash([7, 8]); c.beginPath(); c.arc(entre(d.x, -108, 108), entre(d.y, -128, 70), 26, 0, TAU); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; }
      if (v >= 0) {
        v += dt * 1.75; const u = entre(v), x = mezcla(de[0], a[0], u), y = mezcla(de[1], a[1], u) - Math.sin(u * Math.PI) * 128, r = mezcla(33, 17, u);
        if (v < 1) { p.tinta(color.papel); c.save(); c.translate(x, y); c.rotate(v * 9); p.circulo(0, 0, r, 0.04, 4).llenar(); p.tinta(color.tinta).caja(0, 0, r * 0.9, r * 0.28).llenar(); c.restore(); }
        else { v = -1; clavado = a; const da = mechas.some(([mx, my]) => Math.hypot(mx - a[0], my - a[1]) < 34); if (da) { luz = 1; puntos = (puntos % 6) + 1; e.lanzar(a[0], a[1], 60, 420); } else e.lanzar(a[0], a[1], 9, 110, 2); }
      }
      c.restore(); e.pintar(p, dt, color, 380);
    },
  };
};

/* ---------- El toque: círculos que laten ---------- */
const toque = ({ p, color, azar }: Taller): Obra => {
  const N = 7, e = new Estallido(azar), X = (i: number) => (i - (N - 1) / 2) * 56, Y = 96; let i = 0, salto = 0, dir = 1; const unido = Array.from({ length: N }, () => 0);
  return {
    pintar(t, dt, d) {
      const cerca = d.dentro ? Math.round(entre(d.x / 56 + (N - 1) / 2, 0, N - 1)) : -1, largo = cerca < 0 ? 1.4 + Math.sin(t * 0.8) * 1.2 : d.oprime ? 9 : 2.4, centro = cerca < 0 ? i : cerca;
      unido.forEach((_, k) => { unido[k] += ((Math.abs(k - centro) < largo ? 1 : 0) - unido[k]) * Math.min(1, dt * (5 - Math.min(3, Math.abs(k - centro) * 0.5))); });
      salto += dt * 1.55; if (salto >= 1) { salto = 0; const fue = i; i += dir; if (cerca >= 0 && i !== cerca) dir = Math.sign(cerca - i) || dir; if (i >= N - 1 || i <= 0) { dir = i <= 0 ? 1 : -1; i = entre(i, 0, N - 1); if (fue !== i && unido.every((u) => u > 0.6)) e.lanzar(X(i), Y - 60, 34, 320); } }
      const { c } = p; p.tinta(color.detalle);
      for (let k = 0; k < N - 1; k++) { const u = Math.min(unido[k], unido[k + 1]); if (u > 0.05) p.tinta(color.detalle, u).hueso(X(k), Y, X(k + 1), Y, 11 * u, 11 * u, k).llenar(); }
      for (let k = 0; k < N; k++) {
        const late = Math.pow(Math.max(0, Math.sin(t * 3.2 - k * 0.55)), 6), r = 21 + late * 5 + unido[k] * 6;
        for (let q = 0; q < 2; q++) { const u = ((t * 0.5 - k * 0.09 + q * 0.5) % 1 + 1) % 1; p.tinta(color.detalle, (1 - u) * 0.45 * (0.25 + unido[k])); c.lineWidth = 3.5; c.beginPath(); c.arc(X(k), Y, r + u * 46, 0, TAU); c.stroke(); }
        p.tinta(color.tinta, 1).circulo(X(k), Y, r, 0.035, k).llenar(); if (unido[k] > 0.05) p.tinta(color.detalle, unido[k]).circulo(X(k), Y, r * 0.42).llenar();
      }
      /* el personaje avanza de mano en mano */
      const de = X(i), a = X(entre(i + dir, 0, N - 1)), alto = 58 + unido.reduce((s, u) => s + u, 0) * 12, x = mezcla(de, a, suave(salto)), y = Y - 30 - Math.sin(salto * Math.PI) * alto, gira = salto * TAU * dir * (alto > 120 ? 1 : 0), aplasta = 1 - Math.pow(Math.abs(salto - 0.5) * 2, 8) * 0.24;
      c.globalAlpha = 1; c.save(); c.translate(x, y); c.scale(1.5, 1.5); c.translate(0, -38); c.rotate(gira); c.translate(0, 38); c.scale(2 - aplasta, aplasta); c.scale(dir, 1);
      const pt = Math.sin(salto * Math.PI); p.tinta(color.tinta).hueso(-6, -14, -20 * pt - 8, 2 - 8 * pt, 6, 5).llenar(); p.hueso(6, -14, 20 * pt + 8, 2 - 14 * pt, 6, 5).llenar(); p.hueso(0, -34, -24, -34 - 24 * pt, 5, 4).llenar(); p.hueso(0, -34, 26, -38 - 26 * pt, 5, 4).llenar(); p.poligono([[-15, -8], [15, -8], [9, -44], [-9, -44]], 1, 2).llenar(); p.circulo(0, -60, 17, 0.03, 3).llenar().separar(3); p.tinta(color.detalle).poligono([[-8, -47], [9, -47], [8, -40], [-8, -40]], 0.6).llenar(); p.poligono([[-6, -46], [-34 - 10 * pt, -50 - Math.sin(t * 9) * 5], [-36 - 10 * pt, -40 - Math.sin(t * 9 + 1) * 5], [-6, -40]], 0.6).llenar(); c.restore();
      e.pintar(p, dt, color);
    },
  };
};

/* ---------- Arena: dos bandos y una cuerda ---------- */
const arena = ({ p, color, azar }: Taller): Obra => {
  const e = new Estallido(azar); let x = 0, v = 0, gana = 0, toque = 0;
  return {
    tocar(px) { v += px < 0 ? -190 : 190; toque = 1; },
    pintar(t, dt, d) {
      toque = Math.max(0, toque - dt * 3); if (d.fuerza > 0.3) v += Math.sign(d.x) * 60 * dt; v += (Math.sin(t * 1.1) * 90 + Math.sin(t * 2.7) * 70 - x * 0.7) * dt; v *= 1 - dt * 1.6; x += v * dt;
      if (Math.abs(x) > 108 && gana <= 0) { gana = 1.4; e.lanzar(Math.sign(x) * 110, -60, 60, 420); v = 0; } if (gana > 0) { gana -= dt; x *= 1 - dt * 2.4; }
      const { c } = p, lado = Math.sign(x);
      /* la pantalla: el color de cada bando avanza */
      p.tinta(color.tinta).caja(0, -84, 372, 150, 0, 1.6, 1).llenar(); p.caja(0, -84, 348, 126, 0, 1, 2); c.save(); c.clip(); p.tinta(color.detalle).poligono([[x + 16, -160], [220, -160], [220, 0], [x - 16, 0]], 0).llenar(); p.tinta(color.papel, 0.95);
      const r: number[][] = []; for (let i = 0; i <= 8; i++) r.push([x + 16 - i * 4 + (i % 2 ? 9 : -9) * (1 + Math.sin(t * 30 + i) * 0.35), -152 + i * 17]); c.lineWidth = 6; c.lineJoin = "miter"; c.beginPath(); r.forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b))); c.stroke();
      if (gana > 0) p.tinta("#fff", gana * 0.4).caja(0, -84, 360, 140).llenar(); c.restore(); c.globalAlpha = 1;
      /* los celulares, que también tiran */
      p.tinta(color.papel === "#fff" ? color.tinta : color.tinta).linea([[-190, 96], [-90, 100 + Math.sin(t * 8) * 2], [x, 96], [90, 100 - Math.sin(t * 8) * 2], [190, 96]], 7).trazar();
      p.tinta(color.detalle).triangulo(x, 98, 20, Math.PI + entre(v / 300, -0.5, 0.5)).llenar();
      for (let i = 0; i < 6; i++) { const s = i < 3 ? -1 : 1, k = i % 3, px = s * (66 + k * 50) + x * 0.24, tira = Math.sin(t * 7 + i * 1.7) * 0.07 + s * (0.2 + (s === lado ? 0.12 : -0.05)), sube = Math.max(0, Math.sin(t * 7 + i * 1.7)) * 9 + (toque && s === Math.sign(d.x) ? toque * 14 : 0) + (gana > 0 && s === lado ? Math.abs(Math.sin(t * 11 + i)) * 34 : 0); c.save(); c.translate(px, 118 - sube); c.rotate(tira); p.tinta(s < 0 ? color.tinta : color.detalle).caja(0, 0, 36, 70, 0, 1, i).llenar().separar(4); p.tinta(s < 0 ? color.papel : color.tinta).caja(0, -3, 25, 48, 0, 0.7, i + 3).llenar(); p.tinta(s < 0 ? color.tinta : color.detalle).circulo(0, -3 + Math.sin(t * 9 + i) * 8, 6).llenar(); c.restore(); }
      e.pintar(p, dt, color);
    },
  };
};

/* ---------- Tótems: tocar la luz antes de que se mueva ---------- */
const totem = ({ p, color, azar }: Taller): Obra => {
  const e = new Estallido(azar), C = [-44, 0, 44], F = [-122, -78, -34, 10]; let luz = 5, dura = 0, puntos = 3, mano = [60, 60], golpe = 0; const eco = Array.from({ length: 12 }, () => 0);
  const lugar = (i: number) => [C[i % 3], F[Math.floor(i / 3)]];
  const otra = () => { let n = luz; while (n === luz) n = Math.floor(azar() * 12); luz = n; dura = 0; };
  const acierto = () => { const [x, y] = lugar(luz); e.lanzar(x, y, 14, 190); eco[luz] = 1; puntos = puntos >= 7 ? 1 : puntos + 1; if (puntos === 7) e.lanzar(0, -60, 46, 380); golpe = 1; otra(); };
  return {
    tocar(x, y) { const [a, b] = lugar(luz); if (Math.hypot(x - a, y - b) < 34) acierto(); },
    pintar(t, dt, d) {
      dura += dt; golpe = Math.max(0, golpe - dt * 4); const [lx, ly] = lugar(luz); if (dura > (d.dentro ? 2.6 : 1.15)) { if (d.dentro) otra(); else acierto(); }
      const { c } = p; for (const [x, s, k] of [[-136, 0.74, 1], [136, 0.74, 2]]) { c.save(); c.translate(x, 34); c.scale(s, s); p.tinta(color.tinta, 0.42).poligono([[-70, -170], [70, -170], [70, 168], [-70, 168]], 1.6, k).llenar(); for (let i = 0; i < 12; i++) { p.tinta(color.papel, 0.35 + 0.65 * Math.pow(Math.max(0, Math.sin(t * 2.4 + i * 2.1 + k * 3)), 8)).circulo(C[i % 3], F[Math.floor(i / 3)] - 6, 11).llenar(); } c.restore(); }
      c.globalAlpha = 1; p.tinta(color.tinta).poligono([[-86, -178], [86, -178], [86, 176], [-86, 176]], 1.7, 3).llenar().separar(8); p.tinta(color.tinta).caja(0, 184, 226, 20, 0, 1.4, 4).llenar();
      for (let i = 0; i < 12; i++) { const [x, y] = lugar(i), on = i === luz; eco[i] = Math.max(0, eco[i] - dt * 2); if (on) { const q = sale(dura * 6); p.tinta(color.detalle, 0.3).circulo(x, y, 17 + 9 * Math.abs(Math.sin(t * 6))).llenar(); p.tinta(color.detalle).circulo(x, y, 19 * q, 0.03, i).llenar(); } else p.tinta(color.papel, 0.24 + eco[i] * 0.7).circulo(x, y, 15 + eco[i] * 7, 0.04, i).llenar(); }
      for (let i = 0; i < 7; i++) p.tinta(i < puntos ? color.detalle : color.papel, i < puntos ? 1 : 0.24).caja(-60 + i * 20, 62 - (i < puntos ? i * 3.4 : 0), 13, 16 + (i < puntos ? i * 6.8 : 0), 0, 0.7, i).llenar();
      /* una mano que juega mientras nadie más lo hace */
      c.globalAlpha = 1; const mx = d.dentro ? d.x : mezcla(150, lx, suave(dura * 1.5)), my = d.dentro ? d.y : mezcla(150, ly, suave(dura * 1.5)); mano = [mezcla(mano[0], mx, Math.min(1, dt * 11 || 1)), mezcla(mano[1], my, Math.min(1, dt * 11 || 1))];
      c.save(); c.translate(mano[0], mano[1]); c.rotate(-0.42); c.scale(1 - golpe * 0.1, 1 - golpe * 0.1); p.tinta(color.papel); p.hueso(0, 8, 2, 50, 10, 12, 1).llenar(); p.poligono([[-14, 44], [40, 44], [42, 88], [28, 108], [2, 108], [-22, 74], [-30, 58], [-20, 52]], 1.4, 2).llenar(); p.tinta(color.tinta); p.hueso(0, 8, 2, 50, 10, 12, 1); c.lineWidth = 5; c.stroke(); p.poligono([[-14, 44], [40, 44], [42, 88], [28, 108], [2, 108], [-22, 74], [-30, 58], [-20, 52]], 1.4, 2); c.stroke(); p.tinta(color.papel).hueso(0, 9, 2, 52, 8, 10, 1).llenar(); p.poligono([[-12, 48], [37, 46], [39, 86], [26, 105], [4, 105], [-19, 73], [-26, 58], [-18, 55]], 1.2, 2).llenar(); p.tinta(color.tinta); c.lineWidth = 3; for (const x of [15, 27]) { c.beginPath(); c.moveTo(x, 47); c.lineTo(x + 1, 66); c.stroke(); } c.restore();
      e.pintar(p, dt, color);
    },
  };
};

/* ---------- Medusas: puntos de luz que guardan mensajes ---------- */
const medusas = ({ p, color, azar, mx }: Taller): Obra => {
  const M = [[0, -26, 1.12], [-118, 34, 0.72], [116, 6, 0.8]].map(([x, y, s]) => ({ x, y, s, f: azar() * 6, luz: 0, msj: 0, vx: 0, vy: 0 })); let turno = 1.2;
  const cie = Array.from({ length: 26 }, () => ({ x: (azar() - 0.5) * mx * 2, y: (azar() - 0.5) * 400, t: 0.8 + azar() * 2, f: azar() * 6 }));
  const encender = (m: (typeof M)[0]) => { if (m.luz < 0.4) { m.msj = 0.001; } m.luz = 1; };
  return {
    tocar(x, y) { let c = M[0]; for (const m of M) if (Math.hypot(m.x - x, m.y - y) < Math.hypot(c.x - x, c.y - y)) c = m; encender(c); },
    pintar(t, dt, d) {
      turno -= dt; if (turno < 0 && !d.dentro) { encender(M[Math.floor(azar() * 3)]); turno = 3.4; }
      for (const q of cie) p.tinta(color.tinta, 0.2 + 0.3 * Math.sin(t + q.f) ** 2).circulo(q.x, q.y + Math.sin(t * 0.4 + q.f) * 8, q.t).llenar();
      for (const m of [...M].sort((a, b) => a.s - b.s)) {
        const pulso = Math.sin(t * 1.5 + m.f), ox = m.x + Math.sin(t * 0.45 + m.f) * 15 + m.vx, oy = m.y + Math.cos(t * 0.6 + m.f) * 18 + m.vy, dd = Math.hypot(ox - d.x, oy - d.y);
        if (d.fuerza > 0.2 && dd < 74 * m.s) { encender(m); m.vx += (ox - d.x) * dt * 0.9; m.vy += (oy - d.y) * dt * 0.9; } m.vx *= 1 - dt * 0.9; m.vy *= 1 - dt * 0.9; m.luz = Math.max(0, m.luz - dt * 0.34); if (m.msj > 0) { m.msj += dt * 0.36; if (m.msj > 1) m.msj = 0; }
        const S = m.s, R = 62 * S, ab = 1 + pulso * 0.09, L = suave(m.luz), { c } = p;
        if (L > 0) { const g = c.createRadialGradient(ox, oy, 0, ox, oy, 150 * S); g.addColorStop(0, "rgba(250,146,9,.62)"); g.addColorStop(0.5, "rgba(250,146,9,.2)"); g.addColorStop(1, "rgba(250,146,9,0)"); c.globalAlpha = L; c.fillStyle = g; c.beginPath(); c.arc(ox, oy, 150 * S, 0, TAU); c.fill(); }
        p.tinta(color.tinta, 0.14 + L * 0.1); c.beginPath(); c.ellipse(ox, oy, R * ab, R * 0.96, 0, Math.PI, TAU); c.closePath(); c.fill();
        for (let f = 0; f < 6; f++) { const a = (f / 6) * 1.5, n = 4 + (6 - f) * 3, rr = R * Math.cos(a), yy = -R * 0.96 * Math.sin(a); for (let i = 0; i <= n; i++) { const u = (i / n) * 2 - 1, x = ox + u * rr * ab, y = oy + yy + (1 - u * u) * 7 * S * (f ? 0 : 1), on = Math.sin(t * 3 + i * 1.3 + f * 2) > 0.2; p.tinta(L > 0.05 && (on || L > 0.6) ? color.detalle : color.tinta).circulo(x, y, (f === 0 ? 4.2 : 3) * S * (1 + L * 0.35)).llenar(); } }
        for (let k = 0; k < 6; k++) { const bx = ox + ((k - 2.5) / 2.7) * R * ab; for (let i = 0; i < 13; i++) { const u = i / 12, x = bx * 1 + Math.sin(t * 1.7 - i * 0.46 + k * 0.8 + m.f) * (4 + 19 * u) * S - m.vx * u * 0.7, y = oy + 12 * S + i * (10.5 + (k % 2) * 2.4) * S * (1 - pulso * 0.05); const corre = Math.abs(((t * 1.3 + k * 0.13) % 1.3) - u) < 0.1 && L > 0.1; p.tinta(corre || L > 0.75 ? color.detalle : color.tinta, 1 - u * 0.72).circulo(x, y, (3.4 - u * 1.8) * S * (corre ? 1.7 : 1)).llenar(); } }
        if (m.msj > 0) { const u = m.msj, x = ox + 16, y = oy - 70 * S - sale(u) * 52, a = Math.min(1, u * 7) * (1 - suave((u - 0.72) / 0.28)); c.save(); c.translate(x, y); c.scale(sale(u * 6), sale(u * 6)); p.tinta(color.detalle, a).caja(0, 0, 96, 48, -0.04, 1.2, 3).llenar(); p.poligono([[-24, 20], [-4, 20], [-26, 40]], 0.6).llenar(); p.tinta("#133851", a); for (const [yy, w] of [[-10, 64], [1, 50], [12, 58]]) p.caja(-(64 - w) / 2, yy, w, 5, -0.04, 0.5).llenar(); c.restore(); }
      }
    },
  };
};

/* ---------- Bingo: balotas que rebotan ---------- */
const bingo = ({ p, color, azar, mx }: Taller): Obra => {
  const B = Array.from({ length: 7 }, (_, i) => ({ x: (i - 3) * 48, y: -260 - i * 70 - azar() * 60, vx: (azar() - 0.5) * 60, vy: 0, r: 30 + azar() * 20, n: 1 + ((i * 3) % 7) * 10 + Math.floor(azar() * 10), g: azar() - 0.5, d: i % 3 === 0 })); let salta = 5;
  return {
    tocar(x, y) { for (const b of B) { const dx = b.x - x, dy = b.y - y, q = Math.hypot(dx, dy) || 1; if (q < 170) { b.vy -= (1 - q / 170) * 620 + 120; b.vx += (dx / q) * 260; } } },
    pintar(t, dt, d) {
      const lim = Math.min(mx, 215), piso = 168;
      if (!dt) B.forEach((b, i) => { b.y = piso - b.r - (i % 3) * 78; b.x = (i - 3) * 50; });
      for (let paso = 0; paso < 2; paso++) {
        const h = dt / 2; for (const b of B) { b.vy += 900 * h; if (d.fuerza > 0.2) { const q = Math.hypot(b.x - d.x, b.y - d.y); if (q < 95) { b.vx += (b.x - d.x) * 9 * h * 4; b.vy += (b.y - d.y) * 9 * h * 4; } } b.x += b.vx * h; b.y += b.vy * h; b.g += (b.vx / b.r) * h; if (b.y > piso - b.r) { b.y = piso - b.r; b.vy *= -0.62; b.vx *= 0.985; } if (Math.abs(b.x) > lim - b.r) { b.x = Math.sign(b.x) * (lim - b.r); b.vx *= -0.8; } }
        for (let i = 0; i < 7; i++) for (let j = i + 1; j < 7; j++) { const a = B[i], b = B[j], dx = b.x - a.x, dy = b.y - a.y, q = Math.hypot(dx, dy) || 1, s = a.r + b.r - q; if (s > 0) { const nx = dx / q, ny = dy / q; a.x -= (nx * s) / 2; a.y -= (ny * s) / 2; b.x += (nx * s) / 2; b.y += (ny * s) / 2; const v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (v < 0) { a.vx += v * nx * 0.9; a.vy += v * ny * 0.9; b.vx -= v * nx * 0.9; b.vy -= v * ny * 0.9; } } }
      }
      salta -= dt; if (salta < 0) { salta = 4; if (!d.dentro) B.forEach((b) => { b.vy -= 300 + azar() * 380; b.vx += (azar() - 0.5) * 240; }); }
      const { c } = p; p.tinta(color.tinta).caja(0, piso + 9, lim * 1.9, 12, 0, 1.6, 2).llenar();
      B.forEach((b, i) => { c.save(); c.translate(b.x, b.y); c.rotate(b.g); p.tinta(b.d ? color.detalle : color.tinta).circulo(0, 0, b.r, 0.02, i).llenar(); p.tinta(b.d ? color.tinta : color.papel).circulo(0, 0, b.r * 0.6, 0.03, i + 2).llenar(); p.tinta(b.d ? color.papel : color.tinta); c.font = `700 ${b.r * 0.72}px "Instrument Sans", sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(b.n), 0, b.r * 0.05); c.restore(); });
    },
  };
};

/* ---------- Photobooth: la tira de fotos ---------- */
const tira = ({ p, color, azar }: Taller): Obra => {
  let flash = 0, sale_ = 0, poses = [0, 2, 3, 4]; const otra = () => { flash = 1; sale_ = 0; poses = poses.map(() => Math.floor(azar() * 5)); };
  return {
    tocar: otra,
    pintar(t, dt, d) {
      sale_ += dt * 0.5; if (sale_ > 2.4) otra(); flash = Math.max(0, flash - dt * 2.4); const { c } = p, u = rebote(entre(sale_)), g = Math.sin(t * 0.9) * 0.03 + entre(d.x / 2600, -0.07, 0.07) * d.fuerza;
      c.save(); c.translate(66, mezcla(-330, 6, u)); c.rotate(0.09 + g); p.tinta(color.papel).caja(0, 0, 118, 368, 0, 1.4, 1).llenar(); for (let i = 0; i < 4; i++) { const y = -132 + i * 86, on = i % 2 === 0; c.save(); p.tinta(on ? color.detalle : color.tinta).caja(0, y, 98, 76, 0, 1, i + 2).llenar(); p.caja(0, y, 98, 76, 0, 1, i + 2); c.clip(); busto(p, Math.sin(i * 9) * 8, y - 2 + Math.sin(t * 2 + i) * 2, 24, poses[i], on ? { figura: color.tinta, acento: color.papel, fondo: color.papel } : { figura: color.papel, acento: color.detalle, fondo: color.tinta }); c.restore(); } c.restore();
      c.save(); c.translate(-76, 20); p.tinta(color.tinta).caja(0, 10, 160, 118, -0.05, 1.6, 7).llenar(); p.caja(-34, -56, 52, 24, -0.05, 1, 8).llenar(); p.tinta(color.papel).circulo(2, 12, 45, 0.02, 9).llenar(); p.tinta(color.tinta).circulo(2, 12, 35, 0.02, 3).llenar(); p.tinta(color.detalle).circulo(2 + entre(d.x / 30, -8, 8) * d.fuerza, 12 + entre(d.y / 30, -8, 8) * d.fuerza, 16, 0.03, 4).llenar(); p.circulo(58, -30, 7).llenar(); for (let i = 0; i < 11; i++) { const a = -Math.PI * (0.05 + (i / 10) * 0.9), r = 104 + (1 - flash) * 24; p.tinta(color.detalle, flash).hueso(Math.cos(a) * r, 8 + Math.sin(a) * r, Math.cos(a) * (r + 24), 8 + Math.sin(a) * (r + 24), 5, 2).llenar(); } c.restore();
    },
  };
};

export const DISTINTIVOS = {
  "robot-pintor": robot, "photobooth-ia-movil": andante, "photo-wall-interactivo": muro, "cara-impresa-en-oblea": oblea, "mininovelas-con-ia": novela,
  "minitejo-con-mecha-digital": tejo, "cadena-humana": toque, "arena-de-interacciones": arena, "totems-touch": totem, "medusas-de-luz": medusas, bingo, photobooth: tira,
} satisfies Record<string, (t: Taller) => Obra>;
export type DistintivoId = keyof typeof DISTINTIVOS;
export type { Colores };
