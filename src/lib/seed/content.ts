import type { GlobalSettings, NavLink } from "@/lib/model/settings";
import { EMPTY_SETTINGS } from "@/lib/model/settings";
import type { MediaRef, PageData } from "@/lib/model/types";
import { newBlockId, type ComponentNode } from "@/lib/serialization/page-data";
import type { Background, ResponsiveBox } from "@/builder/styles/types";
import type { BlockType } from "@/builder/schema";
import type { PageLayoutOverrides } from "@/builder/site/LandingShell";

/** Página principal del sitio (se sirve en "/"). */
export const DEMO_SLUG = "inicio";
export const DEMO_NAME = "Kinemo";
/** Metadescripción de inicio (criterios de marca y SEO). */
export const DEMO_DESCRIPTION =
  "Bingos, juegos, dinámicas y activaciones para empresas, colegios y familias. Experiencias presenciales, virtuales e híbridas diseñadas y operadas por Geniality.";
/** Metatítulo de inicio. */
export const DEMO_SEO_TITLE = "KINEMO | Juegos y activaciones para eventos presenciales y virtuales";

// ---------------------------------------------------------------------------------------
// Identidad (brief de dirección de arte)
// ---------------------------------------------------------------------------------------
const INK = "#11172D"; // Azul tinta · base
const ORANGE = "#F49A32"; // Naranja KINEMO · base
const IVORY = "#F4F0E7"; // Marfil · base
const LAVENDER = "#B9A8D5"; // Juegos y concursos
const SAGE = "#A8BDAA"; // Dinámicas y activaciones
const CORAL = "#E99A88"; // Experiencias presenciales
const BUTTER = "#F3D98B"; // Acentos y avisos
const SKY = "#A9C7D8"; // Producción de eventos
const INK_SOFT = "#1E2642";
const MUTED = "#4A5168";
const PAPER = "#FBF9F4";
const LINE = "#DDD6C6";

const WHATSAPP = "https://wa.me/573017036890";
const WHATSAPP_CONTACTO = "https://wa.me/573002162757";
const CONTENT_WIDTH = "1200px";
const FEB_2027 = "Disponible desde febrero de 2027";

export type MediaMap = Record<string, MediaRef | null>;
type Props = Record<string, unknown>;

// ---------------------------------------------------------------------------------------
// Bloques
// ---------------------------------------------------------------------------------------
export const n = (type: BlockType, props: Props): ComponentNode => ({ type, props: { id: newBlockId(type), ...props } });
export const heading = (text: string, level: "h1" | "h2" | "h3" = "h2", extra: Props = {}) =>
  n("Heading", { text, level, layout: {}, appearance: { fontFamily: "secondary" }, ...extra });
/** Etiqueta pequeña en mayúsculas. En fondos claros va en tinta (el naranja no da contraste). */
export const eyebrow = (text: string, color: string = INK) =>
  n("Subtitle", { text, layout: { desktop: { fontSize: "13px" } }, appearance: { color, letterSpacing: ".16em" } });
export const paragraph = (text: string, extra: Props = {}) => n("Paragraph", { text, layout: { desktop: { maxWidth: "680px" } }, appearance: {}, ...extra });
const lead = (text: string, color?: string) =>
  paragraph(text, { layout: { desktop: { maxWidth: "640px", fontSize: "clamp(19px, 1.7vw, 23px)", lineHeight: "1.45" } }, appearance: color ? { color } : {} });
export const button = (label: string, href: string, extra: Props = {}) =>
  n("Button", { label, href, variant: "primary", newTab: href.startsWith("http"), icon: "", iconPosition: "right", layout: {}, appearance: {}, ...extra });
export const buttons = (items: ComponentNode[]) =>
  n("Row", { content: items, layout: { desktop: { gap: "12px", wrap: true }, mobile: { direction: "column", gap: "10px" } }, appearance: {} });
const section = (content: ComponentNode[], extra: Props = {}) =>
  n("Section", { content, contained: true, tag: "section", background: { type: "none" }, layout: {}, appearance: {}, ...extra });
export const column = (content: ComponentNode[], layout: ResponsiveBox = {}, extra: Props = {}) =>
  n("Column", { content, layout: { desktop: { gap: "20px", ...layout.desktop }, mobile: { gap: "16px", ...layout.mobile }, ...(layout.tablet ? { tablet: layout.tablet } : {}) }, appearance: {}, ...extra });
export const row = (content: ComponentNode[], gap = "clamp(32px, 5vw, 80px)", align = "center") =>
  n("Row", { content, layout: { desktop: { direction: "row", wrap: false, gap, alignItems: align }, tablet: { gap: "28px" }, mobile: { direction: "column", gap: "28px" } }, appearance: {} });
export const grid = (content: ComponentNode[], layout: ResponsiveBox) => n("Grid", { content, layout, appearance: {} });
export const image = (m: MediaMap, id: string, extra: Props = {}) =>
  n("Image", { image: m[id] ?? null, alt: "", caption: "", fit: "cover", aspectRatio: "auto", radius: "4px", href: "", newTab: false, priority: false, layout: {}, appearance: {}, ...extra });
export const list = (items: string[]) =>
  n("List", { items: items.map((text) => ({ text })), style: "bullet", icon: "", iconColor: "", layout: {}, appearance: {} });
const badge = (text: string) =>
  n("Paragraph", {
    text,
    layout: { desktop: { width: "fit-content", fontSize: "14px", lineHeight: "1.2", padding: { top: "8px", bottom: "8px", left: "14px", right: "14px" } } },
    appearance: { background: BUTTER, color: INK, fontWeight: "600", border: { radius: "999px" } },
  });
export const navLink = (id: string, label: string, href: string, children: NavLink["children"] = []): NavLink => ({ id, label, href, highlight: false, newTab: false, children });

type Card = { icon?: string; title: string; text: string; image?: string; linkLabel?: string; href?: string; background?: string };
type CardOpts = { columns?: number; transparent?: boolean; dark?: boolean; mobileColumns?: number };
export function cards(m: MediaMap, items: Card[], opts: CardOpts = {}) {
  const columns = opts.columns ?? 3;
  return n("Cards", {
    items: items.map((c) => ({
      image: c.image ? (m[c.image] ?? null) : null,
      icon: c.image ? "" : (c.icon ?? ""),
      title: c.title,
      text: c.text,
      linkLabel: c.linkLabel ?? "",
      href: c.href ?? "",
      ...(c.background ? { background: c.background } : {}),
    })),
    show: ["image", "icon"],
    iconSize: 24,
    iconBackground: true,
    contentAlign: "left",
    linkStyle: "link",
    transparent: !!opts.transparent,
    colors: opts.dark
      ? { background: INK_SOFT, border: "rgba(244,240,231,.14)", title: IVORY, text: "rgba(244,240,231,.8)", link: ORANGE, iconBackground: ORANGE, iconColor: INK }
      : { background: PAPER, border: LINE, title: INK, text: MUTED, link: INK, iconBackground: INK, iconColor: ORANGE },
    layout: { desktop: { columns, gap: "24px" }, tablet: { columns: Math.min(columns, 2) }, mobile: { columns: opts.mobileColumns ?? 1 } },
    appearance: {},
  });
}

// Fondos
const bg = (color: string) => ({ type: "color", color });
const ivoryBg = bg(IVORY);
const paperBg = bg(PAPER);
const inkBg = bg(INK);
const onInk = { color: IVORY, background: INK };
const imageBackground = (m: MediaMap, id: string, extra: Partial<Background> = {}): Background => ({ type: "image", image: m[id] ?? null, ...extra });
const inkOverlay = (opacity = 0.74) => ({ enabled: true, color: INK, opacity });
/** Video de Storage como fondo, con el color como respaldo mientras carga (o si falta el video). */
const videoBackground = (m: MediaMap, id: string | undefined, color: string): Background => {
  const media = id ? m[id] : null;
  if (!media) return bg(color) as Background;
  return { type: "video", color, video: { source: "storage", media }, fit: "cover", overlay: inkOverlay(0.6) };
};

function page(title: string, content: ComponentNode[]): PageData {
  const props: PageLayoutOverrides = { title, navbar: "global", sidebar: "global", footer: "global" };
  return { root: { props }, content };
}

/**
 * Encabezado editorial: texto a la izquierda e imagen protagonista a la derecha.
 * Todas las páginas arrancan con el ancla #inicio (los acabados de landing.css dependen de ella).
 */
function splitHero(m: MediaMap, opts: {
  eyebrow: string; title: string; lead?: string; text?: string; image: string; alt: string; aspect?: string;
  actions?: ComponentNode[]; extra?: ComponentNode[]; background?: string; color?: string;
  /** Id del video en el MediaMap: si existe, reemplaza el color de fondo por el video. */
  video?: string;
}) {
  const color = opts.color ?? INK;
  const dark = color !== INK;
  return section([
    row([
      column([
        eyebrow(opts.eyebrow, dark ? ORANGE : INK),
        heading(opts.title, "h1"),
        ...(opts.lead ? [lead(opts.lead, dark ? ORANGE : undefined)] : []),
        ...(opts.text ? [paragraph(opts.text, { appearance: { color: dark ? "rgba(244,240,231,.84)" : MUTED } })] : []),
        ...(opts.extra ?? []),
        ...(opts.actions?.length ? [buttons(opts.actions)] : []),
      ], { desktop: { width: "54%", gap: "22px" } }),
      column([
        image(m, opts.image, { alt: opts.alt, aspectRatio: opts.aspect ?? "4/5", priority: true }),
      ], { desktop: { width: "46%" } }),
    ], "clamp(32px, 6vw, 96px)"),
  ], {
    background: videoBackground(m, opts.video, opts.background ?? IVORY),
    appearance: { anchorId: "inicio", color },
    layout: { desktop: { padding: { top: "clamp(48px, 7vw, 104px)", bottom: "clamp(56px, 7vw, 104px)" } }, mobile: { padding: { top: "36px", bottom: "48px" } } },
  });
}

