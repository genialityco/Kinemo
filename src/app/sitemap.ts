import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { loadPublicSettings, loadPublishedPage } from "@/lib/public/load";
import { PAGINAS_2027 } from "@/lib/seed/textos-2027";
import { SITIO } from "@/lib/sitio";

/** Solo las páginas de KINEMO que están publicadas y que Google puede mostrar. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const { homeSlug } = (await loadPublicSettings()).site;
  const paginas = await Promise.all(PAGINAS_2027.map(async ({ slug }) => ({ slug, pagina: await loadPublishedPage(slug) })));
  return paginas
    .filter(({ pagina }) => pagina && !pagina.meta.seo.noindex)
    .map(({ slug }) => ({ url: slug === homeSlug ? `${SITIO}/` : `${SITIO}/${slug}`, changeFrequency: "monthly", priority: slug === homeSlug ? 1 : 0.7 }));
}
