/** Lo que comparten todos los dibujos vivos de KINEMO: azar con semilla, formas de borde gastado y el motor que los anima. */
export type Azar = () => number;
export const crearAzar = (s: number): Azar => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
export const TAU = Math.PI * 2;
export const mezcla = (a: number, b: number, t: number) => a + (b - a) * t;
export const entre = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const suave = (t: number) => { t = entre(t); return t * t * (3 - 2 * t); };
export const sale = (t: number) => 1 - Math.pow(1 - entre(t), 3);
export const rebote = (t: number) => { t = entre(t); return 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2); };

export type Colores = { tinta: string; detalle: string; papel: string };
/** El dedo o el cursor, en las mismas unidades del dibujo. */
export type Dedo = { x: number; y: number; vx: number; vy: number; dentro: boolean; oprime: boolean; fuerza: number };
export type Obra = {
  pintar(t: number, dt: number, dedo: Dedo): void;
  tocar?(x: number, y: number): void;
  medir?(): void;
};
export type Taller = { p: Pincel; azar: Azar; color: Colores; /** Medio ancho y medio alto visibles, en unidades del dibujo. */ mx: number; my: number };

/** Ruido fijo: con él, cada figura tiene siempre el mismo borde gastado de plantilla. */
const RUIDO = (() => { const a = crearAzar(7); return Array.from({ length: 512 }, () => a() * 2 - 1); })();
const ruido = (i: number) => RUIDO[((i % 512) + 512) % 512];

/** Formas de plantilla: ningún borde es perfecto. Trabaja sobre el contexto del lienzo. */
export class Pincel {
  constructor(public c: CanvasRenderingContext2D) {}
  tinta(color: string, a = 1) { this.c.fillStyle = color; this.c.strokeStyle = color; this.c.globalAlpha = a; return this; }
  poligono(pts: number[][], aspero = 1.1, s = 0) {
    const { c } = this; let k = s * 37;
    c.beginPath();
    pts.forEach(([x, y], i) => {
      const [nx, ny] = pts[(i + 1) % pts.length], d = Math.hypot(nx - x, ny - y), n = Math.max(1, Math.round(d / 9));
      const px = -(ny - y) / (d || 1), py = (nx - x) / (d || 1);
      for (let j = 0; j < n; j++) { const u = j / n, r = ruido(k++) * aspero; const X = x + (nx - x) * u + px * r, Y = y + (ny - y) * u + py * r; if (i || j) c.lineTo(X, Y); else c.moveTo(X, Y); }
    });
    c.closePath(); return this;
  }
  caja(x: number, y: number, an: number, al: number, giro = 0, aspero = 1.1, s = 0) {
    const k = Math.cos(giro), n = Math.sin(giro), a = an / 2, b = al / 2;
    return this.poligono([[-a, -b], [a, -b], [a, b], [-a, b]].map(([u, v]) => [x + u * k - v * n, y + u * n + v * k]), aspero, s);
  }
  circulo(x: number, y: number, r: number, aspero = 0.03, s = 0) {
    const { c } = this, n = r < 7 ? 12 : 34; c.beginPath();
    for (let i = 0; i < n; i++) { const a = (i / n) * TAU, q = r * (1 + ruido(i + s * 41) * aspero); if (i) c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); else c.moveTo(x + q, y); }
    c.closePath(); return this;
  }
  triangulo(x: number, y: number, t: number, giro = 0) {
    const { c } = this; c.beginPath();
    for (let i = 0; i < 3; i++) { const a = giro + (i / 3) * TAU - Math.PI / 2; if (i) c.lineTo(x + Math.cos(a) * t, y + Math.sin(a) * t); else c.moveTo(x + Math.cos(a) * t, y + Math.sin(a) * t); }
    c.closePath(); return this;
  }
  /** Una extremidad: más ancha en un extremo que en el otro. */
  hueso(x1: number, y1: number, x2: number, y2: number, g1: number, g2: number, s = 0) {
    const a = Math.atan2(y2 - y1, x2 - x1), px = -Math.sin(a), py = Math.cos(a), dx = Math.cos(a), dy = Math.sin(a), pts: number[][] = [];
    for (let i = 0; i <= 4; i++) { const b = (i / 4) * Math.PI; pts.push([x1 + px * g1 * Math.cos(b) - dx * g1 * Math.sin(b) * 0.8, y1 + py * g1 * Math.cos(b) - dy * g1 * Math.sin(b) * 0.8]); }
    for (let i = 0; i <= 4; i++) { const b = (i / 4) * Math.PI; pts.push([x2 - px * g2 * Math.cos(b) + dx * g2 * Math.sin(b) * 0.8, y2 - py * g2 * Math.cos(b) + dy * g2 * Math.sin(b) * 0.8]); }
    return this.poligono(pts, Math.min(0.9, g2 * 0.12), s);
  }
  /** Línea suave que pasa por los puntos, hasta la fracción `u`. */
  linea(pts: number[][], grueso: number, u = 1) {
    const { c } = this; c.lineWidth = grueso; c.lineCap = c.lineJoin = "round"; c.beginPath();
    const n = Math.max(1, (pts.length - 1) * u);
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 0; i < Math.ceil(n); i++) {
      const a = pts[i - 1] ?? pts[i], b = pts[i], d = pts[i + 1], e = pts[i + 2] ?? d, f = Math.min(1, n - i), pasos = 7;
      for (let j = 1; j <= pasos; j++) { const v = (j / pasos) * f; c.lineTo(cr(a[0], b[0], d[0], e[0], v), cr(a[1], b[1], d[1], e[1], v)); }
    }
    return this;
  }
  llenar() { this.c.fill(); return this; }
  trazar() { this.c.stroke(); return this; }
  /** Deja un hilo de aire alrededor de la última forma, como el puente de una plantilla. */
  separar(g = 3) { const { c } = this, op = c.globalCompositeOperation, a = c.globalAlpha; c.globalCompositeOperation = "destination-out"; c.globalAlpha = 1; c.lineWidth = g; c.lineJoin = "round"; c.stroke(); c.globalCompositeOperation = op; c.globalAlpha = a; return this; }
}
const cr = (a: number, b: number, c: number, d: number, t: number) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
/** Punto sobre la misma curva que dibuja `linea`. */
export const sobre = (pts: number[][], u: number): [number, number] => {
  const n = entre(u, 0, 0.9999) * (pts.length - 1), i = Math.floor(n), a = pts[i - 1] ?? pts[i], b = pts[i], d = pts[i + 1], e = pts[i + 2] ?? d;
  return [cr(a[0], b[0], d[0], e[0], n - i), cr(a[1], b[1], d[1], e[1], n - i)];
};