/** Encabezado con foto de fondo (páginas existentes: bingo, bingos especiales, photobooth). */
function photoHero(m: MediaMap, opts: { image: string; eyebrow?: string; title: string; text?: string; actions?: ComponentNode[]; y?: number }) {
  return section([
    n("HeroImage", {
      ariaLabel: opts.title,
      background: imageBackground(m, opts.image, { position: { desktop: { x: 50, y: opts.y ?? 40 } }, overlay: inkOverlay() }),
      contentPosition: { desktop: { h: "start", v: "center", maxWidth: "780px", textAlign: "left", gap: "22px" }, mobile: { h: "start", textAlign: "left", gap: "16px" } },
      content: [
        ...(opts.eyebrow ? [eyebrow(opts.eyebrow, ORANGE)] : []),
        heading(opts.title, "h1"),
        ...(opts.text ? [paragraph(opts.text, { layout: { desktop: { maxWidth: "620px", fontSize: "clamp(18px, 1.6vw, 21px)" } }, appearance: { color: "rgba(244,240,231,.86)" } })] : []),
        ...(opts.actions?.length ? [buttons(opts.actions)] : []),
      ],
      layout: { desktop: { minHeight: "clamp(440px, 58vh, 600px)" }, tablet: { minHeight: "440px" }, mobile: { minHeight: "400px" } },
      appearance: { color: IVORY },
    }),
  ], {
    contained: false,
    layout: { desktop: { padding: { top: "0px", right: "0px", bottom: "0px", left: "0px" } } },
    appearance: { anchorId: "inicio", background: INK },
  });
}

/** Cierre comercial común a todas las páginas. */
function closing(title = "¿Qué momento quieres activar?", text = "Cuéntanos sobre tu evento y diseñemos una experiencia para tu público.") {
  return section([
    row([
      column([
        eyebrow("Hablemos", ORANGE),
        heading(title),
        lead(text, "rgba(244,240,231,.86)"),
      ], { desktop: { width: "58%" } }),
      column([
        buttons([
          button("Hablemos de tu evento", "/contacto"),
          button("WhatsApp +57 301 703 6890", WHATSAPP, { variant: "outline", icon: "whatsapp", iconPosition: "left" }),
        ]),
      ], { desktop: { width: "42%" } }),
    ]),
  ], {
    background: inkBg,
    appearance: { anchorId: "contacto", ...onInk },
    layout: { desktop: { padding: { top: "88px", bottom: "92px" } }, mobile: { padding: { top: "56px", bottom: "60px" } } },
  });
}

// ---------------------------------------------------------------------------------------
// Catálogo: familias y experiencias
// ---------------------------------------------------------------------------------------
type FamilyId = "digitales" | "presenciales" | "dinamicas" | "eventos";
/** `title` es el H1 de la página de la familia (más descriptivo y buscable que el nombre). */
type Family = { id: FamilyId; slug: string; name: string; title: string; short: string; text: string; intro: string; color: string; image: string; alt: string };

export const FAMILIES: Family[] = [
  {
    id: "digitales",
    // Se conserva la URL por SEO aunque la categoría se llame «Juegos y concursos».
    slug: "juegos-y-experiencias-digitales",
    name: "Juegos y concursos",
    title: "Bingos, concursos y juegos para eventos presenciales, virtuales e híbridos",
    short: "Juegos y concursos",
    text: "Bingos, trivias y concursos para jugar en pantalla, desde el celular o con materiales físicos. Ideales para animar reuniones, encuentros empresariales y celebraciones, tanto en sala como a distancia.",
    intro: "Actividades para romper el hielo, animar una celebración o darle energía a una jornada. Creamos bingos, trivias, concursos y juegos que pueden jugarse con cartones impresos, materiales físicos, pantallas o celulares, según el espacio y el tipo de evento.",
    color: LAVENDER,
    image: "exp-arena",
    alt: "Asistentes jugando con su celular frente a una pantalla grande",
  },
  {
    id: "presenciales",
    slug: "experiencias-presenciales",
    name: "Experiencias presenciales",
    title: "Activaciones y experiencias presenciales para eventos",
    short: "Presenciales",
    text: "Photobooths, juegos, retos y experiencias participativas que se viven en el lugar. Creamos momentos para disfrutar, interactuar y llevarse un recuerdo.",
    intro: "Creamos experiencias para vivir en el lugar: juegos, estaciones interactivas, photobooths, retos y actividades participativas. Algunas dejan una foto o un recuerdo; otras convierten el espacio en un punto de encuentro y diversión.",
    color: CORAL,
    image: "exp-photobooth-ia",
    alt: "Asistente posando frente a la pantalla del photobooth IA móvil",
  },
  {
    id: "dinamicas",
    slug: "dinamicas-y-activaciones",
    name: "Dinámicas y activaciones",
    title: "Dinámicas de integración y activaciones para empresas, colegios y familias",
    short: "Dinámicas",
    text: "Activaciones y dinámicas para integrar equipos, celebrar, aprender y fortalecer vínculos. Diseñadas para grupos de empresas, colegios, comunidades y familias.",
    intro: "Diseñamos actividades para que las personas se conozcan, colaboren y participen. Desde juegos rompehielo y retos por equipos hasta concursos, experiencias temáticas y activaciones para celebraciones, capacitaciones y jornadas de integración.",
    color: SAGE,
    image: "exp-medusas",
    alt: "Medusas de luz suspendidas sobre los asistentes de un evento",
  },
  {
    id: "eventos",
    slug: "eventos",
    name: "Producción de eventos",
    title: "Producción de eventos con juegos, dinámicas y activaciones",
    short: "Eventos",
    text: "Producción y operación de experiencias para eventos presenciales, virtuales e híbridos. Integramos juegos, animación, contenidos, montaje y soporte técnico.",
    intro: "",
    color: SKY,
    image: "servicio-escenarios",
    alt: "Estudio de grabación para eventos virtuales",
  },
];
const family = (id: FamilyId) => FAMILIES.find((f) => f.id === id)!;

type Game = { title: string; text: string; image: string };
type Fact = { label: string; value: string };
export type Experience = {
  slug: string;
  name: string;
  family: FamilyId;
  tagline: string;
  image: string;
  alt: string;
  aspect?: string;
  how: string[];
  time: string;
  space?: string;
  takeaway: string;
  moment: string;
  note?: string;
  availability?: string;
  personalization?: string[];
  games?: { title: string; text: string; items: Game[] };
  gallery?: { image: string; alt: string; caption: string };
};

