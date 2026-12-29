"use client";

import { collection, getDocsFromServer, query, where, type Firestore } from "firebase/firestore";
import type { FirebaseStorage } from "firebase/storage";
import { getMedia, toMediaRef, uploadMedia } from "@/lib/services/media";
import type { GlobalSettings } from "@/lib/model/settings";
import { createManualVersion, createPage, getPage, loadDraft, saveDraft, updatePageMeta, type Actor } from "@/lib/services/pages";
import { loadSettings, saveSettingsDraft } from "@/lib/services/settings";
import type { MediaMap } from "./content";
import { ajustes2027, IDENTIDAD, IMAGEN_COMPARTIR, IMAGENES_2027, PAGINAS_2027 } from "./textos-2027";

export type Informe2027 = { cargadas: string[]; creadas: string[]; iguales: string[]; ajustes: string[]; copiaAjustes: Partial<GlobalSettings> | null };
const NOTA = "Copia del borrador anterior a los textos 2027";

/**
 * Deja los textos y la identidad 2027 como borrador, página por página.
 * - Antes de cambiar un borrador guarda una versión con lo que había (Historial de versiones).
 * - No publica, no borra y no toca `publishedPages` ni `globalSettings`: los visitantes no ven ningún cambio.
 * - Si una página ya tiene la identidad 2027, se salta: así no se pierden los cambios hechos a mano.
 */
export async function cargarTextos2027(db: Firestore, storage: FirebaseStorage, actor: Actor, log: (msg: string) => void = () => {}): Promise<Informe2027> {
  const informe: Informe2027 = { cargadas: [], creadas: [], iguales: [], ajustes: [], copiaAjustes: null };

  // 1. Imágenes: las que ya están en la biblioteca se reutilizan.
  const media: MediaMap = {};
  for (const { id, ruta, alt, referencia } of IMAGENES_2027) {
    const existente = await getMedia(db, `kinemo-${id}`);
    if (existente) { media[id] = toMediaRef(existente); continue; }
    log(`Subiendo imágenes: ${id}…`);
    const r = await fetch(ruta);
    if (!r.ok) throw new Error(`No se pudo leer la imagen ${ruta} (HTTP ${r.status}).`);
    const blob = await r.blob();
    const subida = await uploadMedia(db, storage, actor, new File([blob], ruta.split("/").pop()!, { type: blob.type }), { scope: "shared", folder: "images" }, {
      id: `kinemo-${id}`, alt, displayName: referencia ? `Imagen de referencia · ${id}` : alt, tags: referencia ? ["kinemo", "referencia-conceptual"] : ["kinemo"],
    }).promise;
    media[id] = toMediaRef(subida);
  }

  // 2. Páginas: se buscan por su dirección, que no cambia.
  for (const p of PAGINAS_2027) {
    log(`Preparando «${p.nombre}»…`);
    const seo = { ...p.seo, ogImage: media[IMAGEN_COMPARTIR] ?? null, noindex: false };
    const encontrada = (await getDocsFromServer(query(collection(db, "pages"), where("slug", "==", p.slug)))).docs[0];
    if (!encontrada) {
      await createPage(db, actor, { name: p.nombre, slug: p.slug, data: p.datos(media), seo });
      informe.creadas.push(p.nombre);
      continue;
    }
    const borrador = await loadDraft(db, encontrada.id);
    if ((borrador.data.root as { props?: { identidad?: string } })?.props?.identidad === IDENTIDAD) { informe.iguales.push(p.nombre); continue; }
    const pagina = await getPage(db, encontrada.id);
    await createManualVersion(db, actor, encontrada.id, NOTA);
    // Con la revisión leída arriba: si alguien está editando a la vez, se detiene en vez de pisarle el trabajo.
    await saveDraft(db, actor, encontrada.id, p.datos(media), borrador.revision);
    await updatePageMeta(db, actor, encontrada.id, { name: p.nombre, seo: { ...pagina?.seo, ...seo, noindex: pagina?.seo?.noindex ?? false } });
    informe.cargadas.push(p.nombre);
  }

  // 3. Menú y pie: solo el borrador; se publican desde Ajustes. No tienen historial de versiones, así que
  //    si el borrador tenía cambios sin publicar se devuelve una copia para que el panel la descargue.
  log("Preparando el menú y el pie de página…");
  const [{ settings: antes }, { settings: publicos }] = await Promise.all([loadSettings(db, "drafts"), loadSettings(db, "published")]);
  const nuevos = ajustes2027(media, antes);
  const yaEstan = { navbar: antes.navbar.buttons.some((b) => b.label === nuevos.navbar.buttons[0].label), footer: antes.footer.legalLinks.some((l) => l.href === nuevos.footer.legalLinks[0].href) };
  for (const clave of ["navbar", "footer"] as const) {
    if (yaEstan[clave]) continue;
    if (JSON.stringify(antes[clave]) !== JSON.stringify(publicos[clave])) informe.copiaAjustes = { ...informe.copiaAjustes, [clave]: antes[clave] };
    await saveSettingsDraft(db, actor, clave, nuevos[clave]);
    informe.ajustes.push(clave);
  }
  return informe;
}
