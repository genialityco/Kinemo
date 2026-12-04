"use client";

import { doc, getDoc, getDocFromServer, serverTimestamp, setDoc, type Firestore } from "firebase/firestore";
import type { FirebaseStorage } from "firebase/storage";
import { SETTINGS_KEYS } from "@/lib/model/settings";
import { saveTemplate } from "@/lib/services/library";
import { getMedia, toMediaRef, uploadMedia, type MediaScope } from "@/lib/services/media";
import { createPage, isSlugAvailable, publishPage, type Actor } from "@/lib/services/pages";
import { publishSettings, saveSettingsDraft } from "@/lib/services/settings";
import { DEMO_SLUG, SITE_PAGES, demoSettings, templates, type MediaMap } from "./content";

export { DEMO_SLUG };
export const DEMO_PAGE_ID = DEMO_SLUG;

type SeedReport = { created: string[]; skipped: string[]; warnings: string[]; publishedSlug: string | null };

const SPECS = [
  ["hero-balotas", "Balotas de bingo de colores"],
  ["hero-fondo", "Grupo de personas celebrando"],
  ["carton-imagenes-mini", "Miniatura del cartón con imágenes"],
  ["carton-palabras-mini", "Miniatura del cartón con palabras"],
  ["carton-numeros-mini", "Miniatura del cartón con números"],
  ["carton-mezclado-mini", "Miniatura del cartón mezclado"],
  ["carton-pistas-mini", "Miniatura del cartón con pistas"],
  ["carton-imagenes", "Cartón de bingo con ilustraciones"],
  ["carton-pistas", "Cartón de bingo con pistas y una pregunta de química"],
  ["carton-numeros", "Cartón de bingo con números"],
  ["carton-mezclado", "Cartón de bingo con números y emojis"],
  ["presentes-fondo", "Amigos celebrando en un evento"],
  ["servicio-escenarios", "Estudio de grabación con pantalla verde"],
  ["servicio-animacion", "Presentador de eventos con micrófono"],
  ["servicio-produccion", "Operador en una estación de producción"],
  ["logo-kinemo", "Logo de Kinemo", "png"],
  ["logo-kinemo-blanco", "Logo de Kinemo en color crema", "png"],
] as const;

const LOGOS = new Set<string>(["logo-kinemo", "logo-kinemo-blanco"]);

/**
 * Inicializa la demostración sin sobrescribir nada: cada recurso se crea solo si no existe.
 */
export async function runDemoSeed(db: Firestore, storage: FirebaseStorage, actor: Actor, log: (msg: string) => void = () => {}): Promise<SeedReport> {
  const report: SeedReport = { created: [], skipped: [], warnings: [], publishedSlug: null };
  const media: MediaMap = {};

  // 1. Multimedia en Firebase Storage
  for (const [asset, alt, ext = "jpg"] of SPECS as readonly (readonly [string, string, string?])[]) {
    // Prefijo propio: las versiones con la marca Kinemo no chocan con medios anteriores.
    const id = `kinemo-${asset}`;
    const existing = await getMedia(db, id);
    if (existing) {
      media[asset] = toMediaRef(existing);
      report.skipped.push(`media/${id}`);
      continue;
    }
    const filename = `${asset}.${ext}`;
    log(`Cargando ${filename}…`);
    const response = await fetch(`/bingos/${filename}`);
    if (!response.ok) throw new Error(`No se pudo cargar ${filename} (HTTP ${response.status}).`);
    const blob = await response.blob();
    const file = new File([blob], filename, { type: blob.type });
    const target: MediaScope = { scope: "shared", folder: LOGOS.has(asset) ? "logos" : "images" };
    const m = await uploadMedia(db, storage, actor, file, target, {
      id,
      alt,
      displayName: alt,
      tags: ["magnetic", "bingo"],
      onProgress: (p) => log(`Subiendo ${filename}… ${p.percent}%`),
    }).promise;
    media[asset] = toMediaRef(m);
    report.created.push(`media/${id}`);
  }

  // 2. Ajustes globales (borrador + publicado solo si no existían)
  log("Configurando ajustes globales…");
  const settings = demoSettings(media);
  for (const key of SETTINGS_KEYS) {
    const draft = await getDocFromServer(doc(db, "globalSettingsDrafts", key));
    const pub = await getDocFromServer(doc(db, "globalSettings", key));
    if (draft.exists() || pub.exists()) {
      report.skipped.push(`globalSettings/${key}`);
      continue;
    }
    await saveSettingsDraft(db, actor, key, settings[key]);
    await publishSettings(db, actor, key);
    report.created.push(`globalSettings/${key}`);
  }

  // 3. Permisos por defecto
  const perms = await getDoc(doc(db, "config", "permissions"));
  if (!perms.exists()) {
    await setDoc(doc(db, "config", "permissions"), { editorsCanPublish: false, updatedAt: serverTimestamp(), updatedBy: actor.uid });
    report.created.push("config/permissions");
  }

  // 4. Plantillas base
  log("Creando plantillas…");
  for (const t of templates(media)) {
    const exists = await getDocFromServer(doc(db, "templates", t.id));
    if (exists.exists()) {
      report.skipped.push(`templates/${t.id}`);
      continue;
    }
    await saveTemplate(db, actor, { ...t, builtIn: true });
    report.created.push(`templates/${t.id}`);
  }

  // 5. Páginas del sitio + publicación
  for (const p of SITE_PAGES) {
    const existing = await getDocFromServer(doc(db, "pages", p.id));
    if (existing.exists()) {
      report.skipped.push(`pages/${p.id}`);
      continue;
    }
    if (!(await isSlugAvailable(db, p.slug))) {
      report.warnings.push(`El slug /${p.slug} ya está en uso; no se creó la página «${p.name}».`);
      continue;
    }
    log(`Creando y publicando «${p.name}»…`);
    await createPage(db, actor, {
      id: p.id,
      name: p.name,
      slug: p.slug,
      data: p.data(media),
      seo: { title: p.id === DEMO_SLUG ? "Kinemo · Experiencias que nos atraen" : `${p.name} · Kinemo`, description: p.description, ogImage: media[p.ogImage] ?? null, noindex: false },
    });
    const res = await publishPage(db, actor, p.id, { note: "Publicación inicial del sitio Kinemo" });
    report.created.push(`pages/${p.id}`, `publishedPages/${res.slug}`);
    report.publishedSlug = res.slug;
  }
  return report;
}