/** Fichas de la colección 2027 (fuente: brochure Geniality · Taller de experiencias). Sin tarifas: pendientes de aprobación. */
export const EXPERIENCES: Experience[] = [
  {
    slug: "robot-pintor",
    name: "Robot pintor / Artista",
    family: "presenciales",
    tagline: "Un brazo robótico retrata a cada asistente, trazo a trazo.",
    image: "exp-robot-pintor",
    alt: "Brazo robótico dibujando el retrato de un asistente en un evento",
    how: [
      "El asistente posa unos segundos y el brazo robótico dibuja su retrato mientras el público ve nacer cada trazo directamente en el lienzo.",
      "Al final, el asistente recibe su retrato pintado por nuestro artista robótico.",
    ],
    time: "3 min",
    space: "1 × 1 m",
    takeaway: "Su retrato, impreso y digital",
    moment: "Homenajes y cena de gala",
  },
  {
    slug: "photobooth-ia-movil",
    name: "Photobooth IA móvil",
    family: "presenciales",
    tagline: "El photobooth que recorre el evento.",
    image: "exp-photobooth-ia",
    alt: "Anfitrión con pantalla interactiva tomando una foto a una asistente",
    how: [
      "Un anfitrión lleva a la espalda una pantalla interactiva gigante, recorre el evento e invita a los asistentes a participar.",
      "Cada asistente escoge uno de los estilos personalizados del evento y posa; la IA transforma la imagen en una foto muy llamativa que llega por QR al instante.",
      "Mientras el anfitrión recorre el evento, la pantalla muestra información del evento y una galería con todas las fotos tomadas.",
    ],
    time: "1 minuto",
    space: "Sin espacio fijo",
    takeaway: "Fotos con IA por QR",
    moment: "Recesos y muestra comercial",
    personalization: ["Estilos de foto personalizados para el evento.", "Opcional: formulario para recolectar datos cuando se descarga la foto."],
  },
  {
    slug: "photo-wall-interactivo",
    name: "Photo Wall interactivo",
    family: "presenciales",
    tagline: "Cada persona es protagonista. Cada fotografía construye un universo. Y al final, todos hacen parte del mismo recuerdo.",
    image: "exp-photo-wall",
    alt: "Asistente recibiendo en su celular la escena del Photo Wall interactivo",
    how: [
      "Cada asistente posa para la foto y ve su personaje animado en pantalla.",
      "Luego entra al mismo universo que el resto de asistentes; la escena completa se entrega como una página interactiva.",
      "Temáticas disponibles: Olimpo, Nave espacial, Viejo Oeste, ¿Dónde está Javier? y Graduación.",
    ],
    time: "1 minuto",
    space: "1 × 1 m + pantalla",
    takeaway: "La escena con todos adentro",
    moment: "Todo el evento · versión festiva o formal",
    availability: FEB_2027,
    gallery: { image: "exp-photo-wall-tematicas", alt: "Escenas ilustradas de las temáticas del Photo Wall", caption: "Algunas de las temáticas: Olimpo, Nave espacial, Viejo Oeste, ¿Dónde está Javier? y Graduación." },
  },
  {
    slug: "cara-impresa-en-oblea",
    name: "Cara impresa en oblea",
    family: "presenciales",
    tagline: "La foto que se come.",
    image: "exp-oblea",
    alt: "Asistentes recibiendo su foto impresa en una oblea",
    aspect: "4/3",
    how: [
      "El asistente se toma una foto y en un minuto la recibe impresa en una oblea con tintas comestibles.",
      "Se la come en el receso o la guarda de recuerdo; el borde puede llevar la identidad visual del evento.",
    ],
    time: "1 min",
    space: "2 × 2 m",
    takeaway: "Oblea con su foto + versión digital",
    moment: "Recesos y stands",
    note: "No requiere pantalla.",
  },
  {
    slug: "mininovelas-con-ia",
    name: "Mininovelas con IA",
    family: "presenciales",
    tagline: "Cada asistente protagoniza su propia escena de 10 segundos.",
    image: "exp-mininovelas",
    alt: "Pantalla vertical mostrando una escena de mininovela protagonizada por una asistente",
    aspect: "4/3",
    how: [
      "El asistente posa 30 segundos y la IA lo convierte en protagonista de una escena de telenovela, con un guion del evento o de la activación.",
      "En dos minutos recibe el video por QR.",
    ],
    time: "30 s de pose",
    space: "3 × 3 m",
    takeaway: "Su video por QR",
    moment: "Noche social y lanzamientos",
    personalization: ["Guion de la escena escrito para el evento o la activación."],
  },
  {
    slug: "cadena-humana",
    name: "El toque / cadena humana",
    family: "presenciales",
    tagline: "Cuantas más manos se unen, más lejos llega el personaje.",
    image: "exp-cadena-humana",
    alt: "Asistentes tomados de la mano frente a un tótem con un personaje animado",
    how: [
      "Un personaje en la pantalla del tótem cobra vida cuando los asistentes ponen la mano en los sensores.",
      "Cada vez que chocan las manos, salta y avanza; entre más personas se unen en cadena, más lejos llega.",
    ],
    time: "1 min por ronda",
    space: "Tótem · 1 × 2 m",
    takeaway: "El logro del equipo",
    moment: "Integración y zonas de circulación",
    gallery: { image: "exp-cadena-escenario", alt: "Un auditorio participando en la cadena humana frente a la pantalla principal", caption: "La dinámica también puede llevarse al escenario principal con todo el auditorio." },
  },
  {
    slug: "arena-de-interacciones",
    name: "Arena de Interacciones con el celular",
    family: "digitales",
    tagline: "El celular de cada asistente es el control; la pantalla, el tablero.",
    image: "exp-arena",
    alt: "Asistentes jugando con su celular frente a una pantalla grande",
    how: [
      "Los asistentes escanean un QR y su celular se vuelve el control.",
      "Pueden jugar varios a la vez en la pantalla, con tabla de posiciones y rondas, de manera individual o compartida.",
      "Las experiencias se pueden personalizar con la identidad visual del evento.",
    ],
    time: "3 min por ronda",
    takeaway: "Foto del podio por QR",
    moment: "Stands y muestra comercial",
    availability: FEB_2027,
    games: {
      title: "Juegos listos para la arena",
      text: "Se escogen los juegos de la jornada. La pantalla y el montaje son los mismos.",
      items: [
        { title: "El pulso", text: "Tira y afloja por equipos: todos tocan la pantalla del celular y la cuerda se mueve. Treinta segundos y el pasillo entero grita.", image: "exp-arena-pulso" },
        { title: "Suelta en el cero", text: "Mantiene el dedo en la pantalla y suelta justo cuando el contador llega a cero. Gana quien más se acerque.", image: "exp-arena-cero" },
        { title: "Barco con vela empujado por soplo", text: "Soplan en el micrófono del celular para impulsar el barco y lograr el recorrido.", image: "exp-arena-barco" },
        { title: "Sin soltar", text: "Gana el que levante el dedo de la pantalla en el momento justo. La pantalla grande da señales falsas para hacerlo soltar.", image: "exp-arena-sin-soltar" },
        { title: "Apunta y suelta", text: "Estira el dedo hacia atrás como una honda y suelta: el proyectil vuela en la pantalla grande con la imagen del evento.", image: "exp-arena-apunta" },
        { title: "Reacción", text: "La pantalla destella y gana el primero que toque. Ocho segundos por ronda: el juego que engancha a quien iba de paso.", image: "exp-arena-reaccion" },
      ],
    },
  },
  {
    slug: "totems-touch",
    name: "Tótems touch interactivos",
    family: "digitales",
    tagline: "El asistente toca la pantalla, escoge su juego y entra al ranking del día.",
    image: "exp-totems",
    alt: "Asistentes jugando en tótems con pantalla táctil",
    how: [
      "Uno o varios tótems con pantalla táctil reúnen un menú de juegos cortos.",
      "Cada asistente escoge, juega uno o dos minutos y compite por el primer lugar.",
      "Los juegos se personalizan con la identidad visual del evento. Incluye experiencia y tótem.",
    ],
    time: "1 a 2 min por juego",
    takeaway: "Su puntaje en el ranking",
    moment: "Stands, recepción y zonas de circulación",
    games: {
      title: "Juegos listos para los tótems",
      text: "El asistente escoge el juego en la pantalla táctil. El tótem y el montaje son los mismos.",
      items: [
        { title: "Lucky Grab", text: "Una garra virtual baja sobre los premios: el asistente la guía con el dedo y suelta en el momento justo. Lo que atrapa es su premio.", image: "exp-totem-lucky-grab" },
        { title: "Concéntrese", text: "Voltea las fichas y encuentra las parejas antes de que se acabe el tiempo. Las fichas pueden llevar productos, logos o mensajes del evento.", image: "exp-totem-concentrese" },
        { title: "Laberinto de tuberías", text: "Gira las piezas para conectar la tubería de punta a punta antes de que corra el agua. Cada ronda es un poco más difícil.", image: "exp-totem-tuberias" },
        { title: "¿Dónde está Javier?", text: "Una escena ilustrada llena de personajes y un solo Javier escondido. Gana quien lo encuentre primero con el dedo.", image: "exp-totem-javier" },
        { title: "Reacción", text: "La pantalla destella en distintos colores y el asistente presiona solo cuando aparece el color indicado. Si se adelanta o se equivoca, pierde la ronda.", image: "exp-totem-reaccion" },
      ],
    },
  },
  {
    slug: "minitejo-con-mecha-digital",
    name: "Minitejo con mecha digital",
    family: "digitales",
    tagline: "Tejo en dos metros: cabe en cualquier stand.",
    image: "exp-minitejo",
    alt: "Cancha compacta de minitejo con pantalla de puntaje",
    how: [
      "Una cancha compacta con mecha digital: al acertar, la pantalla estalla en luz y sonido y suma el puntaje, sin pólvora.",
      "Ranking del día, con registro autorizado de participantes, y premio al mejor.",
    ],
    time: "1 min",
    space: "2 × 4 m",
    takeaway: "Ranking y premio",
    moment: "Stands y zonas de exhibición",
    note: "No requiere pantalla adicional.",
  },
  {
    slug: "medusas-de-luz",
    name: "Medusas de luz / Jardín suspendido",
    family: "dinamicas",
    tagline: "Medusas de luz que flotan sobre el salón y guardan mensajes.",
    image: "exp-medusas",
    alt: "Medusas de luz suspendidas sobre los asistentes de un evento",
    how: [
      "Medusas translúcidas flotan y giran despacio sobre los asistentes.",
      "Cada asistente deja una frase al llegar y queda alojada en una de ellas; al tocarla, se enciende y el mensaje llega al celular de quien la tocó.",
    ],
    time: "1 min",
    space: "6 × 6 m, altura mínima 4 m",
    takeaway: "El mensaje de otro asistente",
    moment: "Zonas de descanso y cena de gala",
    note: "No requiere pantalla. El montaje se hace el día anterior.",
    availability: FEB_2027,
  },
];
const experience = (slug: string) => EXPERIENCES.find((e) => e.slug === slug)!;

type CatalogItem = Card & { status?: string };
const fromExperience = (slug: string): CatalogItem => {
  const e = experience(slug);
  return { title: e.name, text: e.tagline, image: e.image, href: `/${e.slug}`, status: e.availability };
};
/** Experiencias que aparecen en el brochure sin ficha completa: se listan sin inventar detalles. */
const pending = (title: string, text: string, icon = "clock"): CatalogItem => ({ title, text, icon, status: "Ficha en preparación" });

/** Oferta por familia: servicios actuales de Kinemo + colección 2027. */
const CATALOG: Record<Exclude<FamilyId, "eventos">, CatalogItem[]> = {
  digitales: [
    { title: "Bingo", text: "Bingo tradicional o personalizado, con cartones impresos o digitales, animación y validación de ganadores. Se adapta a reuniones pequeñas, celebraciones empresariales y eventos de gran formato, presenciales, virtuales o híbridos.", image: "hero-balotas", href: "/bingo" },
    { title: "Bingos especiales", text: "Personaliza el bingo con números, imágenes, palabras, preguntas o pistas relacionadas con tu empresa, celebración, capacitación o temática.", image: "carton-mezclado", href: "/bingos-especiales" },
    { title: "Loterías, trivias y Genio Millonario", text: "Loterías, trivias y concursos para poner a prueba conocimientos, activar la conversación y premiar la participación. Pueden integrarse a una pantalla, una dinámica conducida o una experiencia digital.", icon: "trophy", href: "/contacto" },
    fromExperience("arena-de-interacciones"),
    fromExperience("totems-touch"),
    fromExperience("minitejo-con-mecha-digital"),
  ],
  presenciales: [
    { title: "Photobooth, Photobooth 360 y espejo mágico", text: "Estaciones de fotografía y video para eventos, personalizadas con la identidad de tu marca o celebración. Los asistentes pueden llevarse su recuerdo en formato digital o impreso, según la modalidad.", image: "presentes-fondo", href: "/photobooth" },
    fromExperience("photobooth-ia-movil"),
    fromExperience("robot-pintor"),
    fromExperience("photo-wall-interactivo"),
    fromExperience("cara-impresa-en-oblea"),
    fromExperience("mininovelas-con-ia"),
    fromExperience("cadena-humana"),
    pending("Máscara de luz", "Una experiencia de luz proyectada sobre el rostro."),
  ],
  dinamicas: [
    { title: "Retos colaborativos y juegos de integración", text: "Juegos y retos guiados para fortalecer la integración, la comunicación y el trabajo en equipo. Adaptables a grupos pequeños o grandes, en espacios empresariales, educativos o familiares.", icon: "target", href: "/contacto" },
    { title: "Dinámicas grupales y storytelling", text: "Experiencias que, con inmersión y una buena historia, convierten al grupo en protagonista.", icon: "users", href: "/contacto" },
    { title: "Instalaciones interactivas", text: "Espacios que invitan a tocar, dejar un mensaje y descubrir lo que dejaron los demás.", icon: "sparkles", href: "/contacto" },
    fromExperience("medusas-de-luz"),
    fromExperience("cadena-humana"),
    pending("El mundo que construimos", "Una experiencia de participación colectiva."),
  ],
};

