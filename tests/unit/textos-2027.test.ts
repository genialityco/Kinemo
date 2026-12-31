import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { collectMediaIds, validatePageData, walkComponents } from "@/lib/serialization/page-data";
import { ajustes2027, FICHAS, FOTOS, IDENTIDAD, IMAGENES_2027, PAGINAS_2027 } from "@/lib/seed/textos-2027";
import { EMPTY_SETTINGS } from "@/lib/model/settings";
import type { MediaMap } from "@/lib/seed/content";

const media: MediaMap = Object.fromEntries(IMAGENES_2027.map((i) => [i.id, { mediaId: `kinemo-${i.id}`, url: i.ruta, alt: i.alt }]));
const textoDe = (v: unknown) => JSON.stringify(v);

describe("textos 2027", () => {
  it("cada página es válida, tiene un solo título principal, y título y descripción para Google", () => {
    expect(new Set(PAGINAS_2027.map((p) => p.slug)).size).toBe(PAGINAS_2027.length);
    for (const p of PAGINAS_2027) {
      const data = p.datos(media);
      expect(validatePageData(data), p.slug).toEqual([]);
      expect((data.root as { props: { identidad: string } }).props.identidad).toBe(IDENTIDAD);
      let h1 = 0;
      walkComponents(data, (n) => { if (n.type === "Heading" && n.props.level === "h1") h1++; });
      expect(h1, p.slug).toBe(1);
      expect(p.seo.title.length, p.slug).toBeLessThanOrEqual(65);
      expect(p.seo.description.length, p.slug).toBeGreaterThan(50);
      expect(p.seo.description.length, p.slug).toBeLessThanOrEqual(165);
    }
  });

  it("todas las imágenes usadas están en la lista y existen en public/", () => {
    const usadas = new Set(PAGINAS_2027.flatMap((p) => collectMediaIds(p.datos(media))));
    for (const id of usadas) expect(IMAGENES_2027.some((i) => `kinemo-${i.id}` === id), id).toBe(true);
    for (const i of IMAGENES_2027) expect(existsSync(`public${i.ruta}`), i.ruta).toBe(true);
  });

  it("los enlaces internos llevan a páginas que existen", () => {
    const slugs = new Set(PAGINAS_2027.map((p) => `/${p.slug}`));
    const todo = textoDe([PAGINAS_2027.map((p) => p.datos(media)), ajustes2027(media)]);
    for (const [, href] of todo.matchAll(/"href":"(\/[^"]*)"/g)) expect(slugs.has(href), href).toBe(true);
  });

  it("el pie conserva las redes del panel y deja un solo WhatsApp", () => {
    const antes = [{ id: "wa", network: "whatsapp", url: "https://wa.me/570000000000" }, { id: "yt", network: "youtube", url: "https://www.youtube.com/@ejemplo" }];
    const { footer } = ajustes2027(media, { ...EMPTY_SETTINGS, footer: { ...EMPTY_SETTINGS.footer, social: antes } });
    expect(footer.social[1]).toEqual(antes[1]);
    expect(new Set(textoDe(footer).match(/wa\.me\/\d+/g)).size).toBe(1);
  });

  it("trata de usted y no usa las palabras que se pidió evitar", () => {
    const todo = PAGINAS_2027.map((p) => textoDe([p.seo, p.datos(media)])).join(" ");
    expect(todo).not.toMatch(/\b(tu|tus|tú|contigo|cuéntanos|quieres|puedes|tienes|garantiza\w*|potenciar|sinergias?|ROI|matchmaking|engagement|usuarios?)\b/i);
    expect(todo).not.toMatch(/\$\s?\d/);
  });

  it("lo que no tiene foto propia dice «Imagen de referencia» y lo que falta dice desde cuándo", () => {
    for (const f of FICHAS) if (f.imagen && f.imagen.id !== "2027-andicom") expect(f.imagen.caption).toMatch(/^Imagen de referencia/);
    expect(FICHAS.filter((f) => f.estado).map((f) => f.slug).sort()).toEqual(["arena-de-interacciones", "medusas-de-luz", "mininovelas-con-ia", "photo-wall-interactivo"]);
  });

  it("cada experiencia se voltea para mostrar una foto, y solo las tomadas en un evento dicen en cuál", () => {
    for (const slug of [...FICHAS.map((f) => f.slug), "bingo", "photobooth"]) expect(FOTOS[slug], slug).toBeTruthy();
    expect(Object.values(FOTOS).filter((f) => f.evento).map((f) => f.imagen)).toEqual(["2027-andicom", "2027-el-toque", "2027-totems"]);
    const REALES: Record<string, string> = {
      "kinemo-2027-andicom": "ANDICOM 2026, en Cartagena", "kinemo-2027-el-toque": "Congreso PHropio 2024", "kinemo-2027-totems": "Open Forum 2026, en Cartagena",
    };
    const caras: { foto?: { mediaId: string } | null; fotoTexto?: string; dibujo: string }[] = [];
    for (const p of PAGINAS_2027) walkComponents(p.datos(media), (n) => {
      if (n.type === "Distintivo") caras.push(n.props as never);
      if (n.type === "Coleccion") caras.push(...(n.props.items as never[]));
    });
    expect(caras.length).toBeGreaterThan(40);
    for (const c of caras) {
      if (["cuerda", "avion"].includes(c.dibujo)) { expect(c.foto).toBeUndefined(); continue; }
      expect(c.foto?.mediaId, c.dibujo).toBeTruthy();
      expect(c.fotoTexto, c.dibujo).toBe(REALES[c.foto?.mediaId ?? ""] ?? "");
    }
  });
});