const DESPIERTO = 9; /* sin nadie que lo toque, el dibujo descansa y no gasta batería */

/**
 * Anima un dibujo sobre un lienzo. `lado` es el tamaño del dibujo en sus propias unidades: siempre cabe completo.
 * Se detiene fuera de la pantalla, con la pestaña oculta y cuando nadie lo mueve. Con menos movimiento queda quieto.
 */
export function montar(lienzo: HTMLCanvasElement, crear: (t: Taller) => Obra, o: { lado?: number; zona?: HTMLElement | null; semilla?: number; ajuste?: "caber" | "ancho" } = {}) {
  const c = lienzo.getContext("2d");
  if (!c) return () => {};
  const lado = o.lado ?? 400, zona = o.zona ?? lienzo, quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const p = new Pincel(c), azar = crearAzar(o.semilla ?? Math.floor(Math.random() * 1e9));
  const taller: Taller = { p, azar, color: { tinta: "#133851", detalle: "#fa9209", papel: "#fff" }, mx: lado / 2, my: lado / 2 };
  const dedo: Dedo = { x: 0, y: 0, vx: 0, vy: 0, dentro: false, oprime: false, fuerza: 0 };
  let obra: Obra | null = null, k = 1, W = 0, H = 0, dpr = 1, cuadro = 0, visible = false, t = 0, antes = 0, resta = 0;
  const medir = () => {
    W = lienzo.clientWidth; H = lienzo.clientHeight; if (!W || !H) return false;
    dpr = Math.min(devicePixelRatio || 1, 2); lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
    k = o.ajuste === "ancho" ? H / lado : Math.min(W, H) / lado; taller.mx = W / k / 2; taller.my = H / k / 2;
    const e = getComputedStyle(lienzo); for (const n of ["tinta", "detalle", "papel"] as const) taller.color[n] = e.getPropertyValue(`--${n}`).trim() || taller.color[n];
    obra ??= crear(taller); obra.medir?.(); return true;
  };
  const cuadroUno = (dt: number) => {
    dedo.fuerza += ((dedo.dentro ? 1 : 0) - dedo.fuerza) * Math.min(1, dt * 7);
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, lienzo.width, lienzo.height);
    c.setTransform(dpr * k, 0, 0, dpr * k, (W * dpr) / 2, (H * dpr) / 2); c.globalAlpha = 1;
    obra!.pintar(t, dt, dedo); dedo.vx *= 0.8; dedo.vy *= 0.8;
  };
  const paso = (ahora: number) => {
    cuadro = 0; if (!visible) return;
    const dt = antes ? Math.min(0.05, (ahora - antes) / 1000) : 0.016; antes = ahora; t += dt; resta -= dt; cuadroUno(dt);
    if (resta > 0) cuadro = requestAnimationFrame(paso); else antes = 0;
  };
  const despertar = () => { if (quieto || !visible || !obra) return; resta = DESPIERTO; cuadro ||= requestAnimationFrame(paso); };
  const lugar = (e: PointerEvent) => { const r = lienzo.getBoundingClientRect(); return [(e.clientX - r.left - r.width / 2) / k, (e.clientY - r.top - r.height / 2) / k]; };
  const mover = (e: PointerEvent) => { const [x, y] = lugar(e); if (dedo.dentro) { dedo.vx = x - dedo.x; dedo.vy = y - dedo.y; } dedo.x = x; dedo.y = y; dedo.dentro = true; despertar(); };
  const oprimir = (e: PointerEvent) => { mover(e); dedo.oprime = true; if (!quieto) obra?.tocar?.(dedo.x, dedo.y); };
  const soltar = (e: PointerEvent) => { dedo.oprime = false; if (e.type !== "pointerup" || e.pointerType !== "mouse") dedo.dentro = false; despertar(); };
  zona.addEventListener("pointermove", mover, { passive: true }); zona.addEventListener("pointerdown", oprimir, { passive: true });
  const fin = ["pointerup", "pointerleave", "pointercancel"] as const; fin.forEach((n) => zona.addEventListener(n, soltar));
  addEventListener("scroll", despertar, { passive: true });
  const ve = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { if (!W) { if (!medir()) return; /* quien pidió menos movimiento ve el dibujo ya terminado */ if (quieto) for (let i = 0; i < 120; i++) { t += 0.035; cuadroUno(0.035); } } if (quieto) cuadroUno(0); else { lienzo.dataset.vivo = "1"; despertar(); } if (quieto) lienzo.dataset.vivo = "1"; } else { cancelAnimationFrame(cuadro); cuadro = 0; antes = 0; } }, { rootMargin: "80px" });
  ve.observe(lienzo);
  const talla = new ResizeObserver(() => { if (W && (Math.abs(lienzo.clientWidth - W) > 1 || Math.abs(lienzo.clientHeight - H) > 1) && medir()) { cuadroUno(0); despertar(); } });
  talla.observe(lienzo);
  return () => {
    ve.disconnect(); talla.disconnect(); cancelAnimationFrame(cuadro); removeEventListener("scroll", despertar);
    zona.removeEventListener("pointermove", mover); zona.removeEventListener("pointerdown", oprimir); fin.forEach((n) => zona.removeEventListener(n, soltar));
  };
}