function catalogCards(m: MediaMap, items: CatalogItem[], columns = 3) {
  return cards(m, items.map((i) => ({
    ...i,
    text: i.status ? `${i.status}. ${i.text}` : i.text,
    linkLabel: i.href ? (i.href === "/contacto" ? "Pedir información" : "Ver experiencia") : "",
  })), { columns });
}

// ---------------------------------------------------------------------------------------
// Ajustes globales
// ---------------------------------------------------------------------------------------
export function demoSettings(m: MediaMap = {}): GlobalSettings {
  const { theme, navbar, footer } = EMPTY_SETTINGS;
  const familyLink = (f: Family) => ({ id: `nav-${f.id}`, label: f.name, href: `/${f.slug}`, newTab: false });
  return {
    ...EMPTY_SETTINGS,
    theme: {
      ...theme,
      fonts: { primary: "Inter", secondary: "Space Grotesk" },
      colors: { primary: INK, secondary: INK, accent: ORANGE, text: INK, muted: MUTED, background: IVORY, surface: PAPER, border: LINE },
      headings: {
        ...theme.headings,
        h1: { size: { desktop: "clamp(46px, 5.8vw, 86px)", tablet: "56px", mobile: "clamp(38px, 10vw, 48px)" }, weight: 700, lineHeight: "0.98", letterSpacing: "-0.035em" },
        h2: { size: { desktop: "clamp(34px, 3.8vw, 56px)", tablet: "42px", mobile: "clamp(30px, 8vw, 38px)" }, weight: 700, lineHeight: "1.02", letterSpacing: "-0.03em" },
        h3: { size: { desktop: "clamp(20px, 1.7vw, 24px)", mobile: "20px" }, weight: 700, lineHeight: "1.2", letterSpacing: "-0.01em" },
      },
      body: { size: { desktop: "17px", mobile: "16px" }, lineHeight: "1.6", weight: 400 },
      layout: {
        ...theme.layout,
        containerMaxWidth: CONTENT_WIDTH,
        sectionPaddingY: { desktop: "96px", tablet: "72px", mobile: "56px" },
        gutter: { desktop: "32px", mobile: "20px" },
        radius: "6px",
        shadow: "0 12px 32px rgba(17,23,45,.10)",
      },
      buttons: {
        ...theme.buttons,
        radius: "999px", paddingY: "15px", paddingX: "28px", fontSize: "16px", fontWeight: 600,
        primary: { background: ORANGE, color: INK, border: ORANGE, hoverBackground: "#F7AE58", hoverColor: INK },
        secondary: { background: INK, color: IVORY, border: INK, hoverBackground: INK_SOFT, hoverColor: IVORY },
        outline: { background: "transparent", color: "currentColor", border: "currentColor", hoverBackground: INK, hoverColor: IVORY },
      },
    },
    navbar: {
      ...navbar,
      enabled: true,
      style: "solid",
      sticky: true,
      logo: m["logo-kinemo"] ?? null,
      logoText: "Kinemo",
      logoHeight: { desktop: "36px", mobile: "30px" },
      links: [
        navLink("inicio", "Inicio", "/"),
        navLink("experiencias", "Experiencias", "/experiencias", [
          ...FAMILIES.filter((f) => f.id !== "eventos").map(familyLink),
          { id: "nav-todas", label: "Ver todas", href: "/experiencias", newTab: false },
        ]),
        navLink("eventos", "Eventos", "/eventos"),
        navLink("nosotros", "Nosotros", "/nosotros"),
        navLink("contacto", "Contacto", "/contacto"),
      ],
      buttons: [{ id: "conversemos", label: "Hablemos", href: "/contacto", variant: "primary" }],
      colors: { background: INK, text: IVORY, hover: ORANGE, transparentText: IVORY },
      fontFamily: "primary",
      fontSize: "15px",
      fontWeight: 500,
      gap: "30px",
      paddingY: "14px",
      maxWidth: CONTENT_WIDTH,
      collapseAt: "tablet",
      mobileMenu: "drawer",
    },
    footer: {
      ...footer,
      enabled: true,
      logo: m["logo-kinemo-blanco"] ?? m["logo-kinemo"] ?? null,
      logoHeight: { desktop: "34px" },
      about: "Creamos momentos para participar, conectar y compartir.\nJuegos, dinámicas y activaciones para eventos presenciales, virtuales e híbridos.\nUna submarca de Geniality.",
      columns: [
        {
          id: "experiencias",
          title: "Experiencias",
          links: [
            ...FAMILIES.filter((f) => f.id !== "eventos").map((f) => ({ id: `f-${f.id}`, label: f.name, href: `/${f.slug}`, newTab: false })),
            { id: "f-todas", label: "Ver todas", href: "/experiencias", newTab: false },
          ],
        },
        {
          id: "kinemo",
          title: "Kinemo",
          links: [
            { id: "f-eventos", label: "Producción de eventos", href: "/eventos", newTab: false },
            { id: "f-bingo", label: "Bingo", href: "/bingo", newTab: false },
            { id: "f-photobooth", label: "Photobooth", href: "/photobooth", newTab: false },
            { id: "f-nosotros", label: "Nosotros", href: "/nosotros", newTab: false },
          ],
        },
        {
          id: "contacto",
          title: "Contacto",
          links: [
            { id: "f-contacto", label: "Escríbenos", href: "/contacto", newTab: false },
            { id: "f-wa", label: "WhatsApp +57 301 703 6890", href: WHATSAPP, newTab: true },
            { id: "f-ciudad", label: "Bogotá, Colombia", href: "/contacto", newTab: false },
          ],
        },
      ],
      social: [{ id: "wa", network: "whatsapp", url: WHATSAPP }],
      copyright: "© 2026 Kinemo · Una submarca de Geniality",
      colors: { background: INK, text: IVORY, muted: "rgba(244,240,231,.7)", link: IVORY },
      background: { image: null, overlayColor: INK, overlayOpacity: 0 },
      socialStyle: { variant: "circle", background: ORANGE, color: INK },
      paddingY: "64px",
      maxWidth: CONTENT_WIDTH,
    },
    site: { ...EMPTY_SETTINGS.site, siteName: "Kinemo", homeSlug: DEMO_SLUG, favicon: m["favicon-kinemo"] ?? null },
  };
}

// ---------------------------------------------------------------------------------------
// Inicio
// ---------------------------------------------------------------------------------------
const STEPS = [
  { icon: "target", n: "01", title: "Elegir", text: "Conocemos el objetivo de tu encuentro, el público, el lugar y el momento que quieres activar. Con eso recomendamos el juego o la dinámica más adecuada." },
  { icon: "palette", n: "02", title: "Personalizar", text: "Personalizamos la experiencia con tu marca, temática, mensajes, reglas y contenidos. Ajustamos cada actividad al tiempo disponible, al espacio y al número de participantes." },
  { icon: "zap", n: "03", title: "Activar", text: "Preparamos los materiales y la tecnología, coordinamos el montaje y acompañamos la actividad con personal de operación y animación, según el formato contratado." },
  { icon: "share", n: "04", title: "Compartir", text: "Cerramos la experiencia y, cuando aplica, entregamos fotografías, videos, resultados o un reporte de participación para que también puedas reconocer lo que vivió tu público." },
];

/** Pasos con icono en rombo y número de fondo; el estilo de tarjeta vive en landing.css (#pasos). */
function stepsGrid(color: string = INK) {
  const g = grid(STEPS.map((s) => column([
    n("Icon", { name: s.icon, size: 30, color: ORANGE, background: "", label: "", href: "", layout: {}, appearance: {} }),
    n("Paragraph", { text: s.n, layout: { desktop: { fontSize: "clamp(44px, 4vw, 64px)", lineHeight: "1" } }, appearance: { fontFamily: "secondary", fontWeight: "700", color } }),
    heading(s.title, "h3"),
    paragraph(s.text, { appearance: { color: MUTED } }),
  ], { desktop: { gap: "12px" } })), {
    desktop: { columns: 4, gap: "32px" },
    tablet: { columns: 2, gap: "28px" },
    mobile: { columns: 1, gap: "28px" },
  });
  g.props.appearance = { ...(g.props.appearance as object), anchorId: "pasos" };
  return g;
}

