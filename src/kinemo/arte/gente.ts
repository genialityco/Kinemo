/** Escenas con personas: la golosa, las pantallas que caminan y la ola. Figuras de plantilla con articulaciones. */
import { crearAzar, entre, Estallido, mezcla, suave, TAU, type Obra, type Pincel, type Taller } from "./util";

/** Ángulos en radianes. Cero es hacia abajo; positivo, hacia adelante. */
export type Pose = { tronco: number; cabeza: number; brazoA: [number, number]; brazoB: [number, number]; piernaA: [number, number]; piernaB: [number, number] };
export type Rasgos = { pelo: 0 | 1 | 2 | 3 | 4; falda?: boolean; taza?: boolean; corbata?: boolean; saco?: boolean; pantalla?: (p: Pincel, w: number, h: number) => void; s: number };
const de = (a: number) => (a * Math.PI) / 180;
export const DE_PIE: Pose = { tronco: 0, cabeza: 0, brazoA: [0.12, 0.2], brazoB: [-0.12, 0.12], piernaA: [0.06, 0], piernaB: [-0.08, 0] };
export const pose = (a: Pose, b: Pose, u: number): Pose => { const m = (x: [number, number], y: [number, number]): [number, number] => [mezcla(x[0], y[0], u), mezcla(x[1], y[1], u)]; return { tronco: mezcla(a.tronco, b.tronco, u), cabeza: mezcla(a.cabeza, b.cabeza, u), brazoA: m(a.brazoA, b.brazoA), brazoB: m(a.brazoB, b.brazoB), piernaA: m(a.piernaA, b.piernaA), piernaB: m(a.piernaB, b.piernaB) }; };

