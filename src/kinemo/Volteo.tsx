"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";

/**
 * Volteo de los dibujos: por un lado la animación y por el otro la foto. Hay un solo reloj para toda la
 * página, así que nunca se voltean dos a la vez. Se detiene con el cursor encima, con el foco del teclado,
 * fuera de la pantalla y con el botón de pausa. Con movimiento reducido no hay volteo automático: el mismo
 * botón muestra las fotos o los dibujos.
 */
const POR_CARA = 6500, ENTRE_DOS = 1800, PRIMERA = 3500, CLAVE = "kinemo-fotos-en-pausa";
type Pieza = { el: HTMLElement; zona: HTMLElement | null; visible: boolean; encima: boolean; desde: number };
const piezas = new Set<Pieza>();
let reloj = 0, ultimo = 0;

/* ---------- Estado compartido por todos los botones ---------- */
type Estado = "andando" | "pausa" | "quieto-dibujos" | "quieto-fotos";
const oyentes = new Set<() => void>();
let enPausa: boolean | null = null, verFotos = false;
const reducido = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function pausado() {
  if (enPausa === null) { try { enPausa = sessionStorage.getItem(CLAVE) === "1"; } catch { enPausa = false; } }
  return enPausa;
}
const estado = (): Estado => (reducido() ? (verFotos ? "quieto-fotos" : "quieto-dibujos") : pausado() ? "pausa" : "andando");
const avisar = () => oyentes.forEach((f) => f());
function suscribir(f: () => void) {
  const m = matchMedia("(prefers-reduced-motion: reduce)");
  oyentes.add(f); m.addEventListener("change", f);
  return () => { oyentes.delete(f); m.removeEventListener("change", f); };
}

/* ---------- Reloj ---------- */
const foto = (p: Pieza) => p.el.querySelector<HTMLImageElement>(".k-reves img");
const lista = (p: Pieza) => { const f = foto(p); return !!f && f.complete && f.naturalWidth > 0; };
const poner = (p: Pieza, reves: boolean) => { if (reves) p.el.dataset.reves = "1"; else delete p.el.dataset.reves; };

function paso() {
  const ahora = performance.now();
  if (document.hidden || estado() !== "andando" || ahora - ultimo < ENTRE_DOS) return;
  let toca: Pieza | null = null;
  for (const p of piezas) {
    if (!p.visible || p.encima || ahora - p.desde < POR_CARA || p.zona?.contains(document.activeElement)) continue;
    if ((!toca || p.desde < toca.desde) && lista(p)) toca = p;
  }
  if (!toca) return;
  poner(toca, !toca.el.dataset.reves);
  toca.desde = ultimo = ahora;
}

/** Envuelve un dibujo y le pone la foto por detrás. Los textos y el enlace de la tarjeta quedan por fuera. */
export function Volteo({ children, reves }: { children: ReactNode; reves: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tarjeta = el.closest<HTMLElement>(".k-tarjeta"), sobre = tarjeta ?? el;
    const p: Pieza = { el, zona: tarjeta, visible: false, encima: false, desde: 0 };
    /* al entrar en la pantalla, o al quitar el cursor, se deja un momento antes de voltear */
    const espera = (ms: number) => { p.desde = Math.max(p.desde, performance.now() - POR_CARA + ms); };
    const ve = new IntersectionObserver(([e]) => { p.visible = e.isIntersecting; if (p.visible) espera(PRIMERA); }, { threshold: 0.5 });
    const entra = (e: PointerEvent) => { if (e.pointerType === "mouse") p.encima = true; };
    const sale = () => { if (p.encima) { p.encima = false; espera(2000); } };
    ve.observe(el);
    sobre.addEventListener("pointerenter", entra); sobre.addEventListener("pointerleave", sale);
    piezas.add(p);
    if (estado() === "quieto-fotos") poner(p, true);
    if (!reloj) reloj = window.setInterval(paso, 600);
    return () => {
      ve.disconnect(); piezas.delete(p);
      sobre.removeEventListener("pointerenter", entra); sobre.removeEventListener("pointerleave", sale);
      if (!piezas.size) { clearInterval(reloj); reloj = 0; }
    };
  }, []);
  return (
    <div className="k-arte k-volteo" ref={ref}>
      <div className="k-caras"><div className="k-cara">{children}</div><figure className="k-cara k-reves">{reves}</figure></div>
    </div>
  );
}

const LETRERO: Record<Estado, string> = { andando: "Pausar las fotos", pausa: "Reanudar las fotos", "quieto-dibujos": "Ver las fotos", "quieto-fotos": "Ver los dibujos" };

/** Un solo control para toda la página: lo que se escoge en uno vale para los demás. */
export function BotonFotos() {
  const e = useSyncExternalStore<Estado | null>(suscribir, estado, () => null);
  const alternar = () => {
    if (reducido()) { verFotos = !verFotos; piezas.forEach((p) => poner(p, verFotos)); }
    else { enPausa = !pausado(); try { sessionStorage.setItem(CLAVE, enPausa ? "1" : "0"); } catch { /* sin almacenamiento: vale para esta página */ } }
    avisar();
  };
  return (
    <button type="button" className="k-fotos" onClick={alternar} data-listo={e ? "" : undefined}>
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">{e === "andando" || !e ? <path d="M5 3h3.5v14H5zM11.5 3H15v14h-3.5z" /> : <path d="M5 2.6 17 10 5 17.4z" />}</svg>
      {LETRERO[e ?? "andando"]}
    </button>
  );
}