function homePage(m: MediaMap): PageData {
  const highlights = ["arena-de-interacciones", "photobooth-ia-movil", "robot-pintor", "totems-touch", "medusas-de-luz"].map(fromExperience);
  return page("Inicio", [
    splitHero(m, {
      eyebrow: "Kinemo · Experiencias que nos atraen",
      title: "Juegos, dinámicas y activaciones para eventos presenciales, virtuales e híbridos.",
      text: "KINEMO es la línea de experiencias y activaciones de Geniality. Creamos y operamos juegos, bingos, dinámicas y experiencias interactivas para empresas, colegios y familias, en formatos presenciales, virtuales e híbridos.",
      image: "exp-cadena-escenario",
      alt: "Un auditorio participando en una dinámica frente a la pantalla principal",
      aspect: "1/1",
      background: INK,
      color: IVORY,
      video: "video-fondo-kinemo",
      actions: [button("Explorar experiencias", "/experiencias"), button("Hablemos de tu evento", "/contacto", { variant: "outline" })],
    }),
    section([
      row([
        column([
          eyebrow("Qué hacemos"),
          heading("Hacemos que todos pasen de asistir a participar."),
        ], { desktop: { width: "46%" } }),
        column([
          lead("Un evento cobra vida cuando las personas participan. Diseñamos y llevamos a tu encuentro juegos, bingos, concursos, actividades de integración, experiencias interactivas y activaciones que invitan a conectar y compartir."),
          paragraph("Puedes contratar una experiencia puntual o combinar varias en una solución que incluya diseño, montaje, animación, operación y soporte.", { appearance: { color: MUTED } }),
        ], { desktop: { width: "54%" } }),
      ], undefined, "start"),
    ], { background: ivoryBg }),
    section([
      eyebrow("Familias de soluciones"),
      heading("Experiencias para cada público y cada momento"),
      cards(m, FAMILIES.map((f) => ({ title: f.name, text: f.text, image: f.image, href: `/${f.slug}`, linkLabel: "Explorar", background: f.color })), { columns: 4 }),
    ], { background: ivoryBg, appearance: { anchorId: "familias" }, layout: { desktop: { gap: "24px", padding: { top: "0px" } } } }),
    section([
      row([
        column([eyebrow("Experiencias destacadas"), heading("Ideas para activar tu próximo encuentro")], { desktop: { width: "60%" } }),
        column([button("Ver todas las experiencias", "/experiencias", { variant: "outline" })], { desktop: { width: "40%", alignItems: "end" } }),
      ], undefined, "end"),
      cards(m, [
        { title: "Bingo", text: "Un bingo a la medida de tu evento: con cartones impresos o digitales, animación y opciones para jugar presencial, virtual o en formato híbrido.", image: "hero-balotas", href: "/bingo" },
        ...highlights,
      ].map((i) => ({ ...i, text: "status" in i && i.status ? `${i.status}. ${i.text}` : i.text, linkLabel: "Ver experiencia" })), { columns: 3, transparent: true }),
    ], { background: paperBg, layout: { desktop: { gap: "28px" } } }),
    section([
      row([
        column([image(m, "servicio-escenarios", { alt: "Estudio de grabación para eventos virtuales", aspectRatio: "4/3" })], { desktop: { width: "46%" } }),
        column([
          eyebrow("Producción de eventos", ORANGE),
          heading("También producimos el evento completo"),
          paragraph("Nos encargamos de una actividad puntual o de toda la experiencia: planeación, juegos, dinámicas, presentadores, montaje, producción y soporte. Adaptamos la solución al espacio, al público y al objetivo de tu evento.", { appearance: { color: "rgba(244,240,231,.84)" } }),
          buttons([button("Conoce la producción de eventos", "/eventos")]),
        ], { desktop: { width: "54%" } }),
      ]),
    ], { background: inkBg, appearance: onInk }),
    section([
      eyebrow("Cómo funciona"),
      heading("Elegir · Personalizar · Activar · Compartir"),
      stepsGrid(),
    ], { background: bg(BUTTER), layout: { desktop: { gap: "28px" } } }),
    section([
      row([
        column([eyebrow("Así se viven"), heading("Experiencias en contexto")], { desktop: { width: "55%" } }),
        column([paragraph("Imágenes de referencia de las experiencias de la colección.", { appearance: { color: MUTED } })], { desktop: { width: "45%" } }),
      ], undefined, "end"),
      n("Gallery", {
        images: [
          { image: m["exp-arena-celular"] ?? null, caption: "Arena de Interacciones" },
          { image: m["exp-totems"] ?? null, caption: "Tótems touch" },
          { image: m["exp-oblea"] ?? null, caption: "Cara impresa en oblea" },
          { image: m["exp-mininovelas"] ?? null, caption: "Mininovelas con IA" },
          { image: m["exp-minitejo"] ?? null, caption: "Minitejo con mecha digital" },
          { image: m["exp-robot-pintor"] ?? null, caption: "Robot pintor" },
        ],
        aspect: "4/3",
        lightbox: true,
        layout: { desktop: { columns: 3, gap: "12px" }, tablet: { columns: 2 }, mobile: { columns: 2, gap: "8px" } },
        appearance: {},
      }),
    ], { background: ivoryBg, layout: { desktop: { gap: "28px" } } }),
    section([
      row([
        column([eyebrow("Respaldo")], { desktop: { width: "30%" } }),
        column([
          lead("KINEMO es la submarca de Geniality especializada en juegos, dinámicas y activaciones para eventos. Detrás de cada experiencia está el equipo de Geniality: estrategia, creatividad, tecnología y operación para diseñar momentos que conectan a las personas."),
          n("Link", { text: "Conoce más sobre nosotros", href: "/nosotros", newTab: false, underline: true, layout: {}, appearance: { fontWeight: "600", color: INK } }),
        ], { desktop: { width: "70%" } }),
      ], undefined, "start"),
    ], { background: ivoryBg, layout: { desktop: { padding: { top: "0px" } } } }),
    closing(),
  ]);
}

// ---------------------------------------------------------------------------------------
// Catálogo completo y páginas por familia
// ---------------------------------------------------------------------------------------
function familyFilters(active?: FamilyId) {
  return buttons(FAMILIES.map((f) => button(f.short, `/${f.slug}`, {
    variant: f.id === active ? "secondary" : "outline",
    layout: { desktop: { fontSize: "14px" } },
  })));
}

function experienciasPage(m: MediaMap): PageData {
  const families = FAMILIES.filter((f) => f.id !== "eventos") as (Family & { id: Exclude<FamilyId, "eventos"> })[];
  return page("Experiencias", [
    section([
      eyebrow("Catálogo"),
      heading("Experiencias para eventos", "h1"),
      lead("Desde un bingo o una dinámica puntual hasta experiencias tecnológicas y la producción completa del evento. Cada una se puede contratar por separado o combinar."),
      familyFilters(),
    ], { background: ivoryBg, appearance: { anchorId: "inicio" }, layout: { desktop: { gap: "24px", padding: { top: "clamp(56px, 7vw, 104px)", bottom: "56px" } } } }),
    ...families.map((f) => section([
      row([
        column([eyebrow(`Familia · ${families.indexOf(f) + 1}`), heading(f.name)], { desktop: { width: "55%" } }),
        column([paragraph(f.intro), n("Link", { text: `Ver ${f.name.toLowerCase()}`, href: `/${f.slug}`, newTab: false, underline: true, layout: {}, appearance: { fontWeight: "600", color: INK } })], { desktop: { width: "45%", gap: "14px" } }),
      ], undefined, "end"),
      catalogCards(m, CATALOG[f.id]),
    ], { background: bg(f.color), appearance: { anchorId: f.id }, layout: { desktop: { gap: "32px" } } })),
    section([
      row([
        column([eyebrow("Familia · 4", ORANGE), heading(family("eventos").name)], { desktop: { width: "55%" } }),
        column([
          paragraph(family("eventos").text, { appearance: { color: "rgba(244,240,231,.84)" } }),
          buttons([button("Ver producción de eventos", "/eventos")]),
        ], { desktop: { width: "45%" } }),
      ], undefined, "end"),
    ], { background: inkBg, appearance: { anchorId: "eventos", ...onInk } }),
    closing("¿No sabes cuál elegir?", "Cuéntanos qué estás organizando y te recomendamos las experiencias para cada momento de la agenda."),
  ]);
}

function familyPage(m: MediaMap, id: Exclude<FamilyId, "eventos">): PageData {
  const f = family(id);
  return page(f.name, [
    splitHero(m, {
      eyebrow: f.name,
      title: f.title,
      text: f.intro,
      image: f.image,
      alt: f.alt,
      aspect: "1/1",
      background: f.color,
      extra: [familyFilters(id)],
    }),
    section([
      heading("Lo que puedes llevar a tu evento"),
      catalogCards(m, CATALOG[id]),
    ], { background: ivoryBg, layout: { desktop: { gap: "32px" } } }),
    section([
      eyebrow("Cómo funciona"),
      heading("Elegir · Personalizar · Activar · Compartir"),
      stepsGrid(),
    ], { background: paperBg, layout: { desktop: { gap: "28px" } } }),
    closing(),
  ]);
}

// ---------------------------------------------------------------------------------------
// Ficha de experiencia
// ---------------------------------------------------------------------------------------
const INCLUDED = [
  "Operador entrenado",
  "Montaje y desmontaje",
  "Personalización con la identidad visual del evento",
  "QR y galería digital",
  "Informe de participación",
  "Tratamiento de datos según la Ley 1581 de 2012",
];

function factSheet(facts: Fact[]) {
  return grid(facts.map((f) => column([
    eyebrow(f.label),
    n("Paragraph", { text: f.value, layout: { desktop: { fontSize: "19px", lineHeight: "1.35" } }, appearance: { fontFamily: "secondary", fontWeight: "600" } }),
  ], { desktop: { gap: "6px" } })), { desktop: { columns: 2, gap: "28px 32px" }, mobile: { columns: 1, gap: "22px" } });
}

function fichaPage(m: MediaMap, e: Experience): PageData {
  const f = family(e.family);
  const facts: Fact[] = [
    { label: "Tiempo por persona", value: e.time },
    ...(e.space ? [{ label: "Espacio", value: e.space }] : []),
    { label: "El asistente se lleva", value: e.takeaway },
    { label: "Ideal para", value: e.moment },
  ];
  const related = EXPERIENCES.filter((x) => x.family === e.family && x.slug !== e.slug).slice(0, 3);
  return page(e.name, [
    splitHero(m, {
      eyebrow: f.name,
      title: e.name,
      lead: e.tagline,
      image: e.image,
      alt: e.alt,
      aspect: e.aspect ?? "1/1",
      background: f.color,
      extra: e.availability ? [badge(e.availability)] : [],
      actions: [button("Solicitar propuesta", "/contacto"), button("Ver más experiencias", `/${f.slug}`, { variant: "outline" })],
    }),
    section([
      row([
        column([
          eyebrow("En el evento"),
          heading("Cómo funciona"),
          ...e.how.map((t) => paragraph(t)),
          ...(e.note ? [paragraph(e.note, { appearance: { color: MUTED, fontStyle: "italic" } })] : []),
        ], { desktop: { width: "52%", gap: "16px" } }),
        column([factSheet(facts)], { desktop: { width: "48%" } }),
      ], undefined, "start"),
    ], { background: ivoryBg, appearance: { anchorId: "como-funciona" } }),
    ...(e.gallery ? [section([
      image(m, e.gallery.image, { alt: e.gallery.alt, caption: e.gallery.caption }),
    ], { background: ivoryBg, layout: { desktop: { padding: { top: "0px" } } } })] : []),
    ...(e.games ? [section([
      eyebrow("Menú de juegos"),
      heading(e.games.title),
      paragraph(e.games.text, { appearance: { color: MUTED } }),
      cards(m, e.games.items.map((g) => ({ title: g.title, text: g.text, image: g.image })), { columns: 3, transparent: true }),
    ], { background: paperBg, layout: { desktop: { gap: "20px" } } })] : []),
    section([
      row([
        column([
          eyebrow("Qué incluye", ORANGE),
          heading("Incluido en la contratación"),
          list(INCLUDED),
        ], { desktop: { width: "50%" } }),
        column([
          eyebrow("Personalización", ORANGE),
          heading("Hecha para tu evento"),
          list(e.personalization ?? ["Apariencia, mensajes y contenidos con la identidad visual del evento."]),
          paragraph("El valor se cotiza según la duración, la ciudad y las condiciones del evento.", { appearance: { color: "rgba(244,240,231,.76)" } }),
          buttons([button("Solicitar propuesta", "/contacto")]),
        ], { desktop: { width: "50%" } }),
      ], undefined, "start"),
    ], { background: inkBg, appearance: { anchorId: "incluye", ...onInk } }),
    ...(related.length ? [section([
      eyebrow(f.name),
      heading("También te puede interesar"),
      catalogCards(m, related.map((r) => fromExperience(r.slug))),
    ], { background: ivoryBg, layout: { desktop: { gap: "24px" } } })] : []),
    closing(),
  ]);
}