/** Dibuja a una persona de perfil. (x, y) es el punto del suelo bajo la cadera; `h`, su estatura. */
export function persona(t: Taller, x: number, y: number, h: number, q: Pose, r: Rasgos, lado = 1, tiempo = 0, apoyo = true) {
  const { p, color } = t, { c } = p, M = 0.245 * h, B = 0.17 * h, T = 0.29 * h;
  const fin = (ox: number, oy: number, a: number, l: number): [number, number] => [ox + Math.sin(a) * l, oy + Math.cos(a) * l];
  const pierna = (a: [number, number]) => { const k = fin(0, 0, a[0], M), f = fin(k[0], k[1], a[0] - a[1], M); return { k, f }; };
  const pa = pierna(q.piernaA), pb = pierna(q.piernaB), suelo = apoyo ? Math.max(pa.f[1], pb.f[1]) + 0.018 * h : 2 * M;
  c.save(); c.translate(x, y - suelo); c.scale(lado, 1); c.rotate(0);
  const [hx, hy] = [Math.sin(q.tronco) * T, -Math.cos(q.tronco) * T], tinta = color.tinta, g = 0.0105 * h;
  const dibPierna = (l: typeof pa, s: number) => { p.tinta(tinta).hueso(0, 0, l.k[0], l.k[1], 0.046 * h, 0.034 * h, s).llenar().separar(g); p.tinta(tinta).hueso(l.k[0], l.k[1], l.f[0], l.f[1], 0.034 * h, 0.022 * h, s + 1).llenar(); p.poligono([[l.f[0] - 0.026 * h, l.f[1] - 0.012 * h], [l.f[0] + 0.03 * h, l.f[1] - 0.014 * h], [l.f[0] + 0.084 * h, l.f[1] + 0.008 * h], [l.f[0] + 0.084 * h, l.f[1] + 0.02 * h], [l.f[0] - 0.03 * h, l.f[1] + 0.02 * h]], 0.6, s).llenar(); };
  const dibBrazo = (a: [number, number], s: number, taza?: boolean) => { const o: [number, number] = [hx * 0.94, hy * 0.94 + 0.012 * h], k = fin(o[0], o[1], a[0], B), m = fin(k[0], k[1], a[0] + a[1], B); p.tinta(tinta).hueso(o[0], o[1], k[0], k[1], 0.031 * h, 0.024 * h, s).separar(g); p.tinta(tinta).hueso(o[0], o[1], k[0], k[1], 0.031 * h, 0.024 * h, s).llenar(); p.hueso(k[0], k[1], m[0], m[1], 0.024 * h, 0.016 * h, s + 1).separar(g); p.tinta(tinta).hueso(k[0], k[1], m[0], m[1], 0.024 * h, 0.016 * h, s + 1).llenar(); p.circulo(m[0], m[1], 0.024 * h, 0.05, s).llenar(); if (taza) { p.tinta(color.detalle).poligono([[m[0] + 0.004 * h, m[1] - 0.05 * h], [m[0] + 0.056 * h, m[1] - 0.05 * h], [m[0] + 0.05 * h, m[1] + 0.02 * h], [m[0] + 0.01 * h, m[1] + 0.02 * h]], 0.4, s).llenar(); for (const k2 of [0, 1]) { c.strokeStyle = color.detalle; c.globalAlpha = 0.6; c.lineWidth = 0.007 * h; c.beginPath(); for (let i = 0; i < 6; i++) { const yy = m[1] - 0.065 * h - i * 0.012 * h, xx = m[0] + 0.02 * h + k2 * 0.02 * h + Math.sin(tiempo * 2 + i * 0.9 + k2 * 2) * 0.007 * h; if (i) c.lineTo(xx, yy); else c.moveTo(xx, yy); } c.stroke(); c.globalAlpha = 1; } } };
  dibBrazo(q.brazoB, r.s + 11);
  dibPierna(pb, r.s); dibPierna(pa, r.s + 3);
  if (r.pantalla) { c.save(); c.translate(hx * 0.6 - 0.15 * h, hy * 0.72); c.rotate(q.tronco + Math.sin(tiempo * 6) * 0.012); const an = 0.13 * h, al = 0.4 * h; p.tinta(tinta).caja(0.045 * h, -0.02 * h, 0.12 * h, 0.05 * h, 0.2, 0.5).llenar(); p.caja(0, 0, an, al, 0, 1, 2).separar(g); p.tinta(tinta).caja(0, 0, an, al, 0, 1, 2).llenar(); c.restore(); }
  /* tronco */
  const ax = Math.cos(q.tronco), ay = Math.sin(q.tronco), an1 = 0.072 * h, an2 = r.falda ? 0.052 * h : 0.058 * h;
  p.tinta(tinta).poligono([[hx - ax * an1, hy - ay * an1 + 0.012 * h], [hx - ax * an1 * 0.4, hy - ay * an1 * 0.4 - 0.016 * h], [hx + ax * an1 * 0.5, hy + ay * an1 * 0.5 - 0.012 * h], [hx + ax * an1, hy + ay * an1 + 0.024 * h], [ax * an2, ay * an2 + 0.012 * h], [-ax * an2, -ay * an2 + 0.012 * h]], 0.9, r.s).llenar();
  if (r.falda) p.poligono([[-0.05 * h, -0.02 * h], [0.05 * h, -0.02 * h], [0.098 * h + Math.sin(q.piernaA[0]) * 0.05 * h, 0.17 * h], [-0.088 * h + Math.sin(q.piernaB[0]) * 0.05 * h, 0.17 * h]], 1, r.s + 2).llenar();
  if (r.saco) p.poligono([[-0.062 * h, -0.02 * h], [0.066 * h, -0.02 * h], [0.082 * h, 0.075 * h], [-0.082 * h, 0.075 * h]], 0.9, r.s + 2).llenar();
  if (r.corbata) { const v = Math.sin(tiempo * 7) * 0.02 * h, w = q.tronco * 0.1 * h; p.tinta(color.detalle).poligono([[hx + 0.034 * h, hy + 0.012 * h], [hx + 0.056 * h, hy + 0.02 * h], [hx * 0.5 + 0.085 * h - w, hy * 0.42 + v], [hx * 0.5 + 0.05 * h - w, hy * 0.36 + v]], 0.4, 2).llenar(); }
  /* cabeza */
  const cx = hx + Math.sin(q.tronco + q.cabeza) * 0.098 * h, cy = hy - Math.cos(q.tronco + q.cabeza) * 0.098 * h, R = 0.066 * h;
  p.tinta(tinta).hueso(hx, hy, cx, cy, 0.022 * h, 0.022 * h, r.s).llenar(); c.save(); c.translate(cx, cy); c.rotate(q.tronco + q.cabeza);
  p.poligono([[-R * 0.9, -R * 0.2], [-R * 0.5, -R * 0.95], [R * 0.35, -R], [R * 0.86, -R * 0.4], [R * 0.86, -R * 0.02], [R * 1.12, R * 0.22], [R * 0.86, R * 0.32], [R * 0.82, R * 0.72], [R * 0.44, R * 0.98], [-R * 0.3, R * 0.82], [-R * 0.84, R * 0.36]], 0.5, r.s).llenar();
  if (r.pelo === 1) { p.circulo(-R * 0.36, -R * 0.42, R * 0.92, 0.05, 2).llenar(); p.poligono([[-R * 1.16, -R * 0.4], [-R * 0.3, -R * 0.1], [-R * 0.5, R * 1.5], [-R * 1.35, R * 1.3]], 1, 3).llenar(); }
  if (r.pelo === 2) { p.circulo(-R * 0.24, -R * 0.5, R * 0.82, 0.05, 2).llenar(); p.circulo(-R * 0.86, -R * 1.02, R * 0.44, 0.07, 3).llenar(); }
  if (r.pelo === 3) for (const [a, b, s] of [[-0.7, -0.3, 0.6], [-0.3, -0.9, 0.62], [0.35, -0.9, 0.52], [-0.8, 0.2, 0.46]]) p.circulo(R * a, R * b, R * s, 0.06, 4).llenar();
  if (r.pelo === 4) p.poligono([[-R * 1.02, R * 0.1], [-R * 0.9, -R * 0.75], [-R * 0.1, -R * 1.25], [R * 0.95, -R * 0.95], [R * 0.6, -R * 0.45], [-R * 0.4, -R * 0.3]], 0.8, 5).llenar();
  c.restore();
  dibBrazo(q.brazoA, r.s + 7, r.taza);
  c.restore();
}

