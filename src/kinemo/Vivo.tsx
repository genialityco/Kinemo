"use client";

import { useEffect, useRef } from "react";
import type { Obra, Taller } from "./arte/util";
import { Nina } from "./Escenas";

/** Lienzo de una experiencia: el dibujo se mueve y responde al cursor o al dedo. Carga su código solo cuando hace falta. */
export function LienzoDistintivo({ id }: { id: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let vivo = true, quitar = () => {};
    const l = ref.current;
    if (!l) return;
    const ve = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      ve.disconnect();
      void Promise.all([import("./arte/distintivos"), import("./arte/util")]).then(([{ DISTINTIVOS }, { montar }]) => {
        const crear = (DISTINTIVOS as Record<string, (t: Taller) => Obra>)[id];
        if (vivo && crear) quitar = montar(l, crear, { zona: l.closest<HTMLElement>("[data-toca]") ?? l });
      });
    }, { rootMargin: "200px" });
    ve.observe(l);
    return () => { vivo = false; ve.disconnect(); quitar(); delete l.dataset.vivo; };
  }, [id]);
  return <canvas ref={ref} className="k-lienzo" aria-hidden="true" />;
}

const quieto = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const entre = (v: number) => Math.min(1, Math.max(0, v));

/** Las escenas con personas que cruzan toda la sección. */
export function LienzoGente({ escena, total = 0 }: { escena: "golosa" | "desfile" | "ola"; total?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let vivo = true, quitar = () => {};
    const l = ref.current;
    if (!l) return;
    /* cuánto se ha bajado: la fila crece y las luces se encienden a medida que la escena sube por la pantalla */
    const avance = () => { if (quieto()) return 1; const r = l.getBoundingClientRect(); return entre((innerHeight - r.top) / (Math.min(innerHeight, r.height * 1.9) || 1)); };
    void Promise.all([import("./arte/gente"), import("./arte/util")]).then(([g, { montar }]) => {
      if (!vivo) return;
      const crear = escena === "golosa" ? (t: Taller) => g.golosa(t, avance) : escena === "desfile" ? (t: Taller) => g.desfile(t, avance, total) : g.ola;
      quitar = montar(l, crear, { lado: escena === "ola" ? 330 : 400, ajuste: "ancho", zona: l.closest<HTMLElement>("[data-toca]") });
    });
    return () => { vivo = false; quitar(); delete l.dataset.vivo; };
  }, [escena, total]);
  return <canvas ref={ref} className={`k-gente k-gente--${escena}`} aria-hidden="true" />;
}

/** La apertura: la figura se arma con lo que trae el viento, y la bufanda cruza la página. */
export function Apertura({ imagen }: { imagen: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let vivo = true, quitar = () => {};
    const caja = ref.current, zona = caja?.closest<HTMLElement>("section");
    if (!caja || !zona || caja.dataset.puesto) return;
    caja.dataset.puesto = "1";
    const de = <E extends Element>(s: string) => caja.querySelector<E>(s)!;
    const relevo = de<HTMLElement>(".k-relevo"), textos = [...zona.querySelectorAll(".lp-heading, .lp-subtitle, .lp-paragraph, .lp-btn")];
    void Promise.all([import("./arte/arte-vivo.js"), import("./arte/viento")]).then(([{ arteVivo }, { viento }]) => {
      if (!vivo) return;
      caja.dataset.vivo = "1";
      quitar = viento({ lienzo: de<HTMLCanvasElement>(".k-viento"), zona, pelo: de<SVGElement>("[data-pelo]"), brazoI: de<SVGElement>("[data-brazo-i]"), brazoD: de<SVGElement>("[data-brazo-d]"), despejar: textos });
      arteVivo(de<HTMLCanvasElement>(".k-arma"), { zona, escenario: de(".k-escenario"), imagen: de<HTMLImageElement>("img"), despejar: textos, figuras: [1, 8, 2], entrada: "viento", relevo });
    });
    return () => { vivo = false; quitar(); if (!caja.dataset.vivo) delete caja.dataset.puesto; };
  }, []);
  return (
    <div className="k-apertura-arte" ref={ref} aria-hidden="true">
      <canvas className="k-arma" />
      <div className="k-relevo"><Nina /></div>
      <canvas className="k-viento" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="k-escenario"><img src={imagen} alt="" width={667} height={988} decoding="async" fetchPriority="high" /></div>
    </div>
  );
}