// ---------------------------------------------------------------------------------------
// Producción de eventos
// ---------------------------------------------------------------------------------------
function eventosPage(m: MediaMap): PageData {
  return page("Producción de eventos", [
    splitHero(m, {
      eyebrow: "Producción de eventos",
      title: family("eventos").title,
      text: "Diseñamos y producimos encuentros que combinan entretenimiento, participación y contenido. Integramos juegos, dinámicas, presentadores, montaje, recursos técnicos y operación para eventos empresariales, educativos y familiares, en modalidad presencial, virtual o híbrida.",
      image: "servicio-produccion",
      alt: "Operador en una estación de producción de eventos",
      aspect: "4/3",
      background: SKY,
      actions: [button("Hablemos de tu evento", "/contacto"), button("Ver experiencias", "/experiencias", { variant: "outline" })],
    }),
    section([
      eyebrow("Modalidades"),
      heading("Virtual, presencial o híbrido"),
      cards(m, [
        { icon: "video", title: "Virtual", text: "Tecnología, estudios virtuales y animadores para crear eventos cercanos e impactantes, aunque los participantes estén detrás de una pantalla." },
        { icon: "users", title: "Presencial", text: "Actividades en el lugar, juegos conducidos, animación, estaciones interactivas y experiencias de integración, con montaje y acompañamiento operativo según las necesidades del evento." },
        { icon: "layers", title: "Híbrido", text: "Quienes están en sala y quienes se conectan a distancia viven la misma agenda, los mismos juegos y las mismas dinámicas." },
      ]),
    ], { background: ivoryBg, layout: { desktop: { gap: "24px" } } }),
    section([
      row([
        column([
          eyebrow("Capacidades"),
          heading("Lo que integramos"),
          paragraph("Cada capacidad se puede sumar según lo que necesite el evento.", { appearance: { color: MUTED } }),
        ], { desktop: { width: "36%" } }),
        column([
          grid([
            ["Plataformas y juegos", "Bingos, trivias, arenas y juegos digitales integrados a la agenda y a la transmisión."],
            ["Dinámicas", "Actividades de integración y participación entre sesiones, en el escenario o en las zonas comunes."],
            ["Presentadores y animadores", "Un amplio catálogo de presentadores con trayectoria y experiencia en eventos."],
            ["Escenarios y estudios virtuales", "Diferentes estudios de grabación para la producción del evento."],
            ["Producción audiovisual y técnica", "Productores que acompañan el desarrollo del evento de principio a fin."],
            ["Operación y soporte tecnológico", "Equipo de soporte para que asistentes, juegos y plataformas funcionen sin contratiempos."],
          ].map(([t, d]) => column([heading(t, "h3"), paragraph(d, { appearance: { color: MUTED } })], { desktop: { gap: "8px" } })), {
            desktop: { columns: 2, gap: "36px 40px" }, mobile: { columns: 1, gap: "26px" },
          }),
        ], { desktop: { width: "64%" } }),
      ], undefined, "start"),
    ], { background: paperBg, appearance: { anchorId: "capacidades" } }),
    section([
      eyebrow("Escenarios, animación y producción", ORANGE),
      heading("Te acompañamos en todo el evento"),
      cards(m, [
        { image: "servicio-escenarios", title: "Escenarios", text: "Estudios de grabación para la producción del evento." },
        { image: "servicio-animacion", title: "Animación", text: "Presentadores con trayectoria para conducir juegos, dinámicas y agenda." },
        { image: "servicio-produccion", title: "Producción", text: "Productores y soporte tecnológico acompañando el desarrollo del evento." },
      ], { dark: true }),
    ], { background: inkBg, appearance: onInk, layout: { desktop: { gap: "24px" } } }),
    section([
      row([
        column([
          eyebrow("Una experiencia"),
          heading("Contrata solo lo que necesitas", "h3"),
          paragraph("Activa un momento específico de tu evento con un bingo, concurso, photobooth, juego o dinámica. Nos encargamos de preparar y operar la experiencia acordada."),
        ], { desktop: { gap: "12px" } }),
        column([
          eyebrow("Una solución integral"),
          heading("O deja el evento en nuestras manos", "h3"),
          paragraph("Combinamos varias experiencias con la producción, los presentadores y el soporte técnico del evento."),
        ], { desktop: { gap: "12px" } }),
      ], "clamp(32px, 6vw, 96px)", "start"),
    ], { background: bg(SKY) }),
    closing(),
  ]);
}

// ---------------------------------------------------------------------------------------
// Nosotros
// ---------------------------------------------------------------------------------------
function nosotrosPage(m: MediaMap): PageData {
  return page("Nosotros", [
    splitHero(m, {
      eyebrow: "Nosotros",
      title: "KINEMO: experiencias y activaciones de Geniality.",
      lead: "Creamos juegos, dinámicas y momentos participativos para eventos presenciales, virtuales e híbridos.",
      image: "presentes-fondo",
      alt: "Personas celebrando juntas en un evento",
      background: INK,
      color: IVORY,
    }),
    section([
      row([
        column([eyebrow("Nuestra esencia"), heading("La vida se cuenta en momentos de experiencia")], { desktop: { width: "44%" } }),
        column([
          paragraph("Un viaje, un proyecto, una fiesta, un reto, una victoria: son momentos que van marcando nuestra vida y crean un vínculo con las personas con quienes los compartimos. De esas experiencias nacen amigos, colegas, comunidades y proyectos."),
          paragraph("Creemos que los momentos compartidos pueden acercar a las personas. Por eso, en KINEMO diseñamos experiencias que despiertan la participación, generan conversaciones y fortalecen vínculos. Combinamos creatividad, tecnología y operación para que cada juego, dinámica o activación tenga sentido para el público y el objetivo del encuentro."),
        ], { desktop: { width: "56%" } }),
      ], undefined, "start"),
    ], { background: ivoryBg }),
    section([
      eyebrow("Método"),
      heading("Cómo trabajamos con tu evento"),
      grid([
        ["01", "Conversamos", "Conocemos tu evento, tu público y lo que esperas lograr."],
        ["02", "Proponemos", "Te recomendamos las experiencias que mejor acompañan cada momento de la agenda."],
        ["03", "Personalizamos", "Llevamos la identidad visual del evento al recuerdo, la pantalla y el QR."],
        ["04", "Operamos y medimos", "Llegamos antes, operamos todo y entregamos la galería y el informe de participación."],
      ].map(([num, t, d]) => column([
        n("Paragraph", { text: num, layout: { desktop: { fontSize: "clamp(40px, 3.6vw, 56px)", lineHeight: "1" } }, appearance: { fontFamily: "secondary", fontWeight: "700", color: INK } }),
        heading(t, "h3"),
        paragraph(d, { appearance: { color: INK } }),
      ], { desktop: { gap: "10px" } })), { desktop: { columns: 4, gap: "32px" }, tablet: { columns: 2 }, mobile: { columns: 1, gap: "26px" } }),
    ], { background: bg(LAVENDER), layout: { desktop: { gap: "28px" } } }),
    section([
      row([
        column([eyebrow("Incluido en todas las experiencias"), heading("Lo que siempre llevamos")], { desktop: { width: "44%" } }),
        column([list(INCLUDED)], { desktop: { width: "56%" } }),
      ], undefined, "start"),
    ], { background: paperBg }),
    section([
      row([
        column([
          eyebrow("Respaldo Geniality"),
          heading("Un equipo creativo, tecnológico y operativo detrás de cada experiencia"),
        ], { desktop: { width: "50%" } }),
        column([
          paragraph("KINEMO es la submarca de Geniality dedicada al diseño y la operación de juegos, dinámicas y activaciones para eventos. Geniality aporta su experiencia en diseño de experiencias, comunicación, tecnología y producción para crear entornos donde las personas participan, conectan y comparten con confianza.", { appearance: { color: INK } }),
          eyebrow("Organizaciones que han trabajado con Geniality"),
          paragraph("ACE · ACHO · ACN · COLFI · ASCOFAME · ASCOFI · SOCOMEG · Colegio Nacional de Químicos Farmacéuticos · ACIS · Universidad de Antioquia", { appearance: { color: INK, fontFamily: "secondary", fontWeight: "500" } }),
        ], { desktop: { width: "50%", gap: "18px" } }),
      ], undefined, "start"),
    ], { background: bg(SAGE), appearance: { anchorId: "geniality", color: INK } }),
    closing(),
  ]);
}

// ---------------------------------------------------------------------------------------
// Páginas existentes: Bingo, Bingos especiales y Photobooth (se conservan sus URL)
// ---------------------------------------------------------------------------------------
function backToCatalog(id: FamilyId, label = "Explora más experiencias") {
  const f = family(id);
  return section([
    row([
      column([eyebrow(f.name), heading(label)], { desktop: { width: "50%" } }),
      column([
        paragraph(f.text),
        buttons([button(`Ver ${f.short.toLowerCase()}`, `/${f.slug}`, { variant: "secondary" }), button("Todas las experiencias", "/experiencias", { variant: "outline" })]),
      ], { desktop: { width: "50%" } }),
    ], undefined, "end"),
  ], { background: bg(f.color) });
}

