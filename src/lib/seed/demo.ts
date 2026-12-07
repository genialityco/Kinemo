"use client";

import { doc, getDoc, getDocFromServer, serverTimestamp, setDoc, type Firestore } from "firebase/firestore";
import type { FirebaseStorage } from "firebase/storage";
import { SETTINGS_KEYS } from "@/lib/model/settings";
import { saveTemplate } from "@/lib/services/library";
import { getMedia, toMediaRef, uploadMedia, type MediaScope } from "@/lib/services/media";
import { createPage, isSlugAvailable, publishPage, type Actor } from "@/lib/services/pages";
import { publishSettings, saveSettingsDraft } from "@/lib/services/settings";
import { DEMO_SLUG, SITE_PAGES, demoSettings, templates, type MediaMap } from "./content";
import { restyleValue, rodaTheme } from "./restyle";

export { DEMO_SLUG };
export const DEMO_PAGE_ID = DEMO_SLUG;

type SeedReport = { created: string[]; skipped: string[]; warnings: string[]; publishedSlug: string | null };

type Spec = { asset: string; alt: string; ext?: string; dir?: string; concept?: boolean };

const SPECS: Spec[] = [
  { asset: "hero-balotas", alt: "Balotas de bingo de colores" },
  { asset: "hero-fondo", alt: "Grupo de personas celebrando" },
  { asset: "carton-imagenes-mini", alt: "Miniatura del cartón con imágenes" },
  { asset: "carton-palabras-mini", alt: "Miniatura del cartón con palabras" },
  { asset: "carton-numeros-mini", alt: "Miniatura del cartón con números" },
  { asset: "carton-mezclado-mini", alt: "Miniatura del cartón mezclado" },
  { asset: "carton-pistas-mini", alt: "Miniatura del cartón con pistas" },
  { asset: "carton-imagenes", alt: "Cartón de bingo con ilustraciones" },
  { asset: "carton-pistas", alt: "Cartón de bingo con pistas y una pregunta de química" },
  { asset: "carton-numeros", alt: "Cartón de bingo con números" },
  { asset: "carton-mezclado", alt: "Cartón de bingo con números y emojis" },
  { asset: "presentes-fondo", alt: "Amigos celebrando en un evento" },
  { asset: "servicio-escenarios", alt: "Estudio de grabación con pantalla verde" },
  { asset: "servicio-animacion", alt: "Presentador de eventos con micrófono" },
  { asset: "servicio-produccion", alt: "Operador en una estación de producción" },
  { asset: "logo-kinemo", alt: "Logo de Kinemo", ext: "png" },
  { asset: "logo-kinemo-blanco", alt: "Logo de Kinemo en color crema", ext: "png" },
  { asset: "favicon-kinemo", alt: "Isotipo de Kinemo", ext: "png" },
  // Colección 2027 (brochure Geniality). Imágenes de referencia: se marcan como conceptuales
  // hasta contar con fotografía real de cada experiencia.
  ...([
    ["exp-robot-pintor", "Brazo robótico dibujando el retrato de un asistente"],
    ["exp-photobooth-ia", "Photobooth IA móvil en un evento"],
    ["exp-photo-wall", "Escena del Photo Wall interactivo en una tablet y un celular"],
    ["exp-photo-wall-tematicas", "Temáticas ilustradas del Photo Wall"],
    ["exp-oblea", "Foto impresa en una oblea comestible"],
    ["exp-mininovelas", "Pantalla con una escena de mininovela con IA"],
    ["exp-minitejo", "Cancha de minitejo con mecha digital"],
    ["exp-cadena-humana", "Cadena humana frente a un tótem interactivo"],
    ["exp-cadena-escenario", "Auditorio participando en una dinámica en pantalla"],
    ["exp-arena", "Asistentes jugando con el celular frente a una pantalla"],
    ["exp-arena-celular", "Celular usado como control de un juego en pantalla"],
    ["exp-arena-pulso", "Juego El pulso en la arena"],
    ["exp-arena-cero", "Juego Suelta en el cero en la arena"],
    ["exp-arena-sin-soltar", "Juego Sin soltar en la arena"],
    ["exp-arena-apunta", "Juego Apunta y suelta en la arena"],
    ["exp-arena-reaccion", "Juego Reacción en la arena"],
    ["exp-arena-barco", "Juego del barco con vela empujado por soplo"],
    ["exp-totems", "Tótems touch interactivos en un congreso"],
    ["exp-totem-lucky-grab", "Juego Lucky Grab en un tótem táctil"],
    ["exp-totem-tuberias", "Juego Laberinto de tuberías en un tótem táctil"],
    ["exp-totem-reaccion", "Juego Reacción en un tótem táctil"],
    ["exp-totem-concentrese", "Juego Concéntrese en un tótem táctil"],
    ["exp-totem-javier", "Juego ¿Dónde está Javier? en un tótem táctil"],
    ["exp-medusas", "Medusas de luz suspendidas sobre un evento"],
  ] as const).map(([asset, alt]) => ({ asset, alt, dir: "kinemo", concept: true })),
];

