"use client";

import { doc, getDoc, getDocFromServer, serverTimestamp, setDoc, type Firestore } from "firebase/firestore";
import type { FirebaseStorage } from "firebase/storage";
import { SETTINGS_KEYS } from "@/lib/model/settings";
import { saveTemplate } from "@/lib/services/library";
import { getMedia, toMediaRef, uploadMedia, type MediaScope } from "@/lib/services/media";
import { createPage, isSlugAvailable, publishPage, type Actor } from "@/lib/services/pages";
import { publishSettings, saveSettingsDraft } from "@/lib/services/settings";
import { DEMO_DESCRIPTION, DEMO_NAME, DEMO_SLUG, demoPage, demoSettings, templates, type MediaMap } from "./content";

export { DEMO_SLUG };
export const DEMO_PAGE_ID = DEMO_SLUG;

type SeedReport = { created: string[]; skipped: string[]; warnings: string[]; publishedSlug: string | null };

const SPECS = [
  ["hero-bingo", "Bingo mnet con balotas de colores"],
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
  ["logo-magnetic", "Logo de Magnetic"],
  ["logo-kinemo", "Logo de Kinemo", "png"],
] as const;

const LOGOS = new Set<string>(["logo-magnetic", "logo-kinemo"]);

/**
 * Inicializa la demostración sin sobrescribir nada: cada recurso se crea solo si no existe.
 */
export async function runDemoSeed(db: Firestore, storage: FirebaseStorage, actor: Actor, log: (msg: string) => void = () => {}): Promise<SeedReport> {
  const report: SeedReport = { created: [], skipped: [], warnings: [], publishedSlug: null };
  const media: MediaMap = {};

  // 1. Multimedia en Firebase Storage
  for (const [asset, alt, ext = "jpg"] of SPECS as readonly (readonly [string, string, string?])[]) {
    const id = `bingos-${asset}`;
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

  // 5. Página demo + publicación
  const page = await getDocFromServer(doc(db, "pages", DEMO_PAGE_ID));
  if (page.exists()) {
    report.skipped.push(`pages/${DEMO_PAGE_ID}`);
  } else if (!(await isSlugAvailable(db, DEMO_SLUG))) {
    report.warnings.push(`El slug /${DEMO_SLUG} ya está en uso; no se creó la página demo.`);
  } else {
    log("Creando y publicando la página demo…");
    await createPage(db, actor, {
      id: DEMO_PAGE_ID,
      name: DEMO_NAME,
      slug: DEMO_SLUG,
      data: demoPage(media),
      seo: {
        title: `${DEMO_NAME} · Magnetic`,
        description: DEMO_DESCRIPTION,
        ogImage: media["hero-bingo"] ?? null,
        noindex: false,
      },
    });
    const res = await publishPage(db, actor, DEMO_PAGE_ID, { note: "Publicación inicial de demostración" });
    report.created.push(`pages/${DEMO_PAGE_ID}`, `publishedPages/${res.slug}`);
    report.publishedSlug = res.slug;
  }
  return report;
}