function bingoPage(m: MediaMap): PageData {
  return page("Bingo", [
    photoHero(m, {
      image: "hero-fondo",
      eyebrow: "Juegos y concursos · Bingo",
      title: "Bingo para eventos empresariales, colegios y familias",
      text: "Una experiencia participativa que podemos personalizar con números, imágenes, palabras o pistas, y realizar con cartones impresos o digitales.",
      actions: [button("Quiero un bingo", "/contacto"), button("Ver modalidades", "/bingos-especiales", { variant: "outline" })],
    }),
    section([
      row([
        column([
          heading("Un clásico llevado a otro nivel"),
          paragraph("Un clásico que reúne a todos. Diseñamos bingos para celebraciones de empresa, cierres e inicios de año, jornadas de integración, actividades escolares y encuentros familiares."),
          paragraph("Adaptamos las reglas, los cartones, la animación y los premios al tiempo, el público y el objetivo de cada evento."),
          list([
            "El típico cartón de 5×5 ya no es una limitante: puedes tener cartones de diferentes tamaños, incluso de 1×1.",
            "Ya no necesitas cartón: los participantes pueden jugar directamente desde su dispositivo móvil.",
            "Incluye complementos como chat incorporado y actividades interactivas opcionales.",
            "Descarga el cartón o juega desde celular, tablet o computador.",
          ]),
        ], { desktop: { width: "56%" } }),
        column([image(m, "carton-numeros", { alt: "Cartón de bingo Kinemo con números", layout: { desktop: { maxWidth: "400px", align: "center" } } })], { desktop: { width: "44%" } }),
      ]),
    ], { background: ivoryBg }),
    section([
      row([
        column([image(m, "carton-imagenes", { alt: "Cartón de bingo personalizado con imágenes", layout: { desktop: { maxWidth: "380px", align: "center" } } })], { desktop: { width: "42%" } }),
        column([
          eyebrow("Paso 1"),
          heading("Crea y personaliza tu bingo"),
          paragraph("Puedes iniciar con un bingo estándar o configurar opciones como el tamaño del cartón o la figura para ganar."),
          heading("Diséñalo con la identidad de tu evento", "h3"),
          paragraph("Cambia los colores, el cabezote, el footer, la imagen de fondo, e incluso la X con la que se marca una casilla puede ser el logo que quieras."),
        ], { desktop: { width: "58%" } }),
      ]),
    ], { background: paperBg }),
    section([
      eyebrow("Paso 2"),
      heading("¿Cómo se participa?"),
      paragraph("El bingo se adapta al lugar y a la forma de participación que prefieras. Puede jugarse de manera presencial, virtual o híbrida, con cartones impresos, digitales o combinados."),
      cards(m, [
        { icon: "globe", title: "Virtual", text: "Envía un enlace por WhatsApp, correo o QR. El participante registra sus datos y empieza a jugar desde su dispositivo." },
        { icon: "ticket", title: "Presencial", text: "Genera masivamente los cartones e imprímelos, o pide a tu público que escanee un QR para jugar desde su celular." },
        { icon: "layers", title: "Híbrido", text: "Algunos juegan con cartón impreso y otros, muy lejos, disfrutan la misma experiencia." },
      ]),
    ], { background: bg(LAVENDER), layout: { desktop: { gap: "22px" } } }),
    section([
      row([
        column([
          eyebrow("Paso 3", ORANGE),
          heading("Ganador y validación automática"),
          paragraph("Un juego debe ser fluido, sin esperas injustificadas. Una validación rápida y automática multiplica la satisfacción de los participantes.", { appearance: { color: "rgba(244,240,231,.84)" } }),
        ], { desktop: { width: "45%" } }),
        column([
          cards(m, [
            { icon: "check-circle", title: "Cartón virtual", text: "Se canta bingo con un botón y el sistema valida de inmediato si el participante es ganador." },
            { icon: "shield", title: "Cartón impreso", text: "Cada cartón tiene un código con el que el sistema valida si efectivamente es ganador." },
          ], { columns: 2, dark: true }),
        ], { desktop: { width: "55%" } }),
      ], undefined, "start"),
    ], { background: inkBg, appearance: onInk }),
    section([
      row([
        column([
          heading("Formas y figuras para ganar"),
          paragraph("Usa una figura común o crea una totalmente nueva: letras de tu organización, un bingo de un solo punto, cuatro cubos, una columna… Todo depende de tus objetivos, la cantidad de bingos de la jornada, los premios y el tiempo disponible."),
        ], { desktop: { width: "50%" } }),
        column([
          heading("Números u otros elementos"),
          list(["Números sin límite", "Texto: cualquier palabra en cada casilla", "Imágenes de cualquier tipo", "Colores"]),
          paragraph("Y se pueden mezclar para una experiencia más dinámica y llamativa."),
        ], { desktop: { width: "50%" } }),
      ], undefined, "start"),
    ], { background: ivoryBg }),
    section([
      row([
        column([
          eyebrow("Preparación"),
          heading("Generación de cartones"),
          cards(m, [
            { icon: "download", title: "Por adelantado", text: "Crea los cartones por adelantado para imprimirlos, enviarlos por correo o la dinámica que tengas en mente." },
            { icon: "zap", title: "Al ingresar", text: "Cuando un participante se registra, se le genera automáticamente un cartón, sin preparación previa." },
          ], { columns: 2 }),
        ], { desktop: { width: "55%" } }),
        column([
          eyebrow("El centro del show"),
          heading("Balotera digital", "h3"),
          paragraph("Llamativa y práctica: con animaciones, chat y reacciones en los bingos virtuales, y lista para proyectar en videobeam, televisor o pantalla LED en los presenciales."),
          image(m, "hero-balotas", { alt: "Balotas de bingo de colores", aspectRatio: "4/3" }),
        ], { desktop: { width: "45%" } }),
      ], undefined, "start"),
    ], { background: paperBg }),
    backToCatalog("digitales", "¿Quieres sumar más juegos?"),
    closing("Llevemos el bingo a tu próximo encuentro.", "Cuéntanos la fecha, el número aproximado de participantes y si será presencial, virtual o híbrido. Diseñamos la dinámica contigo."),
  ]);
}

type Detail = { title: string; text: string };
function modality(m: MediaMap, title: string, id: string, details: Detail[], imageFirst: boolean, background: object) {
  const visual = column([image(m, `carton-${id}`, { alt: `Cartón de ${title.toLowerCase()}`, layout: { desktop: { maxWidth: "380px", align: "center" }, mobile: { maxWidth: "300px" } } })], { desktop: { width: "40%" } });
  const copy = column([
    heading(title),
    ...details.flatMap(({ title: t, text }) => [heading(t, "h3"), paragraph(text)]),
  ], { desktop: { width: "60%", gap: "14px" }, mobile: { gap: "12px" } });
  return section([row(imageFirst ? [visual, copy] : [copy, visual])], { background, appearance: { anchorId: `bingo-${id}` } });
}

function especialesPage(m: MediaMap): PageData {
  return page("Bingos especiales", [
    photoHero(m, {
      image: "hero-fondo",
      eyebrow: "Juegos y concursos · Bingos especiales",
      title: "Bingos especiales",
      text: "¿Cansado del mismo formato de siempre? Sorprende a tu público con bingos de imágenes, pistas, palabras o números, en eventos virtuales y presenciales.",
      actions: [button("Quiero un bingo especial", "/contacto"), button("Ver modalidades", "#bingo-imagenes", { variant: "outline" })],
    }),
    section([
      eyebrow("Nuevas maneras de jugar"),
      heading("Otra forma de jugar bingo"),
      paragraph("No te limites a números al azar: crea mejores experiencias con imágenes, pistas o preguntas, para un bingo más llamativo y con mayor impacto en tu evento."),
      grid(["imagenes", "palabras", "numeros", "mezclado", "pistas"].map((id) => image(m, `carton-${id}-mini`, { alt: `Cartón de bingo: ${id}` })), {
        desktop: { columns: 5, gap: "14px", margin: { top: "20px" } },
        tablet: { columns: 5, gap: "10px" },
        mobile: { columns: 2, gap: "10px" },
      }),
    ], { background: ivoryBg, appearance: { anchorId: "intro-bingos" }, layout: { desktop: { gap: "20px" } } }),
    section([
      row([
        column([
          n("Icon", { name: "users", size: 26, color: INK, background: ORANGE, href: "", label: "", layout: {}, appearance: {} }),
          heading("Bingo presencial"),
          list(["Una experiencia diferente", "Proyección del bingo", "Sin balotera ni tablero físico", "Cartón físico o virtual en el celular", "Validación de ganadores en segundos"]),
        ]),
        column([
          n("Icon", { name: "video", size: 26, color: INK, background: ORANGE, href: "", label: "", layout: {}, appearance: {} }),
          heading("Bingo virtual"),
          list(["Chat del evento", "Reglamento y premios", "Balotas que han salido", "Transmisión del evento", "Completar el cartón y cantar bingo"]),
        ]),
      ], "clamp(32px, 6vw, 96px)", "start"),
    ], { background: inkBg, appearance: onInk }),
    modality(m, "Bingo con imágenes", "imagenes", [
      { title: "Sorprende a tu público", text: "Revive la experiencia de jugar una lotería con imágenes completamente personalizadas para tu evento." },
      { title: "Juega con las imágenes", text: "Usa la identidad visual del evento, ilustraciones o fotos de tus asistentes." },
      { title: "Configúralo de manera sencilla", text: "Carga tus imágenes, selecciona este tipo de bingo y listo." },
    ], true, paperBg),
    modality(m, "Bingo con pistas", "pistas", [
      { title: "Pon a prueba a tus asistentes", text: "Completa el bingo con las preguntas que se hacen desde el host." },
      { title: "Dos actividades en una", text: "Tus asistentes juegan cultura general mientras participan en el bingo." },
      { title: "Conectados en todo momento", text: "Un descuido puede hacer perder la oportunidad de ganar." },
    ], false, ivoryBg),
    modality(m, "Bingo con números", "numeros", [
      { title: "Bingo tradicional", text: "El bingo más conocido, con balotera digital que evita engorrosas preparaciones." },
      { title: "Rompe las reglas", text: "Cambia la cantidad de balotas, números y reglas para variar la dificultad o la duración." },
      { title: "Configura el cartón", text: "Juega con columnas y filas para generar cartones a la medida." },
    ], true, paperBg),
    modality(m, "Mezclado", "mezclado", [
      { title: "Números, palabras e imágenes", text: "Mezcla todas las modalidades para un bingo totalmente distinto." },
      { title: "Conecta con tus participantes", text: "Preguntas, imágenes, cartones, transmisión, chat y juegos en una sola actividad." },
    ], false, ivoryBg),
    backToCatalog("digitales", "Más juegos para tu evento"),
    closing("¡Transformemos la manera de jugar bingo en tu evento!", "Te ayudamos a escoger la modalidad adecuada para tu público."),
  ]);
}