const GENTE: Rasgos[] = [
  { pelo: 4, taza: true, corbata: true, saco: true, s: 1 }, { pelo: 1, taza: true, falda: true, s: 2 }, { pelo: 3, taza: true, s: 3 }, { pelo: 2, taza: true, falda: true, s: 4 }, { pelo: 4, taza: true, saco: true, s: 5 }, { pelo: 1, taza: true, s: 6 }, { pelo: 0, taza: true, corbata: true, saco: true, s: 7 },
];
const MIRA: Pose = { tronco: 0.02, cabeza: 0.06, brazoA: [0.35, 1.75], brazoB: [-0.16, 0.2], piernaA: [0.07, 0.02], piernaB: [-0.1, 0.02] };
const camina = (f: number): Pose => { const s = Math.sin(f), k = Math.cos(f); return { tronco: 0.05, cabeza: 0, brazoA: [-s * 0.5, 0.45], brazoB: [s * 0.5, 0.45], piernaA: [s * 0.46, Math.max(0, k) * 0.85 + 0.08], piernaB: [-s * 0.46, Math.max(0, -k) * 0.85 + 0.08] }; };

/** Los adultos también quieren jugar: una golosa pintada con tiza, alguien que se anima y la fila que se arma detrás. */
export const golosa = (t: Taller, avance: () => number): Obra => {
  const { p, color, azar } = t, e = new Estallido(azar), S = 124, PIE = 128;
  /* casillas: columna y si es doble */
  const doble = [false, false, true, false, true, false, true, false]; let casilla = 0, a = 0, salto = 1, espera = 0.9, dir = 1, vueltas = 0, cam = 0; const pisa = doble.map(() => 0);
  const X = (i: number) => (i - 3.1) * 82 + 24;
  const ir = (n: number) => { if (salto < 1 || n === casilla) return; a = n; salto = 0; dir = n > casilla ? 1 : -1; };
  return {
    tocar(x) { x += cam; let n = 0; doble.forEach((_, i) => { if (Math.abs(X(i) - x) < Math.abs(X(n) - x)) n = i; }); espera = 1.6; if (salto >= 1) ir(n === casilla ? entre(n + dir, 0, 7) : n); },
    pintar(tt, dt) {
      const u = avance(), { c } = p; espera -= dt; if (salto >= 1 && espera < 0) { if (casilla === 7) dir = -1; if (casilla === 0) { dir = 1; if (vueltas++) espera = 0.4; } ir(entre(casilla + dir, 0, 7)); espera = 0.62; }
      if (salto < 1) { salto = Math.min(1, salto + dt * (2.3 / (1 + Math.abs(a - casilla) * 0.16))); if (salto >= 1) { casilla = a; pisa[a] = 1; e.lanzar(X(a), PIE + 20, 9, 120, 2.2); if (a === 7) e.lanzar(X(7), PIE - 150, 44, 380); } }
      /* en pantallas angostas la mirada sigue a quien salta */
      const va = salto < 1 ? mezcla(X(casilla), X(a), suave(salto)) : X(casilla), meta = t.mx > 430 ? 0 : entre(va - t.mx * 0.3, X(0) - t.mx * 0.45, X(7) - t.mx * 0.35); cam = dt ? cam + (meta - cam) * Math.min(1, dt * 3.2) : meta; c.save(); c.translate(-cam, 0);
      /* el dibujo en el piso, visto un poco de lado */
      const plano = (x: number, z: number) => [x + z * 24, PIE + 26 - z * 20]; c.lineJoin = "round";
      doble.forEach((d, i) => {
        pisa[i] = Math.max(0, pisa[i] - dt * 1.1); const x = X(i), l = 39, filas = d ? [[-1.25, -0.02], [0.02, 1.25]] : [[-0.64, 0.64]];
        filas.forEach(([z1, z2], k) => { const q = [plano(x - l, z1), plano(x + l, z1), plano(x + l, z2), plano(x - l, z2)]; if (pisa[i] > 0) p.tinta(color.detalle, pisa[i] * 0.85).poligono(q, 0.8, i).llenar(); p.tinta(color.papel, 0.96); c.lineWidth = 4.2; p.poligono(q, 1.5, i + k * 5); c.stroke(); });
      });
      const cielo = plano(X(7) + 76, 0); p.tinta(color.papel, 0.96); c.lineWidth = 4.2; c.beginPath(); c.moveTo(...(plano(X(7) + 39, -1.25) as [number, number])); c.bezierCurveTo(cielo[0] + 26, cielo[1] + 26, cielo[0] + 58, cielo[1] - 16, ...(plano(X(7) + 39, 1.25) as [number, number])); c.stroke(); c.globalAlpha = 1;
      /* quienes miran desde lejos y se van acercando: al final hay fila */
      const fila = X(0) - 92, orden = GENTE.slice(1);
      orden.forEach((r, i) => { const llega = suave((u * 1.5 - 0.16 - i * 0.12) / 0.34), lejos = fila - 210 - i * 96, x = mezcla(lejos, fila - i * 66, llega), anda = llega > 0.01 && llega < 0.99, h = 226 + ((i * 37) % 22); if (x < cam - t.mx - 80) return; persona(t, x, PIE + 18 + (i % 2) * 7, h, anda ? pose(camina(x * 0.07), MIRA, 0.15) : { ...MIRA, cabeza: 0.06 + Math.sin(tt * 1.3 + i) * 0.05, tronco: 0.02 + Math.sin(tt * 1.1 + i * 2) * 0.018 + llega * 0.03, brazoA: [0.35 + Math.max(0, Math.sin(tt * 0.7 + i * 2.2) - 0.8) * 1.6, 1.75 + Math.max(0, Math.sin(tt * 0.7 + i * 2.2) - 0.8) * 1.9] }, r, 1, tt + i); });
      /* quien ya se animó */
      const x = salto < 1 ? mezcla(X(casilla), X(a), suave(salto)) : X(casilla), alto = Math.sin(salto * Math.PI) * (S * 0.62 + Math.abs(a - casilla) * 9), dos = doble[salto < 0.5 ? casilla : a], k = salto < 1 ? Math.sin(salto * Math.PI) : 0, baja = salto >= 1 ? Math.max(0, 0.34 - (0.62 - espera)) : 0;
      const aire: Pose = { tronco: 0.16, cabeza: -0.12, brazoA: [de(128), 0.35], brazoB: [de(-118), -0.3], piernaA: [0.78, 1.5], piernaB: [-0.5, 1.15] }, un: Pose = { tronco: 0.1 + baja * 0.4, cabeza: -0.05, brazoA: [de(74), 0.5], brazoB: [de(-70), -0.5], piernaA: [0.12 + baja, 0.24 + baja * 2], piernaB: [0.5, 1.9] }, dosP: Pose = { tronco: 0.12 + baja * 0.4, cabeza: -0.05, brazoA: [de(56), 0.6], brazoB: [de(-54), -0.6], piernaA: [0.42 + baja, 0.34 + baja * 2], piernaB: [-0.24 + baja, 0.2 + baja * 2] };
      p.tinta(color.tinta, 0.18); c.beginPath(); c.ellipse(x, PIE + 28, 44 - k * 14, 7 - k * 2, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
      persona(t, x, PIE + 24 - alto, 252, pose(dos ? dosP : un, aire, k), { ...GENTE[0], taza: false }, dir, tt);
      e.pintar(p, dt, color); c.restore();
    },
  };
};

/** ANDICOM: unas pantallas caminan por el evento en la espalda de las anfitrionas. Hay un punto de luz por cada persona registrada. */
export const desfile = (t: Taller, avance: () => number, total: number): Obra => {
  const { p, color, azar } = t, luces: { x: number; y: number; t: number; g: number; o: number }[] = []; let ancho = 0, f = 0;
  const fija = crearAzar(5), R: Rasgos[] = [{ pelo: 2, s: 2, pantalla: () => {} }, { pelo: 1, s: 5, pantalla: () => {} }];
  const armar = () => { ancho = t.mx; luces.length = 0; for (let i = 0; i < total; i++) luces.push({ x: (fija() * 2 - 1) * (t.mx + 10), y: -t.my + 14 + Math.pow(fija(), 0.8) * (t.my + 40), t: 2.4 + fija() * 3.4, g: fija() * 6, o: fija() }); };
  const caras = Array.from({ length: 8 }, () => Math.floor(azar() * 5));
  return {
    medir: armar,
    pintar(tt, dt, d) {
      if (ancho !== t.mx) armar(); const u = avance(), { c } = p; f += dt * 5.6; const PIE = Math.min(t.my - 12, 188), vis = Math.round(total * suave(entre(u * 1.35)));
      for (let i = 0; i < luces.length; i++) { const l = luces[i], on = l.o * total < vis, dx = l.x - d.x, dy = l.y - d.y, q = d.fuerza * Math.max(0, 1 - Math.hypot(dx, dy) / 80); p.tinta(on ? (l.o < 0.5 ? "#ffc37a" : color.detalle) : color.tinta, on ? 0.6 + 0.4 * Math.sin(tt * 1.6 + l.g * 3) : 0.12).triangulo(l.x + dx * q * 0.5, l.y + dy * q * 0.5, l.t * (on ? 1.15 : 0.8) * (1 + q), l.g + tt * 0.1).llenar(); }
      c.globalAlpha = 1; p.tinta(color.tinta, 0.26).caja(0, PIE + 5, t.mx * 2.1, 4, 0, 0.6).llenar();
      const L = t.mx * 2 + 340;
      R.forEach((r, i) => {
        const x = ((((tt * 44 + i * L * 0.42 + L * 0.42) % L) + L) % L) - L / 2, h = 268 - i * 10, fase = f + i * 1.7;
        /* la luz de la pantalla */
        const g = c.createRadialGradient(x - 46, PIE - 176, 10, x - 46, PIE - 176, 190); g.addColorStop(0, "rgba(250,146,9,.5)"); g.addColorStop(1, "rgba(250,146,9,0)"); c.globalAlpha = 0.8; c.fillStyle = g; c.fillRect(x - 250, PIE - 370, 410, 380); c.globalAlpha = 1;
        /* la pantalla, vista de lado y un poco de frente */
        c.save(); c.translate(x - 58, PIE - 172 + Math.abs(Math.sin(fase)) * -4); c.transform(1, -0.07, 0, 1, 0, 0); c.rotate(Math.sin(fase) * 0.014); p.tinta(color.tinta).caja(0, 0, 96, 152, 0, 1.2, 3 + i).llenar(); p.tinta(color.detalle).caja(0, 0, 82, 138, 0, 0.9, 5 + i).llenar(); p.caja(0, 0, 82, 138, 0, 0.9, 5 + i); c.clip();
        const n = Math.floor(tt / 1.9 + i * 3), v = (tt / 1.9 + i * 3) % 1; cara(p, 0, mezcla(60, 4, suave(v * 4)), 30, caras[n % 8], color.papel); if (v < 0.12) p.tinta("#fff", 1 - v / 0.12).caja(0, 0, 90, 150).llenar(); c.restore(); c.globalAlpha = 1;
        const q = camina(fase); persona(t, x, PIE, h, { ...q, tronco: 0.09, brazoA: [q.brazoA[0] * 0.5, 0.7], brazoB: q.brazoB }, { ...r, pantalla: undefined }, 1, tt);
      });
    },
  };
};
function cara(p: Pincel, x: number, y: number, r: number, que: number, col: string) {
  p.tinta(col).circulo(x, y - 8, r * 0.62, 0.03, 4).llenar(); p.poligono([[x - r * 1.1, y + r * 2.4], [x - r * 0.78, y + r * 0.8], [x - r * 0.2, y + r * 0.5], [x + r * 0.2, y + r * 0.5], [x + r * 0.78, y + r * 0.8], [x + r * 1.1, y + r * 2.4]], 1, 5).llenar(); y -= 8;
  if (que === 0) p.poligono([[x - r * 0.62, y - r * 0.42], [x - r * 0.72, y - r * 1.12], [x - r * 0.32, y - r * 0.76], [x, y - r * 1.26], [x + r * 0.32, y - r * 0.76], [x + r * 0.72, y - r * 1.12], [x + r * 0.62, y - r * 0.42]], 0.8, 9).llenar();
  if (que === 1) p.poligono([[x - r * 1.15, y - r * 0.4], [x + r * 1.15, y - r * 0.4], [x + r * 0.62, y - r * 0.58], [x + r * 0.46, y - r * 1.1], [x - r * 0.46, y - r * 1.1], [x - r * 0.62, y - r * 0.58]], 0.8, 3).llenar();
  if (que === 2) { p.circulo(x - r * 0.42, y - r * 0.36, r * 0.4, 0.05, 6).llenar(); p.circulo(x + r * 0.1, y - r * 0.56, r * 0.44, 0.05, 7).llenar(); p.circulo(x + r * 0.5, y - r * 0.2, r * 0.36, 0.05, 8).llenar(); }
  if (que === 3) { p.poligono([[x - r * 0.5, y - r * 0.5], [x - r * 0.95, y - r * 1.2], [x - r * 0.1, y - r * 0.7]], 0.6).llenar(); p.poligono([[x + r * 0.5, y - r * 0.5], [x + r * 0.95, y - r * 1.2], [x + r * 0.1, y - r * 0.7]], 0.6).llenar(); }
  if (que === 4) { p.circulo(x, y, r * 0.92, 0.012, 1).llenar(); p.tinta("#133851").caja(x, y + 2, r * 1.2, r * 0.78, 0, 0.8, 2).llenar(); }
}

/** El cierre: la fila entera hace la ola. Sigue al cursor o al dedo. */
export const ola = (t: Taller): Obra => {
  const { p, color, azar } = t, e = new Estallido(azar), arriba: number[] = []; let n = 0, brinco = -1, donde = 0;
  const S = Array.from({ length: 26 }, (_, i) => ({ r: { ...GENTE[(i * 3 + 1) % 7], taza: false } as Rasgos, h: 214 + azar() * 34, lado: azar() < 0.5 ? 1 : -1, f: azar() * 6 }));
  return {
    tocar(x) { brinco = 0; donde = x; e.lanzar(x, -40, 40, 360); },
    pintar(tt, dt, d) {
      const paso = 92; n = Math.min(26, Math.ceil((t.mx * 2 + 120) / paso)); if (brinco >= 0) { brinco += dt; if (brinco > 2.4) brinco = -1; } const PIE = t.my - 10;
      for (let i = 0; i < n; i++) {
        const x = (i - (n - 1) / 2) * paso, s = S[i], viaje = ((tt * 0.24) % 1.35) * (t.mx * 2 + 300) - t.mx - 200, meta = d.dentro ? suave(1 - Math.abs(x - d.x) / 210) : suave(1 - Math.abs(x - viaje) / 190); arriba[i] ??= 0; arriba[i] += (meta - arriba[i]) * Math.min(1, dt * 9 || 1);
        const b = brinco < 0 ? 0 : Math.max(0, Math.sin(entre((brinco - Math.abs(x - donde) / 900) * 1.9) * Math.PI)), u = Math.max(arriba[i], b), sal = b * 74 + arriba[i] * 15, m = Math.sin(tt * 1.7 + s.f) * 0.04;
        persona(t, x, PIE - sal, s.h, pose({ ...DE_PIE, tronco: m * 0.4, cabeza: m }, { tronco: 0.02, cabeza: -0.22, brazoA: [de(158) + m, 0.2], brazoB: [de(-160) + m, -0.2], piernaA: [0.2 + b * 0.5, 0.1 + b * 1.1], piernaB: [-0.24 - b * 0.3, 0.1 + b * 1.1] }, u), s.r, s.lado, tt + s.f);
      }
      e.pintar(p, dt, color);
    },
  };
};
