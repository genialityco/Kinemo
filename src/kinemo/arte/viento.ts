/**
 * La apertura de KINEMO: una niña abre los brazos y el viento le lleva la bufanda por toda la página.
 * El cursor o el dedo es el viento: empuja la bufanda, los fragmentos y el pelo.
 */
import { crearAzar, entre, mezcla, sobre, suave } from "./util";

type Opciones = {
  lienzo: HTMLCanvasElement; zona: HTMLElement;
  /** Grupos del dibujo de la niña que se mecen con el viento. */
  pelo?: SVGElement | null; brazoI?: SVGElement | null; brazoD?: SVGElement | null;
  /** Textos que quedan libres de fragmentos. */
  despejar?: Element[];
};
type Caja = { x: number; y: number; an: number; al: number; espejo: boolean };
const N = 34;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

export function viento({ lienzo, zona, pelo, brazoI, brazoD, despejar = [] }: Opciones) {
  const c = lienzo.getContext("2d"); if (!c) return () => {};
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, azar = crearAzar(Math.floor(Math.random() * 1e9));
  const nodo = Array.from({ length: N }, () => ({ x: 0, y: 0, vx: 0, vy: 0 }));
  const soplo = { x: 0, y: 0, vx: 0, vy: 0, fuerza: 0 }, fase = azar() * 6;
  let W = 0, H = 0, dpr = 1, caja: Caja | null = null, t = 0, nace = quieto ? 1 : 0, cuadro = 0, visible = true, antes = 0, resta = 0, racha = 2.5, golpe = 0, textos: number[][] = [];
  let F: { x: number; y: number; t: number; g: number; v: number; z: number; n: boolean; vx: number; vy: number }[] = [], R: { x: number; y: number; l: number; v: number; o: number }[] = [];

  const medir = () => {
    W = lienzo.clientWidth; H = lienzo.clientHeight; if (!W) return;
    dpr = Math.min(devicePixelRatio || 1, W > 1500 ? 1.5 : 2); lienzo.width = W * dpr; lienzo.height = H * dpr;
    F = Array.from({ length: Math.round(entre((W * H) / 12000, 34, 130)) }, () => ({ x: azar() * W, y: azar() * H, t: 1.6 + Math.pow(azar(), 3) * (W < 700 ? 8 : 13), g: azar() * 6, v: 0.5 + azar(), z: 0.4 + azar() * 0.6, n: azar() < 0.3, vx: 0, vy: 0 }));
    R = Array.from({ length: W < 700 ? 5 : 9 }, () => ({ x: azar() * W * 1.4, y: azar() * H, l: 90 + azar() * 240, v: 380 + azar() * 460, o: azar() * 6 }));
  };
  const leerTextos = () => { const r = lienzo.getBoundingClientRect(); textos = despejar.map((e) => e.getBoundingClientRect()).filter((q) => q.width).map((q) => [q.left - r.left, q.top - r.top, q.right - r.left, q.bottom - r.top]); };
  const libre = (x: number, y: number) => { let a = 1; for (const [x1, y1, x2, y2] of textos) { const d = Math.max(x1 - x, x - x2, y1 - y, y - y2); if (d < 30) a = Math.min(a, d < 6 ? 0 : (d - 6) / 24); } return a; };
  /** Por dónde pasa la bufanda: del cuello sube, cruza la página y cae como pintura sobre la sección que sigue. */
  const camino = (q: Caja): number[][] => {
    const nx = q.x + q.an * (q.espejo ? 0.47 : 0.53), ny = q.y + q.al * 0.292, chico = W < 900;
    if (chico) return [[nx, ny], [nx - W * 0.16, ny + H * 0.015], [nx - W * 0.36, ny - H * 0.05], [W * 0.12, ny + H * 0.03], [W * 0.02, H * 0.86], [W * 0.2, H * 1.02], [W * 0.3, H * 1.1]];
    return [[nx, ny], [nx - W * 0.09, ny + H * 0.02], [nx - W * 0.21, ny - H * 0.09], [nx - W * 0.37, ny + H * 0.03], [nx - W * 0.54, ny + H * 0.13], [W * 0.075, H * 0.62], [W * 0.03, H * 0.84], [W * 0.13, H * 1.03], [W * 0.2, H * 1.12]];
  };
  const pintar = (dt: number) => {
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    const base = getComputedStyle(lienzo), azul = base.getPropertyValue("--tinta").trim() || "#133851", naranja = base.getPropertyValue("--detalle").trim() || "#fa9209", sombra = base.getPropertyValue("--doblez").trim() || "#d97a00";
    const fuerza = 1 + golpe * 1.6, A = rgb(naranja), B = rgb(sombra), tono = (g: number) => { const u = suave((g + 0.55) / 0.75); return `rgb(${A.map((v, i) => Math.round(mezcla(B[i], v, u)))})`; };
    /* rayas de aire */
    c.lineCap = "round";
    for (const r of R) {
      r.x -= r.v * dt * fuerza; if (r.x < -r.l * 1.3) { r.x = W + azar() * W * 0.7; r.y = azar() * H * 0.92; r.l = 90 + azar() * 240; }
      c.strokeStyle = azul; c.globalAlpha = 0.13 + golpe * 0.12; c.lineWidth = 1.5; c.beginPath();
      for (let i = 0; i <= 12; i++) { const x = r.x + (i / 12) * r.l, y = r.y + Math.sin(x * 0.008 + r.o + t) * 11; if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke();
    }
    /* la bufanda */
    if (caja && nace > 0) {
      const p = camino(caja), pts: number[][] = [], ancho0 = caja.an * 0.055, ancho1 = Math.min(W * 0.2, 190, H * 0.2) * (W < 900 ? 1.25 : 1);
      for (let i = 0; i < N; i++) {
        const u = i / (N - 1), [bx, by] = sobre(p, u), libre = Math.sin(Math.min(1, u * 1.1) * Math.PI) * (u < 0.92 ? 1 : 0.5), amp = Math.min(H * 0.05, 44) * libre * (0.7 + fuerza * 0.4);
        const n = nodo[i], ox = Math.sin(t * 1.7 - u * 9 + fase) * amp * 0.4, oy = Math.sin(t * 2.3 - u * 11 + fase) * amp + Math.sin(t * 3.9 - u * 21) * amp * 0.3;
        if (dt) {
          if (soplo.fuerza > 0.02 && i > 1) { const dx = bx + n.x - soplo.x, dy = by + n.y - soplo.y, d = Math.hypot(dx, dy), r = 190; if (d < r) { const q = (1 - d / r) * soplo.fuerza; n.vx += (soplo.vx * 5 + (dx / (d || 1)) * 240) * q * dt * 7; n.vy += (soplo.vy * 5 + (dy / (d || 1)) * 240) * q * dt * 7; } }
          const a = nodo[Math.max(0, i - 1)], b = nodo[Math.min(N - 1, i + 1)]; n.vx += ((a.x + b.x) / 2 - n.x) * 90 * dt - n.x * 9 * dt; n.vy += ((a.y + b.y) / 2 - n.y) * 90 * dt - n.y * 9 * dt; n.vx *= 1 - 2.6 * dt; n.vy *= 1 - 2.6 * dt;
          if (i > 1 && i < N - 2) { n.x = entre(n.x + n.vx * dt, -W * 0.3, W * 0.3); n.y = entre(n.y + n.vy * dt, -H * 0.3, H * 0.3); }
        }
        pts.push([bx + ox + n.x, by + oy + n.y, u]);
      }
      /* suaviza las curvas cerradas para que la tela no se quiebre */
      for (let v = 0; v < 5; v++) for (let i = 1; i < N - 1; i++) { pts[i][0] = pts[i][0] * 0.5 + (pts[i - 1][0] + pts[i + 1][0]) * 0.25; pts[i][1] = pts[i][1] * 0.5 + (pts[i - 1][1] + pts[i + 1][1]) * 0.25; }
      /* más puntos entre nodo y nodo, para que la tela se vea continua */
      const M = (N - 1) * 4 + 1, q: number[][] = [], lados: number[][] = [], hasta = nace * (M - 1);
      const mide = (p0: number, p1: number, p2: number, p3: number, u: number) => 0.5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u);
      for (let i = 0; i < M; i++) { const k = Math.min(N - 2, Math.floor(i / 4)), u = i / 4 - k, a = pts[Math.max(0, k - 1)], b = pts[k], d = pts[k + 1], e = pts[Math.min(N - 1, k + 2)]; q.push([mide(a[0], b[0], d[0], e[0], u), mide(a[1], b[1], d[1], e[1], u)]); }
      for (let i = 0; i < M; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(M - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = i / (M - 1), giro = Math.cos(u * 7.5 - t * 0.9 + fase * 0.3), w = mezcla(ancho0, ancho1, suave(u)) * (0.5 + 0.5 * Math.pow(Math.abs(giro), 0.6)) * (hasta < i ? 0 : Math.min(1, (hasta - i) * 0.09 + 0.35)); lados.push([(-(b[1] - a[1]) / l) * w, ((b[0] - a[0]) / l) * w, giro]); }
      c.globalAlpha = 1;
      for (let i = 0; i < Math.min(M - 1, hasta); i++) { const a = q[i], b = q[i + 1], la = lados[i], lb = lados[i + 1]; c.fillStyle = c.strokeStyle = tono(Math.max((la[2] + lb[2]) / 2, (i / M - 0.74) * 8)); c.lineWidth = 1.2; c.beginPath(); c.moveTo(a[0] + la[0], a[1] + la[1]); c.lineTo(b[0] + lb[0], b[1] + lb[1]); c.lineTo(b[0] - lb[0], b[1] - lb[1]); c.lineTo(a[0] - la[0], a[1] - la[1]); c.closePath(); c.fill(); c.stroke(); }
      /* el tejido: líneas que siguen la tela */
      c.lineWidth = 1.4; for (const k of [-0.62, -0.2, 0.24, 0.66]) { c.strokeStyle = "#fff"; c.globalAlpha = 0.26; c.beginPath(); for (let i = 1; i < Math.min(M * 0.84, hasta); i++) { const x = q[i][0] + lados[i][0] * k, y = q[i][1] + lados[i][1] * k; if (i > 1) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); }
      /* los flecos de la punta mientras se abre */
      if (nace < 1) { const f = Math.floor(Math.min(M - 1, hasta)), a = q[f], b = q[Math.max(0, f - 2)], g = Math.atan2(a[1] - b[1], a[0] - b[0]); c.globalAlpha = 1; c.strokeStyle = naranja; c.lineWidth = 6; for (let i = -3; i <= 3; i++) { const w = Math.hypot(lados[f][0], lados[f][1]) * (i / 3.4); c.beginPath(); c.moveTo(a[0] - Math.sin(g) * w, a[1] + Math.cos(g) * w); c.lineTo(a[0] - Math.sin(g) * w + Math.cos(g + i * 0.08) * 26, a[1] + Math.cos(g) * w + Math.sin(g + i * 0.08 + Math.sin(t * 9 + i)) * 26); c.stroke(); } }
    }
    /* fragmentos que lleva el viento */
    for (const f of F) {
      const dx = f.x - soplo.x, dy = f.y - soplo.y, d = Math.hypot(dx, dy); if (soplo.fuerza > 0.02 && d < 210) { const q = (1 - d / 210) * soplo.fuerza; f.vx += (soplo.vx * 6 + (dx / (d || 1)) * 130) * q * dt * 9; f.vy += (soplo.vy * 6 + (dy / (d || 1)) * 130) * q * dt * 9; }
      f.vx *= 1 - 1.5 * dt; f.vy *= 1 - 1.5 * dt; f.x += (-(46 + 100 * f.z) * f.v * fuerza + f.vx) * dt; f.y += (Math.sin(t * 1.3 * f.v + f.g) * 26 + f.vy) * dt; const vel = Math.hypot(f.vx, f.vy); f.g += dt * (0.8 * f.v + vel * 0.012);
      if (f.x < -30) { f.x = W + 20; f.y = azar() * H; f.vx = f.vy = 0; } if (f.x > W + 60) f.x = -20; if (f.y < -40) f.y = H + 20; if (f.y > H + 40) f.y = -20;
      const a = (0.35 + f.z * 0.6) * libre(f.x, f.y); if (a < 0.02) continue; c.globalAlpha = a; c.fillStyle = f.n ? naranja : azul; const s = f.t; c.beginPath(); for (let i = 0; i < 3; i++) { const a = f.g + (i / 3) * Math.PI * 2, x = f.x + Math.cos(a) * s, y = f.y + Math.sin(a) * s * (0.6 + 0.4 * Math.sin(f.g * 1.7)); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.closePath(); c.fill();
    }
    c.globalAlpha = 1;
    const inclina = Math.sin(t * 2.1) * 1.4 + Math.sin(t * 3.7) * 0.7 + golpe * 5, s = caja?.espejo ? -1 : 1;
    pelo?.setAttribute("transform", `translate(328 260) skewX(${(inclina * 1.5 * s).toFixed(2)}) rotate(${(-inclina * 0.7 * s).toFixed(2)}) translate(-328 -260)`);
    const abre = (1 - suave(nace * 1.6)) * 58, m = Math.sin(t * 1.6) * 1.8;
    brazoI?.setAttribute("transform", `rotate(${(-abre + m + golpe * 3).toFixed(2)} 236 318)`); brazoD?.setAttribute("transform", `rotate(${(abre - m + golpe * 3).toFixed(2)} 424 322)`);
  };
  const paso = (ahora: number) => {
    cuadro = 0; if (!visible) return; const dt = antes ? Math.min(0.045, (ahora - antes) / 1000) : 0.016; antes = ahora; t += dt; resta -= dt;
    if (caja && nace < 1) nace = Math.min(1, nace + dt / 2.1); racha -= dt; if (racha < 0) { racha = 3.5 + azar() * 3; golpe = Math.max(golpe, 0.75); } golpe = Math.max(0, golpe - dt * 0.7);
    pintar(dt); soplo.vx *= 0.86; soplo.vy *= 0.86; soplo.fuerza = Math.max(0, soplo.fuerza - dt * 1.7);
    if (resta > 0) cuadro = requestAnimationFrame(paso); else antes = 0;
  };
  const despertar = () => { if (quieto || !visible) return; resta = 12; cuadro ||= requestAnimationFrame(paso); };
  const mover = (e: PointerEvent) => { const r = lienzo.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; if (soplo.fuerza > 0.01) { soplo.vx = entre(x - soplo.x, -60, 60); soplo.vy = entre(y - soplo.y, -60, 60); golpe = Math.min(1.4, golpe + Math.hypot(soplo.vx, soplo.vy) * 0.0016); } soplo.x = x; soplo.y = y; soplo.fuerza = 1; despertar(); };
  const soplar = (e: PointerEvent) => { mover(e); golpe = 1.3; };
  const lista = (e: Event) => { caja = (e as CustomEvent<Caja>).detail; leerTextos(); if (quieto) { medir(); t = 1.3; pintar(0); } else despertar(); };
  medir(); zona.addEventListener("pointermove", mover, { passive: true }); zona.addEventListener("pointerdown", soplar, { passive: true }); zona.addEventListener("arte-lista", lista); addEventListener("scroll", despertar, { passive: true });
  const ya = (zona as HTMLElement & { arteLista?: Caja }).arteLista; if (ya) caja = ya;
  const ve = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) despertar(); else { cancelAnimationFrame(cuadro); cuadro = 0; antes = 0; } }); ve.observe(lienzo);
  const talla = new ResizeObserver(() => { if (Math.abs(lienzo.clientWidth - W) > 1 || Math.abs(lienzo.clientHeight - H) > 1) { medir(); leerTextos(); pintar(0); despertar(); } }); talla.observe(lienzo);
  return () => { ve.disconnect(); talla.disconnect(); cancelAnimationFrame(cuadro); zona.removeEventListener("pointermove", mover); zona.removeEventListener("pointerdown", soplar); zona.removeEventListener("arte-lista", lista); removeEventListener("scroll", despertar); };
}
