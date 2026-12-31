import type { ReactNode } from "react";

/** Dibujo quieto de cada experiencia. Se ve mientras carga el dibujo vivo y cuando no hay JavaScript. */
const T = (x: number, y: number, r: number, k = 0) => <path key={k} className="d" d={`M${x} ${y - r}L${x + r} ${y + r * 0.8}H${x - r}Z`} />;
const MARCAS: Record<string, ReactNode> = {
  "robot-pintor": <><path className="p" d="M20 40H128V166H20Z" /><path className="l" d="M50 146C38 100 34 70 74 66S112 96 96 112 70 104 74 90" /><path className="g" d="M96 112L148 84L164 160" /><circle cx="148" cy="84" r="9" /><circle cx="164" cy="160" r="14" /></>,
  "photobooth-ia-movil": <><path d="M24 40L96 34V146L24 150Z" /><path className="d" d="M33 50L87 45V136L33 140Z" /><circle cx="60" cy="78" r="13" /><path d="M36 138Q38 102 60 102T84 136Z" /><circle cx="122" cy="50" r="15" /><path className="g" d="M118 72V118L100 168M118 118L142 168M118 82L146 104" /></>,
  "photo-wall-interactivo": <><path d="M14 150V120L52 74 88 118 122 62 186 134V150Z" /><circle className="d" cx="150" cy="46" r="18" /><circle cx="64" cy="58" r="10" /><path className="g" d="M64 70V88M64 74L48 64M64 74L82 62" /></>,
  "cara-impresa-en-oblea": <><circle cx="100" cy="100" r="76" /><circle className="p" cx="100" cy="100" r="66" /><circle className="d" cx="100" cy="84" r="24" /><path className="d" d="M54 146Q60 112 100 112T146 146Q100 178 54 146Z" /></>,
  "mininovelas-con-ia": <><path d="M26 82H174V160H26Z" /><path d="M24 76L170 42 174 60 28 94Z" /><path className="d" d="M46 72L62 68 74 82 58 86ZM86 62L102 58 114 72 98 76ZM126 53L142 49 154 63 138 67Z" /><path className="d" d="M88 104V142L120 123Z" /></>,
  "minitejo-con-mecha-digital": <><path d="M96 168L132 60 188 84 150 178Z" /><circle className="p" cx="146" cy="116" r="20" />{T(146, 114, 12)}<ellipse cx="56" cy="62" rx="26" ry="10" /><path className="l" d="M20 120Q26 74 46 66" /></>,
  "cadena-humana": <><circle cx="100" cy="44" r="16" /><path className="g" d="M100 60V90M100 68L76 54M100 68L126 54M100 88L80 104M100 88L122 104" />{[30, 65, 100, 135, 170].map((x, i) => <circle key={x} cx={x} cy="152" r="16" className={i % 2 ? "d" : undefined} />)}</>,
  "arena-de-interacciones": <><path d="M24 26H176V112H24Z" /><circle className="d" cx="104" cy="66" r="12" /><path className="p" d="M36 48H44V88H36ZM156 52H164V92H156Z" />{[40, 88, 136].map((x) => <path key={x} d={`M${x} 128H${x + 24}V174H${x}Z`} />)}</>,
  "totems-touch": <><path d="M58 18H142V154H58Z" /><path className="d" d="M68 28H98V60H68ZM102 64H132V96H102ZM68 100H98V132H68Z" /><path className="p" d="M102 28H132V60H102ZM68 64H98V96H68ZM102 100H132V132H102Z" /><path d="M46 160H154V174H46Z" /></>,
  "medusas-de-luz": <><path d="M42 92Q46 34 100 34T158 92Q130 82 100 92T42 92Z" /><path className="l" d="M62 96Q52 130 68 172M88 94Q80 134 92 176M114 94Q124 132 110 172M140 94Q152 128 136 166" />{T(100, 66, 12)}</>,
  bingo: <><circle cx="70" cy="76" r="42" /><circle className="p" cx="70" cy="76" r="24" /><circle className="d" cx="136" cy="126" r="34" /><circle className="p" cx="136" cy="126" r="19" /><circle cx="54" cy="150" r="20" /></>,
  photobooth: <><path d="M20 20H180V172H20Z" /><path className="p" d="M32 32H168V160H32Z" /><circle cx="80" cy="82" r="22" /><path d="M42 160Q44 108 80 108T118 160Z" /><circle className="d" cx="130" cy="96" r="18" /><path className="d" d="M98 160Q100 118 130 118T162 160Z" /></>,
};

export function Marca({ id }: { id: string }) {
  const m = MARCAS[id];
  return m ? <svg className="k-marca" viewBox="0 0 200 200" aria-hidden="true" focusable="false">{m}</svg> : null;
}
