import type { CSSProperties, ReactNode } from "react";
import trazos from "./arte/trazos.json";

/** Escenas dibujadas con piezas que giran sobre su articulación. El movimiento está en kinemo.css. */
type Piezas = Record<string, string | number>;
const T = trazos as unknown as Record<string, Piezas>;
const pieza = (de: string, cual: string, clase = "", eje = "", g = 1) => (
  <path d={String(T[de][cual])} className={clase || undefined} style={eje ? ({ transformOrigin: eje, "--g": g } as CSSProperties) : undefined} />
);

/** La niña que abre los brazos al viento. Los grupos marcados los mueve viento.ts. */
export function Nina() {
  return (
    <svg className="k-nina" viewBox="0 0 667 988" aria-hidden="true" focusable="false">
      {pieza("abraza", "suelo")}
      <g data-brazo-i>{pieza("abraza", "brazoI")}</g>
      <g data-brazo-d><path d="M408 312L470 262 536 298 452 350 416 352Z" />{pieza("abraza", "brazoD")}</g>
      {pieza("abraza", "cuerpo")}
      <path className="acento" d={String(T.nudo.t)} />
      <g data-pelo>{pieza("abraza", "cabeza")}</g>
    </svg>
  );
}

export const ESCENAS: Record<string, { caja: string; dibujo: ReactNode }> = {
  /** Alguien ofrece una llave: la marca que acompaña un momento. */
  cuerda: {
    caja: "180 0 1080 963",
    dibujo: (
      <>
        {pieza("sentado", "suelo")}{pieza("sentado", "cuerpo")}
        {pieza("sentado", "alaI", "k-aleta", "815px 500px", 1)}{pieza("sentado", "alaD", "k-aleta", "1172px 500px", -1)}
        <g className="k-cabecea" style={{ transformOrigin: "990px 455px" }}>
          <ellipse className="k-ojos" cx="990" cy="268" rx="182" ry="112" />{pieza("sentado", "antena", "k-antena")}{pieza("sentado", "cabeza")}
          <g className="k-parpadea" style={{ transformOrigin: "990px 278px" }}><g className="k-mirada">{pieza("sentado", "ojoI")}{pieza("sentado", "ojoD")}</g></g>
        </g>
        {pieza("llave", "t", "acento k-gira", "640px 609px")}
        {pieza("da", "cuerpo")}{pieza("da", "cabeza", "k-mece", "345px 250px")}{pieza("da", "brazo", "k-empeno", "340px 335px")}
      </>
    ),
  },
  /** Alguien lanza un avión de papel: la idea que sale a volar. */
  avion: {
    caja: "0 -190 1260 938",
    dibujo: (
      <>
        <path className="k-estela" d="M1150 70C1330-60 1180-190 960-150S640 120 420 40 120-130-160-120" />
        {pieza("lanza", "cajas")}{pieza("lanza", "cuerpo")}{pieza("lanza", "cabeza", "k-mece", "1018px 105px")}{pieza("lanza", "brazo", "k-lanza", "1014px 138px")}
        <g className="k-papel"><g transform="rotate(35) translate(-1199 -50)">{pieza("avion", "t", "acento")}</g></g>
      </>
    ),
  },
};

export function Escena({ id }: { id: string }) {
  const e = ESCENAS[id];
  if (!e) return null;
  const [, , an, al] = e.caja.split(" ");
  return <div className={`k-escena k-escena--${id}`} style={{ aspectRatio: `${an} / ${al}` }}><svg viewBox={e.caja} aria-hidden="true" focusable="false">{e.dibujo}</svg></div>;
}
