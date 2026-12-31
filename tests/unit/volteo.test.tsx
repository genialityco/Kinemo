import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { ColeccionBlock, DistintivoBlock } from "@/kinemo/bloques";

const foto = { url: "/kinemo/exp-oblea.jpg", alt: "Dos personas miran una oblea" };
const tarjeta = { dibujo: "cara-impresa-en-oblea", titulo: "Oblea", texto: "Texto", href: "/oblea" };
const html = (n: React.ReactElement) => renderToStaticMarkup(n);

describe("volteo de los dibujos", () => {
  it("si no se dice de qué evento es la foto, avisa que es de referencia", () => {
    const r = html(<ColeccionBlock id="a" items={[{ ...tarjeta, foto }, { ...tarjeta, foto, fotoTexto: "ANDICOM 2026" }]} />);
    expect(r.match(/<figcaption>[^<]*/g)).toEqual(["<figcaption>Imagen de referencia", "<figcaption>ANDICOM 2026"]);
    expect(r.match(/Pausar las fotos/g)).toHaveLength(1);
  });
  it("el título y el enlace quedan fuera de las dos caras, y el botón fuera de la lista", () => {
    const r = html(<ColeccionBlock id="a" items={[{ ...tarjeta, foto }]} />);
    expect(r.indexOf("</figure>")).toBeLessThan(r.indexOf('href="/oblea"'));
    expect(r.indexOf("k-fotos")).toBeLessThan(r.indexOf("<ul"));
  });
  it("sin foto, el dibujo queda como estaba", () => {
    expect(html(<ColeccionBlock id="a" items={[tarjeta]} />)).not.toMatch(/k-volteo|k-fotos/);
    expect(html(<DistintivoBlock id="a" dibujo="cara-impresa-en-oblea" />)).not.toMatch(/k-volteo|k-fotos/);
    expect(html(<DistintivoBlock id="a" dibujo="cuerda" foto={foto} />)).not.toMatch(/k-volteo|k-fotos/);
  });
});
