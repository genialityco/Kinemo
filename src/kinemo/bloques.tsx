import type { CSSProperties } from "react";
import { getBlockStyle, Img, isEditing, linkProps, rootRef, StyleTag, type BlockProps, type SlotRender } from "@/builder/blocks/shared";
import type { MediaRef } from "@/lib/model/types";
import { Escena, ESCENAS } from "./Escenas";
import { Marca } from "./Marca";
import { Apertura, LienzoDistintivo, LienzoGente } from "./Vivo";
import { BotonFotos, Volteo } from "./Volteo";

/** Bloques de la identidad 2027 de KINEMO: franjas de color con escenas vivas y el distintivo de cada experiencia. */
export type Tono = "blanco" | "alba" | "naranja" | "azul" | "noche" | "amanecer";
export type EscenaFranja = "ninguna" | "viento" | "golosa" | "desfile" | "ola";

export const TONOS: [Tono, string][] = [["blanco", "Blanco"], ["alba", "Naranja muy claro"], ["naranja", "Naranja"], ["azul", "Azul"], ["noche", "Azul noche"], ["amanecer", "De blanco a naranja"]];
export const ESCENAS_FRANJA: [EscenaFranja, string][] = [["ninguna", "Sin dibujo"], ["viento", "La niña y el viento (apertura)"], ["golosa", "Adultos jugando golosa"], ["desfile", "Las pantallas que caminan"], ["ola", "La gente hace la ola"]];
export const DISTINTIVOS_OPCIONES: [string, string][] = [
  ["robot-pintor", "Robot pintor"], ["photobooth-ia-movil", "Photobooth IA móvil"], ["photo-wall-interactivo", "Photo Wall"], ["cara-impresa-en-oblea", "Cara impresa en oblea"], ["mininovelas-con-ia", "Mininovelas con IA"],
  ["minitejo-con-mecha-digital", "Minitejo"], ["cadena-humana", "El toque"], ["arena-de-interacciones", "Arena con el celular"], ["totems-touch", "Tótems táctiles"], ["medusas-de-luz", "Medusas de luz"], ["bingo", "Bingo"], ["photobooth", "Photobooth"],
];
export const DIBUJOS_OPCIONES: [string, string][] = [...DISTINTIVOS_OPCIONES, ["cuerda", "Escena: la llave"], ["avion", "Escena: el avión de papel"]];

/* borde de rodillo: siempre el mismo dibujo, para que el servidor y el navegador coincidan */
function bordeDe(semilla: number) {
  let s = semilla;
  const azar = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const n = (v: number) => Number(v.toFixed(1));
  let y = 26, d = "";
  for (let x = 0; x <= 1600; x += 6 + azar() * 11) { y += (azar() - 0.5) * 8 + (26 - y) * 0.12; d += `L${n(x)} ${n(Math.max(6, y))}`; }
  let pecas = "";
  for (let i = 0; i < 70; i++) { const q = azar(), px = azar() * 1600, py = 24 - q * q * 24, r = 1 + azar() * 2.6; pecas += `M${n(px)} ${n(py - r)}l${n(r)} ${n(r * 1.7)}h${n(-2 * r)}z`; }
  return `M0 60${d}L1600 26V60Z${pecas}`;
}
const BORDES = [3, 11, 27, 42].map(bordeDe);

export type FranjaProps = BlockProps<{ content: SlotRender; tono?: Tono; escena?: EscenaFranja; borde?: boolean; cantidad?: number; ancla?: string }>;

export function FranjaBlock(p: FranjaProps) {
  const s = getBlockStyle(p, {}), Content = p.content, tono = p.tono ?? "blanco", escena = p.escena ?? "ninguna";
  const giro = [...String(p.id ?? "")].reduce((a, c) => a + c.charCodeAt(0), 0) % BORDES.length;
  return (
    <section ref={rootRef(p) as never} className={`k-franja k-${tono} k-con-${escena} ${s.className}`} data-toca {...s.attrs}>
      <StyleTag css={s.css} />
      {p.borde ? <svg className="k-borde" viewBox="0 0 1600 60" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d={BORDES[giro]} /></svg> : null}
      {escena === "viento" ? <Apertura imagen="/kinemo/2027/bufanda.webp" /> : null}
      <Content className="k-caja" minEmptyHeight={64} />
      {escena === "golosa" || escena === "desfile" || escena === "ola" ? <LienzoGente escena={escena} total={Math.min(1200, Math.max(0, Number(p.cantidad) || 0))} /> : null}
    </section>
  );
}