function photoboothPage(m: MediaMap): PageData {
  return page("Photobooth", [
    photoHero(m, {
      image: "presentes-fondo",
      y: 25,
      eyebrow: "Experiencias presenciales · Photobooth",
      title: "Photobooth para eventos empresariales y celebraciones",
      text: "Una activación presencial de fotografía y video, personalizada con la identidad de tu evento y con recuerdos digitales o impresos.",
      actions: [button("Quiero un photobooth", "/contacto"), button("Ver Photobooth IA móvil", "/photobooth-ia-movil", { variant: "outline" })],
    }),
    section([
      row([
        column([heading("Tu evento, una sensación")], { desktop: { width: "40%" } }),
        column([
          paragraph("Convierte un espacio de tu evento en un punto de encuentro. El photobooth invita a los asistentes a participar, divertirse y crear fotografías o videos personalizados para recordar y compartir la experiencia."),
          paragraph("Fotos impresas y digitales para revivir esos instantes una y otra vez."),
        ], { desktop: { width: "60%" } }),
      ], undefined, "start"),
    ], { background: ivoryBg }),
    section([
      eyebrow("Tipos de cabinas"),
      heading("Elige tu photobooth"),
      cards(m, [
        { icon: "star", title: "Photobooth", text: "Fotos con marcos y efectos de tu evento, en secuencias o diferentes tamaños, listas para llevar con un QR o impresas en el lugar." },
        { icon: "play", title: "Photobooth 360", text: "Plataforma giratoria con iluminación que crea videos cortos y boomerangs con los efectos de tu evento." },
        { icon: "sparkles", title: "Espejo mágico", text: "Una cabina con espejo e iluminación que muestra cómo vas a quedar antes de la foto." },
        { image: "exp-photobooth-ia", title: "Photobooth IA móvil", text: "El photobooth que recorre el evento: la IA transforma cada foto y llega por QR al instante.", linkLabel: "Ver experiencia", href: "/photobooth-ia-movil" },
      ], { columns: 4 }),
    ], { background: bg(CORAL), layout: { desktop: { gap: "22px" } } }),
    section([
      row([
        column([
          n("Icon", { name: "star", size: 26, color: INK, background: ORANGE, href: "", label: "", layout: {}, appearance: {} }),
          heading("Fotos"),
          paragraph("Marcos y efectos, varios formatos, y un QR para llevarse la foto o imprimirla en el lugar.", { appearance: { color: "rgba(244,240,231,.84)" } }),
        ]),
        column([
          n("Icon", { name: "play", size: 26, color: INK, background: ORANGE, href: "", label: "", layout: {}, appearance: {} }),
          heading("Videos"),
          paragraph("Efectos y movimiento, y un QR para llevarse el video, subirlo a redes y compartirlo.", { appearance: { color: "rgba(244,240,231,.84)" } }),
        ]),
      ], "clamp(32px, 6vw, 96px)", "start"),
    ], { background: inkBg, appearance: onInk }),
    backToCatalog("presenciales"),
    closing(),
  ]);
}

// ---------------------------------------------------------------------------------------
// Contacto
// ---------------------------------------------------------------------------------------
function contactoPage(): PageData {
  return page("Contacto", [
    section([
      row([
        column([
          eyebrow("Contacto"),
          heading("Diseñemos una experiencia para tu próximo evento", "h1"),
          lead("Cuéntanos qué vas a celebrar, a quiénes quieres convocar y qué te gustaría que vivieran."),
          paragraph("Te ayudamos a elegir el formato, los juegos y las actividades según tu público, presupuesto, espacio y fecha. Podemos acompañarte con una experiencia puntual o con una solución integral.", { appearance: { color: MUTED } }),
          list(["Bogotá, Colombia", "+57 300 216 2757"]),
          buttons([button("Escríbenos por WhatsApp", WHATSAPP_CONTACTO, { icon: "whatsapp", iconPosition: "left" })]),
        ], { desktop: { width: "45%" } }),
        column([
          n("Form", {
            formId: "contacto",
            fields: [
              { label: "Nombre", name: "nombre", type: "text", required: true, placeholder: "", options: "" },
              { label: "Apellido", name: "apellido", type: "text", required: false, placeholder: "", options: "" },
              { label: "Correo", name: "email", type: "email", required: true, placeholder: "", options: "" },
              { label: "Teléfono", name: "telefono", type: "tel", required: false, placeholder: "", options: "" },
              { label: "Tipo de evento", name: "tipoEvento", type: "select", required: false, placeholder: "", options: "Presencial, Virtual, Híbrido, Aún no lo sé" },
              { label: "¿Qué te interesa?", name: "interes", type: "select", required: false, placeholder: "", options: "Juegos y concursos, Experiencias presenciales, Dinámicas y activaciones, Producción del evento, Aún no lo sé" },
              { label: "Cuéntanos sobre tu evento", name: "mensaje", type: "textarea", required: false, placeholder: "Fecha, ciudad, número de asistentes…", options: "" },
            ],
            submitLabel: "Enviar",
            successMessage: "¡Gracias! Te contactaremos pronto.",
            buttonVariant: "primary",
            layout: { desktop: { maxWidth: "100%", padding: { top: "32px", bottom: "32px", left: "32px", right: "32px" } }, mobile: { padding: { top: "22px", bottom: "22px", left: "20px", right: "20px" } } },
            appearance: { background: PAPER, border: { color: LINE, width: "1px", radius: "6px" } },
          }),
        ], { desktop: { width: "55%" } }),
      ], undefined, "start"),
    ], { background: ivoryBg, appearance: { anchorId: "inicio" }, layout: { desktop: { padding: { top: "clamp(56px, 7vw, 104px)" } } } }),
  ]);
}

// ---------------------------------------------------------------------------------------
// Sitio
// ---------------------------------------------------------------------------------------
export type SitePage = { id: string; slug: string; name: string; description: string; ogImage: string; data: (m: MediaMap) => PageData };

export const SITE_PAGES: SitePage[] = [
  { id: DEMO_SLUG, slug: DEMO_SLUG, name: "Inicio", description: DEMO_DESCRIPTION, ogImage: "exp-cadena-escenario", data: homePage },
  { id: "experiencias", slug: "experiencias", name: "Experiencias", description: "Catálogo de experiencias y activaciones para eventos: juegos y concursos, experiencias presenciales, dinámicas de integración y producción de eventos.", ogImage: "exp-arena", data: experienciasPage },
  ...FAMILIES.filter((f) => f.id !== "eventos").map((f) => ({
    id: f.slug, slug: f.slug, name: f.name, description: f.text, ogImage: f.image,
    data: (m: MediaMap) => familyPage(m, f.id as Exclude<FamilyId, "eventos">),
  })),
  { id: "eventos", slug: "eventos", name: "Producción de eventos", description: family("eventos").text, ogImage: "servicio-escenarios", data: eventosPage },
  { id: "nosotros", slug: "nosotros", name: "Nosotros", description: "KINEMO es la submarca de Geniality especializada en diseñar y operar juegos, dinámicas y activaciones para eventos presenciales, virtuales e híbridos.", ogImage: "presentes-fondo", data: nosotrosPage },
  { id: "bingo", slug: "bingo", name: "Bingo", description: "Bingo para empresas, colegios y familias: cartones impresos o digitales, animación y validación de ganadores, en formato presencial, virtual o híbrido.", ogImage: "hero-balotas", data: bingoPage },
  { id: "bingos-especiales", slug: "bingos-especiales", name: "Bingos especiales", description: "Bingos con imágenes, pistas, números o mezclados para sorprender a tu público.", ogImage: "carton-mezclado", data: especialesPage },
  { id: "photobooth", slug: "photobooth", name: "Photobooth", description: "Photobooth para eventos empresariales y celebraciones: fotos y video personalizados, Photobooth 360, espejo mágico y Photobooth IA móvil.", ogImage: "presentes-fondo", data: photoboothPage },
  ...EXPERIENCES.map((e) => ({
    id: e.slug, slug: e.slug, name: e.name, description: `${e.tagline} ${family(e.family).name} de KINEMO.`, ogImage: e.image,
    data: (m: MediaMap) => fichaPage(m, e),
  })),
  { id: "contacto", slug: "contacto", name: "Contacto", description: "Diseñemos una experiencia para tu próximo evento: juegos, dinámicas y activaciones según tu público, espacio y fecha.", ogImage: "exp-cadena-escenario", data: contactoPage },
];

/** Compatibilidad: la página demo principal. */
export function demoPage(m: MediaMap): PageData {
  return homePage(m);
}

export function templates(m: MediaMap) {
  const sample: Experience = {
    slug: "nueva-experiencia",
    name: "Nombre de la experiencia",
    family: "presenciales",
    tagline: "La promesa de la experiencia en una línea.",
    image: "exp-photobooth-ia",
    alt: "",
    how: ["Qué hace el asistente y qué vive durante la experiencia."],
    time: "Pendiente de validación",
    space: "Pendiente de validación",
    takeaway: "Qué recibe o se lleva el participante",
    moment: "Momentos del evento recomendados",
  };
  return [
    {
      id: "tpl-ficha-experiencia",
      name: "Ficha de experiencia",
      category: "experiencias",
      description: "Encabezado, cómo funciona, datos operativos, qué incluye y cierre. Para sumar nuevas experiencias al catálogo.",
      data: fichaPage(m, sample),
    },
    {
      id: "tpl-modalidad-bingo",
      name: "Landing de modalidad de bingo",
      category: "bingo",
      description: "Encabezado, presentación de una modalidad con su cartón y contacto.",
      data: page("Modalidad de bingo", [
        photoHero(m, { image: "hero-fondo", eyebrow: "Bingo", title: "Modalidad de bingo", text: "Presenta la experiencia de bingo que pueden jugar tus participantes." }),
        modality(m, "Así se juega", "imagenes", [
          { title: "Personaliza tus cartones", text: "Describe cómo puedes adaptar los cartones al evento." },
          { title: "Explica la dinámica", text: "Agrega las reglas y los pasos para participar." },
        ], true, paperBg),
        closing(),
      ]),
    },
  ];
}
