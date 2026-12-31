import "server-only";
import type { GlobalSettings } from "@/lib/model/settings";
import { EMPTY_SETTINGS } from "@/lib/model/settings";
import type { PageData, PublishedPageDoc } from "@/lib/model/types";
import type { MediaMap } from "@/lib/seed/content";
import { ajustes2027, IMAGENES_2027, PAGINAS_2027 } from "@/lib/seed/textos-2027";

/**
 * Muestra de los textos 2027 para la vista previa del pull request: las páginas salen del código
 * y no de la base de datos. En producción no se usa (ver MUESTRA_2027 en next.config.ts).
 */
const media: MediaMap = Object.fromEntries(IMAGENES_2027.map((i) => [i.id, { url: i.ruta, alt: i.alt, kind: "image" as const }]));

export function paginaMuestra(slug: string): { meta: PublishedPageDoc; data: PageData } | null {
  const p = PAGINAS_2027.find((x) => x.slug === slug);
  if (!p) return null;
  const meta = { slug, name: p.nombre, seo: { ...p.seo, ogImage: null, noindex: true } } as unknown as PublishedPageDoc;
  return JSON.parse(JSON.stringify({ meta, data: p.datos(media) }));
}

export function ajustesMuestra(): GlobalSettings {
  return JSON.parse(JSON.stringify({ ...EMPTY_SETTINGS, ...ajustes2027(media), site: { ...EMPTY_SETTINGS.site, siteName: "KINEMO", homeSlug: "inicio" } }));
}