/** Un estallido de fragmentos: triángulos, sobre todo, que es la figura de KINEMO. */
export class Estallido {
  private l: { x: number; y: number; vx: number; vy: number; t: number; g: number; vg: number; f: number; v: number; d: boolean }[] = [];
  constructor(private a: Azar) {}
  lanzar(x: number, y: number, n = 26, fuerza = 260, abre = TAU, hacia = -Math.PI / 2) {
    for (let i = 0; i < n; i++) { const g = hacia + (this.a() - 0.5) * abre, q = fuerza * (0.35 + this.a() * 0.75); this.l.push({ x, y, vx: Math.cos(g) * q, vy: Math.sin(g) * q, t: 3 + this.a() * 8, g: this.a() * 6, vg: (this.a() - 0.5) * 12, f: this.a() < 0.72 ? 1 : this.a() < 0.5 ? 0 : 2, v: 1, d: this.a() < 0.6 }); }
    if (this.l.length > 220) this.l.splice(0, this.l.length - 220);
  }
  pintar(p: Pincel, dt: number, color: Colores, gravedad = 420) {
    this.l = this.l.filter((q) => q.v > 0);
    for (const q of this.l) {
      q.vy += gravedad * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= 1 - dt * 0.8; q.g += q.vg * dt; q.v -= dt * 0.95;
      p.tinta(q.d ? color.detalle : color.tinta, entre(q.v * 2.2));
      if (q.f === 1) p.triangulo(q.x, q.y, q.t, q.g).llenar(); else if (q.f) p.circulo(q.x, q.y, q.t * 0.7).llenar(); else p.caja(q.x, q.y, q.t * 1.5, q.t * 1.5, q.g, 0).llenar();
    }
    p.c.globalAlpha = 1;
  }
}
