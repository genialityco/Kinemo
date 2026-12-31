import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { RulesTestEnvironment } from "@firebase/rules-unit-testing";
import { collection, getDocs } from "firebase/firestore";
import { createPage, listPages, listVersions, loadDraft, loadPublishedWithClient, loadVersion, publishPage, saveDraft } from "@/lib/services/pages";
import { loadSettings, publishSettings, saveSettingsDraft } from "@/lib/services/settings";
import { cargarTextos2027 } from "@/lib/seed/cargar-2027";
import { demoSettings, SITE_PAGES } from "@/lib/seed/content";
import { IMAGENES_2027, PAGINAS_2027 } from "@/lib/seed/textos-2027";
import { createEnv, fsOf, stOf, UID } from "../rules/helpers";

/** El botón «Cargar textos 2027 como borrador», con las reglas de seguridad activas. */
let env: RulesTestEnvironment;
const admin = { uid: UID.admin, email: "admin@test.local" };

beforeAll(async () => {
  env = await createEnv();
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (c) => {
    for (const { id, ruta } of IMAGENES_2027)
      await c.firestore().doc(`media/kinemo-${id}`).set({ uploadedBy: UID.admin, path: `shared/images/${id}`, url: `https://ejemplo.test${ruta}`, mime: "image/jpeg", size: 10, kind: "image" });
  });
});
afterAll(async () => { await env?.cleanup(); });

const publico = async () => {
  const db = fsOf(env, "admin");
  const [paginas, ajustes] = await Promise.all([getDocs(collection(db, "publishedPages")), getDocs(collection(db, "globalSettings"))]);
  return JSON.stringify([...paginas.docs, ...ajustes.docs].map((d) => [d.ref.path, d.data()]));
};

describe("cargar textos 2027", () => {
  it("guarda copia, cambia solo los borradores y no pisa lo que ya se editó", async () => {
    const db = fsOf(env, "admin"), storage = stOf(env, "admin");
    // Así está hoy el sitio: páginas anteriores publicadas (menos una) y una página ajena a KINEMO.
    const anteriores = SITE_PAGES.filter((p) => p.slug !== "medusas-de-luz");
    for (const p of anteriores) {
      await createPage(db, admin, { id: p.id, name: p.name, slug: p.slug, data: p.data({}), seo: { title: "Título anterior" } });
      await publishPage(db, admin, p.id);
    }
    const ajena = await createPage(db, admin, { name: "Otra", slug: "otra" });
    const s = demoSettings({});
    for (const k of ["navbar", "footer", "site"] as const) { await saveSettingsDraft(db, admin, k, s[k]); await publishSettings(db, admin, k); }
    const antes = await publico(), borradorAntes = (await loadDraft(db, "bingo")).data;

    const r = await cargarTextos2027(db, storage, admin);
    expect(r.creadas).toEqual(["Medusas de luz"]);
    expect(r.cargadas).toHaveLength(PAGINAS_2027.length - 1);
    expect(r.ajustes).toEqual(["navbar", "footer"]);

    // Lo que ven los visitantes es exactamente lo mismo.
    expect(await publico()).toBe(antes);
    // La copia es el borrador que había.
    const copia = (await listVersions(db, "bingo")).find((v) => v.kind === "manual")!;
    expect((await loadVersion(db, "bingo", copia.id)).data).toEqual(borradorAntes);
    // Las direcciones no cambian y no se toca nada más.
    const paginas = await listPages(db);
    expect(paginas.map((p) => p.slug).sort()).toEqual([...anteriores.map((p) => p.slug), "medusas-de-luz", "otra"].sort());
    expect((await loadDraft(db, ajena)).revision).toBe(1);
    expect((await loadDraft(db, "eventos")).revision).toBe(1);
    expect((await loadSettings(db, "drafts")).settings.navbar.buttons[0].label).toBe("Cuéntenos la fecha");

    // Un cambio hecho a mano sobrevive a una segunda pulsación.
    const d = await loadDraft(db, "bingo");
    const editado = JSON.parse(JSON.stringify(d.data).replace("Bingo para eventos", "Bingo de fin de año"));
    await saveDraft(db, admin, "bingo", editado, d.revision);
    const r2 = await cargarTextos2027(db, storage, admin);
    expect(r2).toEqual({ cargadas: [], creadas: [], iguales: PAGINAS_2027.map((p) => p.nombre), ajustes: [], copiaAjustes: null });
    expect(JSON.stringify((await loadDraft(db, "bingo")).data)).toContain("Bingo de fin de año");

    // Todas se pueden publicar.
    for (const p of (await listPages(db)).filter((x) => PAGINAS_2027.some((y) => y.slug === x.slug))) await publishPage(db, admin, p.id);
    expect(JSON.stringify((await loadPublishedWithClient(db, "inicio"))!.data)).toContain("Lo que se vive con el cuerpo no se olvida");
  }, 60_000);
});