/** La foto que se ve al voltear un dibujo. Si no se escribe de qué evento es, se avisa que es una imagen de referencia. */
export type ConFoto = { foto?: MediaRef | null; fotoTexto?: string; encuadre?: Encuadre };
export type Encuadre = "arriba" | "centro" | "abajo";
export const ENCUADRES: [Encuadre, string][] = [["arriba", "Arriba"], ["centro", "Centro"], ["abajo", "Abajo"]];
export const IMAGEN_DE_REFERENCIA = "Imagen de referencia";

const tieneFoto = (p: ConFoto) => !!p.foto?.url;

function Arte({ dibujo, conFoto, ...p }: ConFoto & { dibujo: string; conFoto: boolean }) {
  const arte = <><Marca id={dibujo} /><LienzoDistintivo id={dibujo} /></>;
  if (!conFoto || !tieneFoto(p)) return <div className="k-arte">{arte}</div>;
  return (
    <Volteo reves={<><Img media={p.foto} className={`k-foto k-foto--${p.encuadre ?? "centro"}`} /><figcaption>{p.fotoTexto?.trim() || IMAGEN_DE_REFERENCIA}</figcaption></>}>
      {arte}
    </Volteo>
  );
}

export type DistintivoProps = BlockProps<{ dibujo: string; estado?: string } & ConFoto>;

export function DistintivoBlock(p: DistintivoProps) {
  const s = getBlockStyle(p), escena = !!ESCENAS[p.dibujo], voltea = !escena && !isEditing(p) && tieneFoto(p);
  return (
    <div ref={rootRef(p)} className={`k-distintivo ${s.className}`} {...s.attrs}>
      <StyleTag css={s.css} />
      {escena ? <Escena id={p.dibujo} /> : <Arte dibujo={p.dibujo} foto={p.foto} fotoTexto={p.fotoTexto} encuadre={p.encuadre} conFoto={voltea} />}
      {p.estado ? <span className="k-estado">{p.estado}</span> : null}
      {voltea ? <BotonFotos /> : null}
    </div>
  );
}

export type ColeccionItem = { dibujo: string; titulo: string; texto: string; href: string; estado?: string } & ConFoto;
export type ColeccionProps = BlockProps<{ items: ColeccionItem[]; formato?: "muro" | "fila" }>;

/** Tarjetas con el dibujo vivo de cada experiencia y su foto por detrás. La tarjeta completa lleva a su página. */
export function ColeccionBlock(p: ColeccionProps) {
  const s = getBlockStyle(p), items = p.items ?? [], voltea = !isEditing(p) && items.some(tieneFoto);
  return (
    <div ref={rootRef(p)} className={`k-muestra ${s.className}`} {...s.attrs}>
      <StyleTag css={s.css} />
      {voltea ? <BotonFotos /> : null}
      <ul className={`k-coleccion k-coleccion--${p.formato ?? "muro"}`}>
        {items.map((i, k) => (
          <li key={k} className="k-tarjeta" data-toca style={{ "--i": k } as CSSProperties}>
            <Arte dibujo={i.dibujo} foto={i.foto} fotoTexto={i.fotoTexto} encuadre={i.encuadre} conFoto={voltea} />
            <div className="k-tarjeta-letra">
              {i.estado ? <span className="k-estado">{i.estado}</span> : null}
              <h3>{i.href && !isEditing(p) ? <a {...linkProps(i.href)}>{i.titulo}</a> : i.titulo}</h3>
              {i.texto ? <p>{i.texto}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