const HERO_VIDEO_ID = "6ABBzi89xfMMfFbER2X2";

const LOGOS = new Set<string>(["logo-kinemo", "logo-kinemo-blanco", "favicon-kinemo"]);

/**
 * Inicializa la demostración sin sobrescribir nada: cada recurso se crea solo si no existe.
 */
export async function runDemoSeed(db: Firestore, storage: FirebaseStorage, actor: Actor, log: (msg: string) => void = () => {}): Promise<SeedReport> {
  const report: SeedReport = { created: [], skipped: [], warnings: [], publishedSlug: null };
  const media: MediaMap = {};

  // 1. Multimedia en Firebase Storage
  for (const { asset, alt, ext = "jpg", dir = "bingos", concept } of SPECS) {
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
    const response = await fetch(`/${dir}/${filename}`);
    if (!response.ok) throw new Error(`No se pudo cargar ${filename} (HTTP ${response.status}).`);
    const blob = await response.blob();
    const file = new File([blob], filename, { type: blob.type });
    const target: MediaScope = { scope: "shared", folder: LOGOS.has(asset) ? "logos" : "images" };
    const m = await uploadMedia(db, storage, actor, file, target, {
      id,
      alt,
      displayName: concept ? `Referencia conceptual · ${alt}` : alt,
      tags: concept ? ["kinemo", "coleccion-2027", "referencia-conceptual"] : ["kinemo"],
      onProgress: (p) => log(`Subiendo ${filename}… ${p.percent}%`),
    }).promise;
    media[asset] = toMediaRef(m);
    report.created.push(`media/${id}`);
  }

  // Video de fondo del encabezado de inicio (subido a la biblioteca: shared/videos/<id>/fondo-kinemo.mp4)
  const heroVideo = await getMedia(db, HERO_VIDEO_ID);
  if (heroVideo) media["video-fondo-kinemo"] = toMediaRef(heroVideo);
  else report.warnings.push(`No se encontró el video media/${HERO_VIDEO_ID}; el inicio usará el fondo de color.`);

  // 2. Ajustes globales (borrador + publicado solo si no existían)
  log("Configurando ajustes globales…");
  // El contenido se define con la paleta clara de la marca y se convierte al tema oscuro.
  const base = demoSettings(media);
  const settings = { ...restyleValue(base), site: base.site, theme: rodaTheme(base.theme) };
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
  for (const t of restyleValue(templates(media))) {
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
      data: restyleValue(p.data(media)),
      seo: { title: p.id === DEMO_SLUG ? "Kinemo · Experiencias que nos atraen" : `${p.name} · Kinemo`, description: p.description, ogImage: media[p.ogImage] ?? null, noindex: false },
    });
    const res = await publishPage(db, actor, p.id, { note: "Publicación inicial del sitio Kinemo" });
    report.created.push(`pages/${p.id}`, `publishedPages/${res.slug}`);
    report.publishedSlug = res.slug;
  }
  return report;
}
