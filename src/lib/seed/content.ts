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
export const DEMO_DESCRIPTION = "Experiencias que nos atraen: bingos, dinámicas, photobooths y eventos interactivos.";

// Paleta Kinemo
const NAVY = "#0D1427"; // rgb(13, 20, 39) · principal
const CREAM = "#F1EEE5"; // rgb(241, 238, 229)
const ORANGE = "#F39629"; // rgb(243, 150, 41)
const NAVY_SOFT = "#1B2640";
const MUTED = "#4A5168";
const WHITE = "#FFFFFF";

const WHATSAPP_ASESORIA = "https://wa.me/573017036890";
const WHATSAPP_CONTACTO = "https://wa.me/573002162757";
const CONTENT_WIDTH = "1160px";

export type MediaMap = Record<string, MediaRef | null>;
type Props = Record<string, unknown>;

const n = (type: BlockType, props: Props): ComponentNode => ({ type, props: { id: newBlockId(type), ...props } });
const heading = (text: string, level: "h1" | "h2" | "h3" = "h2", extra: Props = {}) =>
  n("Heading", { text, level, layout: {}, appearance: { fontFamily: "primary" }, ...extra });
const eyebrow = (text: string, extra: Props = {}) => n("Subtitle", { text, layout: {}, appearance: {}, ...extra });
const paragraph = (text: string, extra: Props = {}) => n("Paragraph", { text, layout: { desktop: { maxWidth: "720px" } }, appearance: {}, ...extra });
const richText = (body: string, layout: ResponsiveBox = {}) => n("RichText", { body, layout, appearance: {} });
const button = (label: string, href: string, extra: Props = {}) =>
  n("Button", { label, href, variant: "primary", newTab: href.startsWith("http"), icon: "", iconPosition: "right", layout: {}, appearance: {}, ...extra });
const section = (content: ComponentNode[], extra: Props = {}) =>
  n("Section", { content, contained: true, tag: "section", background: { type: "none" }, layout: {}, appearance: {}, ...extra });
const column = (content: ComponentNode[], layout: ResponsiveBox = {}, extra: Props = {}) =>
  n("Column", { content, layout: { desktop: { gap: "20px", ...layout.desktop }, mobile: { gap: "16px", ...layout.mobile }, ...(layout.tablet ? { tablet: layout.tablet } : {}) }, appearance: {}, ...extra });
const row = (content: ComponentNode[], gap = "clamp(32px, 5vw, 72px)", align = "center") =>
  n("Row", { content, layout: { desktop: { direction: "row", wrap: false, gap, alignItems: align }, tablet: { gap: "28px" }, mobile: { direction: "column", gap: "28px" } }, appearance: {} });
const grid = (content: ComponentNode[], layout: ResponsiveBox) => n("Grid", { content, layout, appearance: {} });
const image = (m: MediaMap, id: string, extra: Props = {}) =>
  n("Image", { image: m[id] ?? null, alt: "", caption: "", fit: "cover", aspectRatio: "auto", radius: "20px", href: "", newTab: false, priority: false, layout: {}, appearance: {}, ...extra });
const list = (items: string[]) =>
  n("List", { items: items.map((text) => ({ text })), style: "bullet", icon: "", iconColor: "", layout: {}, appearance: {} });
const navLink = (id: string, label: string, href: string): NavLink => ({ id, label, href, highlight: false, newTab: false, children: [] });

type Card = { icon?: string; title: string; text: string; image?: string; linkLabel?: string; href?: string };
function cards(m: MediaMap, items: Card[], opts: { columns?: number; dark?: boolean; images?: boolean } = {}) {
  const columns = opts.columns ?? 3;
  return n("Cards", {
    items: items.map((c) => ({ image: c.image ? (m[c.image] ?? null) : null, icon: c.icon ?? "", title: c.title, text: c.text, linkLabel: c.linkLabel ?? "", href: c.href ?? "" })),
    show: opts.images ? ["image"] : ["icon"],
    iconSize: 24,
    iconBackground: true,
    contentAlign: "left",
    linkStyle: "link",
    colors: opts.dark
      ? { background: NAVY_SOFT, border: "rgba(241,238,229,.12)", title: CREAM, text: "rgba(241,238,229,.78)", link: ORANGE, iconBackground: ORANGE, iconColor: NAVY }
      : { background: WHITE, border: "#E3DDCF", title: NAVY, text: MUTED, link: ORANGE, iconBackground: NAVY, iconColor: ORANGE },
    layout: { desktop: { columns, gap: "24px" }, tablet: { columns: Math.min(columns, 2) }, mobile: { columns: 1 } },
    appearance: {},
  });
}

// Fondos de sección
const creamBg = { type: "color", color: CREAM };
const whiteBg = { type: "color", color: WHITE };
const navyBg = { type: "color", color: NAVY };
const onNavy = { color: CREAM, background: NAVY };
const imageBackground = (m: MediaMap, id: string, extra: Partial<Background> = {}): Background =>
  ({ type: "image", image: m[id] ?? null, ...extra });
const navyOverlay = (opacity = 0.72) => ({ enabled: true, color: NAVY, opacity });

/** Encabezado de página: imagen de fondo con capa azul y texto crema. */
function pageHero(m: MediaMap, opts: { image: string; eyebrow?: string; title: string; text?: string; buttons?: ComponentNode[]; y?: number }) {
  return section([
    n("HeroImage", {
      ariaLabel: opts.title,
      background: imageBackground(m, opts.image, { position: { desktop: { x: 50, y: opts.y ?? 40 } }, overlay: navyOverlay() }),
      contentPosition: { desktop: { h: "start", v: "center", maxWidth: "780px", textAlign: "left", gap: "22px" }, mobile: { h: "start", textAlign: "left", gap: "16px" } },
      content: [
        ...(opts.eyebrow ? [eyebrow(opts.eyebrow)] : []),
        heading(opts.title, "h1"),
        ...(opts.text ? [paragraph(opts.text, { layout: { desktop: { maxWidth: "620px", fontSize: "clamp(18px, 1.6vw, 21px)" } }, appearance: { color: "rgba(241,238,229,.86)" } })] : []),
        ...(opts.buttons?.length ? [n("Row", { content: opts.buttons, layout: { desktop: { gap: "14px", wrap: true }, mobile: { direction: "column", gap: "12px" } }, appearance: {} })] : []),
      ],
      layout: { desktop: { minHeight: "clamp(440px, 58vh, 600px)" }, tablet: { minHeight: "440px" }, mobile: { minHeight: "400px" } },
      appearance: { color: CREAM },
    }),
  ], {
    contained: false,
    layout: { desktop: { padding: { top: "0px", right: "0px", bottom: "0px", left: "0px" } } },
    appearance: { anchorId: "inicio", background: NAVY },
  });
}

/** Cierre de página con llamado a la acción. */
function contactSection() {
  return section([
    richText("<p>¡Permítenos transformar la manera de realizar <strong>BINGOS</strong> y experiencias en tu empresa!</p>", {
      desktop: { align: "center", textAlign: "center", maxWidth: "760px", fontSize: "clamp(30px, 3.4vw, 46px)", lineHeight: "1.05" },
      mobile: { fontSize: "28px" },
    }),
    n("Row", { content: [
      button("Solicitar asesoría", WHATSAPP_ASESORIA),
      button("WhatsApp: +57 301 703 6890", WHATSAPP_ASESORIA, { variant: "outline", icon: "whatsapp", iconPosition: "left" }),
    ], layout: { desktop: { justify: "center", gap: "16px", wrap: true }, mobile: { direction: "column", gap: "12px" } }, appearance: {} }),
  ], {
    background: navyBg,
    appearance: { anchorId: "contacto", ...onNavy },
    layout: { desktop: { gap: "30px", padding: { top: "72px", bottom: "76px" } }, mobile: { gap: "24px", padding: { top: "52px", bottom: "56px" } } },
  });
}

function page(title: string, content: ComponentNode[]): PageData {
  const props: PageLayoutOverrides = { title, navbar: "global", sidebar: "global", footer: "global" };
  return { root: { props }, content };
}

// ---------------------------------------------------------------------------------------
// Ajustes globales
// ---------------------------------------------------------------------------------------
export function demoSettings(m: MediaMap = {}): GlobalSettings {
  const { theme, navbar, footer } = EMPTY_SETTINGS;
  return {
    ...EMPTY_SETTINGS,
    theme: {
      ...theme,
      fonts: { primary: "Archivo", secondary: "Archivo" },
      colors: { primary: NAVY, secondary: NAVY, accent: ORANGE, text: NAVY, muted: MUTED, background: CREAM, surface: WHITE, border: "#E3DDCF" },
      headings: {
        ...theme.headings,
        h1: { size: { desktop: "clamp(48px, 5.6vw, 80px)", tablet: "54px", mobile: "clamp(38px, 10vw, 48px)" }, weight: 800, lineHeight: "0.98", letterSpacing: "-0.025em" },
        h2: { size: { desktop: "clamp(36px, 3.9vw, 56px)", tablet: "42px", mobile: "clamp(30px, 8vw, 38px)" }, weight: 800, lineHeight: "1.02", letterSpacing: "-0.02em" },
        h3: { size: { desktop: "clamp(20px, 1.8vw, 24px)", mobile: "20px" }, weight: 700, lineHeight: "1.2", letterSpacing: "-0.01em" },
      },
      body: { size: { desktop: "18px", mobile: "16px" }, lineHeight: "1.6", weight: 400 },
      layout: {
        ...theme.layout,
        containerMaxWidth: CONTENT_WIDTH,
        sectionPaddingY: { desktop: "88px", tablet: "68px", mobile: "52px" },
        gutter: { desktop: "32px", mobile: "20px" },
        radius: "20px",
        shadow: "0 12px 32px rgba(13,20,39,.10)",
      },
      buttons: {
        ...theme.buttons,
        radius: "999px", paddingY: "15px", paddingX: "30px", fontSize: "16px", fontWeight: 700,
        primary: { background: ORANGE, color: NAVY, border: ORANGE, hoverBackground: "#F6AB55", hoverColor: NAVY },
        secondary: { background: NAVY, color: CREAM, border: NAVY, hoverBackground: NAVY_SOFT, hoverColor: CREAM },
        outline: { background: "transparent", color: "currentColor", border: "currentColor", hoverBackground: CREAM, hoverColor: NAVY },
      },
    },
    navbar: {
      ...navbar,
      enabled: true,
      style: "solid",
      sticky: true,
      logo: m["logo-kinemo"] ?? null,
      logoText: "Kinemo",
      logoHeight: { desktop: "38px", mobile: "30px" },
      links: [
        navLink("inicio", "Inicio", "/"),
        navLink("bingo", "Bingo", "/bingo"),
        navLink("bingos-especiales", "Bingos especiales", "/bingos-especiales"),
        navLink("photobooth", "Photobooth", "/photobooth"),
        navLink("contacto", "Contacto", "/contacto"),
      ],
      buttons: [{ id: "conversemos", label: "Conversemos", href: WHATSAPP_ASESORIA, variant: "primary" }],
      colors: { background: NAVY, text: CREAM, hover: ORANGE, transparentText: CREAM },
      fontSize: "15px",
      fontWeight: 600,
      gap: "28px",
      paddingY: "14px",
      maxWidth: CONTENT_WIDTH,
      collapseAt: "tablet",
      mobileMenu: "drawer",
    },
    footer: {
      ...footer,
      enabled: true,
      logo: m["logo-kinemo-blanco"] ?? m["logo-kinemo"] ?? null,
      logoHeight: { desktop: "36px" },
      about: "Experiencias que nos atraen. Creamos dinámicas, juegos y eventos que conectan personas.\nBy Geniality · Crea y comparte",
      columns: [
        {
          id: "sitio",
          title: "Kinemo",
          links: [
            { id: "f-bingo", label: "Bingo", href: "/bingo", newTab: false },
            { id: "f-especiales", label: "Bingos especiales", href: "/bingos-especiales", newTab: false },
            { id: "f-photobooth", label: "Photobooth", href: "/photobooth", newTab: false },
          ],
        },
        {
          id: "contacto",
          title: "Contacto",
          links: [
            { id: "f-contacto", label: "Escríbenos", href: "/contacto", newTab: false },
            { id: "f-wa", label: "WhatsApp +57 301 703 6890", href: WHATSAPP_ASESORIA, newTab: true },
            { id: "f-ciudad", label: "Bogotá, Colombia", href: "/contacto", newTab: false },
          ],
        },
      ],
      social: [{ id: "wa", network: "whatsapp", url: WHATSAPP_ASESORIA }],
      copyright: "© 2026 Kinemo · By Geniality",
      colors: { background: NAVY, text: CREAM, muted: "rgba(241,238,229,.7)", link: CREAM },
      background: { image: null, overlayColor: NAVY, overlayOpacity: 0 },
      socialStyle: { variant: "circle", background: ORANGE, color: NAVY },
      paddingY: "56px",
      maxWidth: CONTENT_WIDTH,
    },
    site: { ...EMPTY_SETTINGS.site, siteName: "Kinemo", homeSlug: DEMO_SLUG },
  };
}

// ---------------------------------------------------------------------------------------
// Inicio
// ---------------------------------------------------------------------------------------
function homePage(m: MediaMap): PageData {
  return page("Inicio", [
    pageHero(m, {
      image: "presentes-fondo",
      y: 30,
      eyebrow: "Kinemo",
      title: "Experiencias que nos atraen",
      text: "Bingos, dinámicas, photobooths y eventos interactivos para que tu público viva momentos que se recuerdan.",
      buttons: [button("Conversemos", WHATSAPP_ASESORIA), button("Conoce el bingo", "/bingo", { variant: "outline" })],
    }),
    section([
      row([
        column([
          eyebrow("Nuestra esencia"),
          heading("La vida se cuenta en momentos de experiencia"),
        ], { desktop: { width: "44%" } }),
        column([
          paragraph("Un viaje, un proyecto, una fiesta, una aventura, una victoria, una derrota, un partido, un reto, son momentos que van marcando nuestra vida y creamos un vínculo indeleble con las personas con quienes los compartimos. De estas experiencias nacen amigos, colegas, parejas, comunidades, familias, proyectos."),
          paragraph("En Kinemo creemos en el poder de estos momentos. Por ello creamos aplicaciones, actividades, retos, juegos y dinámicas para ser usadas en diferentes encuentros, eventos y actividades, para ayudar a crear experiencias que atraigan: experiencias magnéticas."),
        ], { desktop: { width: "56%" } }),
      ], undefined, "start"),
    ], { background: creamBg }),
    section([
      row([
        column([
          eyebrow("Servicios"),
          heading("Lo que hacemos"),
          paragraph("Creamos dinámicas, actividades y aplicaciones que ayudan a conectar y entretener personas, generando conexiones significativas."),
          button("Hablemos de tu evento", WHATSAPP_ASESORIA),
        ], { desktop: { width: "34%" } }),
        column([
          cards(m, [
            { icon: "zap", title: "Aplicaciones de dinámicas y juegos interactivos", text: "Para que los asistentes de tu evento o encuentro puedan participar activamente: bingos, loterías, genio millonario, trivias." },
            { icon: "users", title: "Dinámicas presenciales", text: "Actividades interactivas para grupos y eventos que, por medio de la experiencia, la inmersión y el storytelling, logran generar momentos inolvidables." },
            { icon: "video", title: "Eventos virtuales interactivos", text: "Contamos con tecnología, estudios virtuales y animadores que permiten crear eventos cercanos e impactantes, así los participantes estén detrás de una pantalla." },
            { icon: "sparkles", title: "Eventos presenciales interactivos", text: "Con un equipo humano, técnicas de conexión y diseño de experiencias que tocan lo más profundo, generamos momentos inolvidables." },
          ], { columns: 2 }),
        ], { desktop: { width: "66%" } }),
      ], undefined, "start"),
    ], { background: whiteBg }),
    section([
      eyebrow("Experiencias"),
      heading("Elige cómo quieres sorprender"),
      cards(m, [
        { image: "hero-balotas", title: "Bingo para cualquier ocasión", text: "Virtual, presencial o híbrido, desde unos pocos participantes hasta millones.", linkLabel: "Ver bingo", href: "/bingo" },
        { image: "carton-mezclado", title: "Bingos especiales", text: "Juega con imágenes, pistas, palabras o mézclalo todo en un solo cartón.", linkLabel: "Ver modalidades", href: "/bingos-especiales" },
        { image: "servicio-animacion", title: "Photobooth", text: "Cabinas de fotos y video 360 para que tus invitados se lleven un recuerdo inolvidable.", linkLabel: "Ver photobooth", href: "/photobooth" },
      ], { images: true }),
    ], { background: creamBg, layout: { desktop: { gap: "24px" } } }),
    section([
      row([
        column([
          eyebrow("Kinemo"),
          paragraph("Un momento, una experiencia", { layout: { desktop: { fontSize: "clamp(26px, 2.6vw, 36px)", lineHeight: "1.1" } }, appearance: { fontWeight: "300" } }),
        ], { desktop: { width: "34%" } }),
        column([
          heading("¿Buscando cómo impresionar en tu siguiente evento?"),
          n("Row", { content: [button("¡Conversemos!", WHATSAPP_ASESORIA), button("Escríbenos", "/contacto", { variant: "outline" })], layout: { desktop: { gap: "14px", wrap: true }, mobile: { direction: "column", gap: "12px" } }, appearance: {} }),
        ], { desktop: { width: "66%", gap: "28px" } }),
      ]),
    ], {
      background: imageBackground(m, "hero-fondo", { position: { desktop: { x: 50, y: 30 } }, overlay: navyOverlay(0.84) }),
      appearance: { anchorId: "conversemos", ...onNavy },
    }),
  ]);
}

// ---------------------------------------------------------------------------------------
// Bingo
// ---------------------------------------------------------------------------------------
function bingoPage(m: MediaMap): PageData {
  return page("Bingo", [
    pageHero(m, {
      image: "hero-fondo",
      eyebrow: "Bingo Kinemo",
      title: "Bingo para cualquier ocasión",
      text: "Imagina la emoción de marcar tu tarjeta no solo con números, sino también con imágenes que despiertan tu imaginación y desafiantes pistas que te mantienen en vilo en cada ronda.",
      buttons: [button("Quiero un bingo", WHATSAPP_ASESORIA), button("Ver modalidades", "/bingos-especiales", { variant: "outline" })],
    }),
    section([
      row([
        column([
          heading("Un clásico llevado a otro nivel"),
          paragraph("El bingo funciona muy bien en eventos presenciales, virtuales o híbridos; desde una pequeña cantidad de participantes hasta millones, sin necesidad de complicar la experiencia."),
          paragraph("En nuestro mundo de diversión y entretenimiento hemos llevado el querido juego del bingo a un nivel completamente nuevo, que se puede adaptar a muchos momentos, eventos y reuniones."),
          list([
            "El típico cartón de 5×5 ya no es una limitante: puedes tener cartones de diferentes tamaños, incluso de 1×1.",
            "Ya no necesitas cartón: los participantes pueden jugar directamente desde su dispositivo móvil.",
            "Incluye complementos como chat incorporado y actividades interactivas opcionales para multiplicar la experiencia.",
            "Descarga el cartón o juega desde celular, tablet o computador.",
          ]),
        ], { desktop: { width: "56%" } }),
        column([image(m, "carton-numeros", { alt: "Cartón de bingo Kinemo con números", layout: { desktop: { maxWidth: "400px", align: "center" } } })], { desktop: { width: "44%" } }),
      ]),
    ], { background: creamBg }),
    section([
      row([
        column([paragraph("¿Estás listo para experimentar una aventura única donde jugar con imágenes, descifrar pistas y disfrutar de diversas formas de entretenimiento?", { layout: { desktop: { fontSize: "clamp(22px, 2.2vw, 30px)", lineHeight: "1.25" } }, appearance: { fontWeight: "300" } })], { desktop: { width: "55%" } }),
        column([
          heading("¡Entonces estás en el lugar correcto!", "h2", { appearance: { fontFamily: "primary", color: ORANGE } }),
          button("Conversemos", WHATSAPP_ASESORIA),
        ], { desktop: { width: "45%" } }),
      ]),
    ], { background: navyBg, appearance: onNavy }),
    section([
      row([
        column([image(m, "carton-imagenes", { alt: "Cartón de bingo personalizado con imágenes", layout: { desktop: { maxWidth: "380px", align: "center" } } })], { desktop: { width: "42%" } }),
        column([
          eyebrow("Paso 1"),
          heading("Crea y personaliza tu bingo"),
          paragraph("Puedes iniciar creando un bingo estándar con las opciones por defecto, o configurar opciones como el tamaño del cartón o la figura para ganar."),
          heading("Diséñalo con tu imagen", "h3"),
          paragraph("Tienes muchas opciones para que el bingo se vea como lo deseas: cambia los colores, el cabezote, el footer, la imagen de fondo, e incluso la X con la que se marca una casilla puede ser el logo que quieras."),
        ], { desktop: { width: "58%" } }),
      ]),
    ], { background: whiteBg }),
    section([
      eyebrow("Paso 2"),
      heading("¿Cómo se participa?"),
      paragraph("Participar es muy sencillo y se puede hacer de 3 modos, según cómo lo tengas pensado y dónde estén tus participantes."),
      cards(m, [
        { icon: "globe", title: "Virtual", text: "Envía un enlace por WhatsApp, correo, QR o tu medio de comunicación. El participante llega, registra sus datos y empieza a jugar desde su dispositivo." },
        { icon: "ticket", title: "Presencial", text: "Genera masivamente los cartones e imprímelos para entregar, o pide a tu público que escanee un QR para jugar desde su celular." },
        { icon: "layers", title: "Híbrido", text: "Algunos participantes juegan con cartón impreso y otros, muy lejos, disfrutan la misma experiencia. Sin barreras de espacio para conectar." },
      ]),
    ], { background: creamBg, layout: { desktop: { gap: "22px" } } }),
    section([
      row([
        column([
          eyebrow("Paso 3"),
          heading("Ganador y validación automática"),
          paragraph("Una parte vital de cualquier juego es que sea fluido, sin esperas injustificadas. Un proceso manual de validación puede degradar la experiencia; algo fluido, rápido y automático multiplica la satisfacción."),
        ], { desktop: { width: "45%" } }),
        column([
          cards(m, [
            { icon: "check-circle", title: "Cartón virtual", text: "Se canta bingo oprimiendo un botón y el sistema valida de inmediato si el participante es ganador o si fue una llamada en falso." },
            { icon: "shield", title: "Cartón impreso", text: "Cada cartón tiene un código; con él el sistema valida si efectivamente es ganador, agilizando la validación manual." },
          ], { columns: 2, dark: true }),
        ], { desktop: { width: "55%" } }),
      ], undefined, "start"),
    ], { background: navyBg, appearance: onNavy }),
    section([
      row([
        column([
          heading("Formas y figuras para ganar"),
          paragraph("La imaginación es el límite: usa una figura común o crea una totalmente nueva, formando letras de tu organización, un bingo de un solo punto, cuatro cubos, una columna… Todo depende de tus objetivos, la cantidad de bingos de la jornada, los premios y el tiempo disponible."),
        ], { desktop: { width: "50%" } }),
        column([
          heading("Números u otros elementos aleatorios"),
          paragraph("El bingo se puede jugar con diferentes elementos que le dan aún más flexibilidad:"),
          list(["Números sin límite", "Texto: cualquier palabra en cada casilla", "Imágenes de cualquier tipo", "Colores"]),
          paragraph("Y lo mejor: se pueden mezclar para una experiencia más dinámica y llamativa."),
        ], { desktop: { width: "50%" } }),
      ], undefined, "start"),
    ], { background: whiteBg }),
    section([
      eyebrow("Preparación"),
      heading("Generación de cartones"),
      paragraph("Una tarea necesaria y de cuidado para el correcto funcionamiento del juego. El sistema permite asignar o generar los cartones de diferentes maneras:"),
      cards(m, [
        { icon: "download", title: "Generación por adelantado", text: "Crea un número determinado de cartones por adelantado para imprimirlos, enviarlos por correo, venderlos o la dinámica que tengas en mente." },
        { icon: "zap", title: "Generación al ingresar", text: "Cuando un participante se registra, se le genera automáticamente un cartón que puede usar para jugar varias veces, sin preparación previa." },
      ], { columns: 2 }),
    ], { background: creamBg, layout: { desktop: { gap: "22px" } } }),
    section([
      row([
        column([
          eyebrow("El centro del show"),
          heading("Balotera"),
          paragraph("La balotera es el punto focal del bingo: debe ser llamativa, mantener cautivos a los jugadores y a la vez ser práctica. Por eso tenemos una balotera digital altamente personalizable."),
          list([
            "Bingos virtuales: animaciones, chat y emojis para reacciones que mantienen al jugador conectado.",
            "Bingos presenciales: proyéctala en videobeam, televisor, pantalla LED o ejecútala desde el celular.",
          ]),
        ], { desktop: { width: "55%" } }),
        column([image(m, "hero-balotas", { alt: "Balotas de bingo de colores", aspectRatio: "1/1" })], { desktop: { width: "45%" } }),
      ]),
    ], { background: whiteBg }),
    contactSection(),
  ]);
}

// ---------------------------------------------------------------------------------------
// Bingos especiales
// ---------------------------------------------------------------------------------------
type Detail = { title: string; text: string };

function modality(m: MediaMap, title: string, id: string, details: Detail[], imageFirst: boolean, bg: object) {
  const visual = column([image(m, `carton-${id}`, { alt: `Cartón de ${title.toLowerCase()}`, layout: { desktop: { maxWidth: "380px", align: "center" }, mobile: { maxWidth: "300px" } } })], { desktop: { width: "40%" } });
  const copy = column([
    heading(title),
    ...details.flatMap(({ title: t, text }) => [heading(t, "h3"), paragraph(text)]),
  ], { desktop: { width: "60%", gap: "14px" }, mobile: { gap: "12px" } });
  return section([row(imageFirst ? [visual, copy] : [copy, visual])], { background: bg, appearance: { anchorId: `bingo-${id}` } });
}

const cardsDescription = "Generación automática y aleatoria de cartones. Llénalo de manera virtual o descárgalo si prefieres llenarlo a mano.";

function especialesPage(m: MediaMap): PageData {
  return page("Bingos especiales", [
    pageHero(m, {
      image: "hero-fondo",
      eyebrow: "Explora otras maneras de jugar bingo",
      title: "Bingos especiales",
      text: "¿Cansado de tener el mismo formato de siempre? ¡Sorprende a tu público! Kinemo mejora la experiencia de jugar bingo en cualquier ocasión: eventos virtuales y presenciales.",
      buttons: [button("Conversemos", WHATSAPP_ASESORIA), button("Ver modalidades", "#bingo-imagenes", { variant: "outline" })],
    }),
    section([
      eyebrow("Nuevas maneras de jugar"),
      heading("¡Revolucionamos la manera de jugar bingo!"),
      paragraph("Aprovecha las diferentes formas de configurarlo que tenemos para ti y dale a tu público un momento inigualable. No te limites jugando con números al azar: crea mejores experiencias con imágenes, pistas o preguntas, haciéndolo más llamativo y con mayor impacto en tu evento."),
      grid(["imagenes", "palabras", "numeros", "mezclado", "pistas"].map((id) => image(m, `carton-${id}-mini`, { radius: "14px", alt: `Cartón de bingo: ${id}` })), {
        desktop: { columns: 5, gap: "14px", margin: { top: "20px" } },
        tablet: { columns: 5, gap: "10px" },
        mobile: { columns: 2, gap: "10px" },
      }),
    ], { background: creamBg, appearance: { anchorId: "intro-bingos" }, layout: { desktop: { gap: "20px" } } }),
    section([
      row([
        column([
          n("Icon", { name: "users", size: 26, color: NAVY, background: ORANGE, href: "", label: "", layout: {}, appearance: {} }),
          heading("Bingo presencial", "h2"),
          paragraph("En el desarrollo del bingo presencial te ofrecemos:"),
          list(["Una experiencia diferente", "Proyección del bingo", "Sin elementos adicionales como balotera o tablero digital", "Cartón físico o cartón virtual en el celular", "Validación de ganadores en segundos"]),
        ]),
        column([
          n("Icon", { name: "video", size: 26, color: NAVY, background: ORANGE, href: "", label: "", layout: {}, appearance: {} }),
          heading("Bingo virtual", "h2"),
          paragraph("El participante podrá simultáneamente:"),
          list(["Participar en el chat del evento", "Consultar reglamento y premios", "Revisar las balotas que han salido", "Ver la transmisión del evento", "Completar el cartón", "Cantar bingo"]),
        ]),
      ], "clamp(32px, 6vw, 96px)", "start"),
    ], { background: navyBg, appearance: onNavy }),
    section([
      heading("Maneras de jugar"),
      paragraph("¿Por qué conformarse con una sola modalidad cuando puedes tenerlo todo? Nuestros bingos mixtos te ofrecen una mezcla irresistible de números, palabras e imágenes: ¡una experiencia única y adictiva!"),
      button("Conoce cómo funciona", "#bingo-imagenes"),
    ], { background: whiteBg, layout: { desktop: { gap: "20px", padding: { bottom: "24px" } } } }),
    modality(m, "Bingo con imágenes", "imagenes", [
      { title: "Sorprende a tu público", text: "Revive la experiencia de jugar una lotería a través de la plataforma, con imágenes completamente personalizadas para darle un toque exclusivo a tu empresa o evento." },
      { title: "Juega con las imágenes", text: "Juega con tus patrocinadores, tu imagen corporativa o fotos de tus asistentes: son muchas las posibilidades para sacarle el jugo a este tipo de bingo." },
      { title: "Configúralo de manera sencilla", text: "Solo carga tus imágenes, selecciona este tipo de bingo y listo. Tus asistentes ya podrán jugar." },
    ], true, whiteBg),
    modality(m, "Bingo con pistas", "pistas", [
      { title: "Prueba los conocimientos de tus asistentes", text: "Completa el bingo con las preguntas que se hacen desde el host." },
      { title: "Dos actividades en una", text: "Tus asistentes juegan cultura general mientras, al mismo tiempo, participan en el bingo." },
      { title: "Conectados en todo momento", text: "Se requiere máxima concentración para llenar el cartón con la respuesta correcta de cada pregunta: un descuido puede hacer perder la oportunidad de ganar." },
    ], false, creamBg),
    modality(m, "Bingo con números", "numeros", [
      { title: "Bingo tradicional", text: "El bingo más conocido y jugado, listo para jugar, con balotera digital que facilita el juego y evita engorrosas preparaciones." },
      { title: "Rompe las reglas", text: "Juega con diferente cantidad de balotas, números y reglas para variar la dificultad o la duración, según tu estrategia comercial, educativa o de diversión." },
      { title: "Configura el cartón", text: "Juega con las columnas y filas para generar cartones a la medida de tus necesidades." },
    ], true, whiteBg),
    modality(m, "Mezclado", "mezclado", [
      { title: "Números, palabras e imágenes", text: "¿Quieres algo más llamativo? Mezcla todas nuestras modalidades para hacer un bingo totalmente innovador." },
      { title: "Sorprende a tus participantes", text: "Cartones y balotas que mezclan preguntas, imágenes y números: vive una experiencia diferente jugando bingo." },
      { title: "Conecta con tus participantes", text: "Preguntas, imágenes, cartones, transmisión, chat y juegos en una sola actividad." },
    ], false, creamBg),
    section([
      row([
        column([eyebrow("Kinemo"), heading("Presentes en todos los momentos")], { desktop: { width: "45%" } }),
        column([
          cards(m, [
            { icon: "card", title: "Cartones", text: cardsDescription },
            { icon: "target", title: "Balotera", text: "Las balotas salen de forma aleatoria para garantizar transparencia y agilidad, con un conteo de las que ya han salido." },
          ], { columns: 2, dark: true }),
        ], { desktop: { width: "55%" } }),
      ]),
    ], {
      background: imageBackground(m, "presentes-fondo", { position: { desktop: { x: 50, y: 34 } }, overlay: navyOverlay(0.82) }),
      appearance: { anchorId: "presentes", ...onNavy },
    }),
    section([
      eyebrow("Servicios adicionales"),
      heading("Te acompañamos en todo el evento"),
      cards(m, [
        { image: "servicio-escenarios", title: "Escenarios", text: "Disponemos de diferentes estudios de grabación para la producción del evento." },
        { image: "servicio-animacion", title: "Animación", text: "Un amplio catálogo de presentadores con trayectoria y experiencia en el desarrollo de bingos." },
        { image: "servicio-produccion", title: "Producción", text: "Productores y equipo de soporte tecnológico acompañando el desarrollo del evento." },
      ], { images: true }),
    ], { background: whiteBg, layout: { desktop: { gap: "22px" } } }),
    contactSection(),
  ]);
}

// ---------------------------------------------------------------------------------------
// Photobooth
// ---------------------------------------------------------------------------------------
function photoboothPage(m: MediaMap): PageData {
  return page("Photobooth", [
    pageHero(m, {
      image: "presentes-fondo",
      y: 25,
      eyebrow: "Cabina de fotos",
      title: "Photobooth",
      text: "Capturamos tus momentos más preciosos y los convertimos en recuerdos inolvidables que trascienden el tiempo.",
      buttons: [button("Quiero contactarme con un asesor", WHATSAPP_ASESORIA)],
    }),
    section([
      row([
        column([heading("Tu evento, una sensación")], { desktop: { width: "40%" } }),
        column([
          paragraph("Desde elegantes bodas y animadas fiestas hasta eventos corporativos, nuestras cabinas de fotos y video logran que tu evento sea una sensación. Agrega elementos interactivos donde tus invitados generarán historias y recuerdos alrededor de tu evento."),
          paragraph("No dejes que tus momentos más especiales se desvanezcan: ¡haz que cada foto y video sea un tesoro y tu evento será recordado para siempre!"),
          richText("<blockquote><p>¡Revive la magia una y otra vez con nuestras fotos impresas y digitales, y conserva para siempre esos instantes que te hacen sonreír!</p></blockquote>", { desktop: { fontSize: "21px" } }),
        ], { desktop: { width: "60%" } }),
      ], undefined, "start"),
    ], { background: creamBg }),
    section([
      row([
        column([
          n("Icon", { name: "star", size: 26, color: NAVY, background: ORANGE, href: "", label: "", layout: {}, appearance: {} }),
          heading("Fotos"),
          paragraph("Agrega un photobooth llamativo para que tus invitados se lleven un recuerdo inolvidable. Las cabinas agregan marcos y efectos, tienen varios formatos (secuencias, diferentes tamaños) y al tomar la foto generan un QR para llevársela o imprimirla en el lugar."),
        ]),
        column([
          n("Icon", { name: "play", size: 26, color: NAVY, background: ORANGE, href: "", label: "", layout: {}, appearance: {} }),
          heading("Videos"),
          paragraph("Nuestras cabinas de video generan momentos increíbles agregando efectos y movimiento. Al terminar la grabación, el photobooth genera un QR para llevarse el video, subirlo a redes y compartirlo con amigos."),
        ]),
      ], "clamp(32px, 6vw, 96px)", "start"),
    ], { background: navyBg, appearance: onNavy }),
    section([
      eyebrow("Tipos de cabinas"),
      heading("Elige tu photobooth"),
      cards(m, [
        { icon: "star", title: "Photobooth", text: "Fotos con marcos y efectos de tu evento, en secuencias o diferentes tamaños, listas para llevar con un QR o impresas en el lugar." },
        { icon: "play", title: "Photobooth 360", text: "Plataforma giratoria con iluminación que rota mientras tus asistentes se divierten, creando videos cortos y boomerangs con los efectos de tu evento." },
        { icon: "sparkles", title: "Espejo mágico", text: "Una cabina con espejo e iluminación increíble que muestra cómo vas a quedar antes de la foto para lograr la mejor pose." },
      ]),
    ], { background: whiteBg, layout: { desktop: { gap: "22px" } } }),
    contactSection(),
  ]);
}

// ---------------------------------------------------------------------------------------
// Contacto
// ---------------------------------------------------------------------------------------
function contactoPage(m: MediaMap): PageData {
  return page("Contacto", [
    pageHero(m, { image: "hero-fondo", eyebrow: "Get in touch", title: "Contáctanos" }),
    section([
      row([
        column([
          heading("¡Hablemos!"),
          paragraph("Estamos contentos de poder ayudarte, organizando y sugiriendo actividades para tu evento o encuentro. No dudes en preguntarnos cualquier inquietud: siempre son bienvenidas las personas que quieren brindar los mejores momentos a sus invitados."),
          list(["Bogotá, Colombia", "+57 300 216 2757"]),
          button("Escríbenos por WhatsApp", WHATSAPP_CONTACTO, { icon: "whatsapp", iconPosition: "left" }),
        ], { desktop: { width: "45%" } }),
        column([
          n("Form", {
            formId: "contacto",
            fields: [
              { label: "Nombre", name: "nombre", type: "text", required: true, placeholder: "", options: "" },
              { label: "Apellido", name: "apellido", type: "text", required: false, placeholder: "", options: "" },
              { label: "Correo", name: "email", type: "email", required: true, placeholder: "", options: "" },
              { label: "Teléfono", name: "telefono", type: "tel", required: false, placeholder: "", options: "" },
              { label: "Mensaje o pregunta", name: "mensaje", type: "textarea", required: false, placeholder: "Cuéntanos sobre tu evento", options: "" },
            ],
            submitLabel: "Enviar",
            successMessage: "¡Gracias! Te contactaremos pronto.",
            buttonVariant: "primary",
            layout: { desktop: { maxWidth: "100%", padding: { top: "32px", bottom: "32px", left: "32px", right: "32px" } }, mobile: { padding: { top: "22px", bottom: "22px", left: "20px", right: "20px" } } },
            appearance: { background: WHITE, border: { color: "#E3DDCF", width: "1px", radius: "20px" }, shadow: "theme" },
          }),
        ], { desktop: { width: "55%" } }),
      ], undefined, "start"),
    ], { background: creamBg }),
  ]);
}

// ---------------------------------------------------------------------------------------
// Sitio
// ---------------------------------------------------------------------------------------
export type SitePage = { id: string; slug: string; name: string; description: string; ogImage: string; data: (m: MediaMap) => PageData };

export const SITE_PAGES: SitePage[] = [
  { id: DEMO_SLUG, slug: DEMO_SLUG, name: "Inicio", description: DEMO_DESCRIPTION, ogImage: "presentes-fondo", data: homePage },
  { id: "bingo", slug: "bingo", name: "Bingo", description: "Bingo para cualquier ocasión: virtual, presencial o híbrido.", ogImage: "hero-balotas", data: bingoPage },
  { id: "bingos-especiales", slug: "bingos-especiales", name: "Bingos especiales", description: "Bingos con imágenes, pistas, números o mezclados para sorprender a tu público.", ogImage: "carton-mezclado", data: especialesPage },
  { id: "photobooth", slug: "photobooth", name: "Photobooth", description: "Cabinas de fotos y video 360 para tus eventos.", ogImage: "presentes-fondo", data: photoboothPage },
  { id: "contacto", slug: "contacto", name: "Contacto", description: "Contáctanos para organizar tu próximo evento.", ogImage: "hero-fondo", data: contactoPage },
];

/** Compatibilidad: la página demo principal. */
export function demoPage(m: MediaMap): PageData {
  return homePage(m);
}

export function templates(m: MediaMap) {
  return [
    {
      id: "tpl-modalidad-bingo",
      name: "Landing de modalidad de bingo",
      category: "bingo",
      description: "Encabezado, presentación de una modalidad con su cartón y contacto.",
      data: page("Modalidad de bingo", [
        pageHero(m, { image: "hero-fondo", eyebrow: "Bingo", title: "Modalidad de bingo", text: "Presenta la experiencia de bingo que pueden jugar tus participantes." }),
        modality(m, "Así se juega", "imagenes", [
          { title: "Personaliza tus cartones", text: "Describe cómo puedes adaptar los cartones al evento." },
          { title: "Explica la dinámica", text: "Agrega las reglas y los pasos para participar." },
        ], true, whiteBg),
        contactSection(),
      ]),
    },
    {
      id: "tpl-servicio-magnetic",
      name: "Página de servicio",
      category: "servicios",
      description: "Encabezado, beneficios del servicio y botones de asesoría.",
      data: page("Servicio", [
        pageHero(m, { image: "presentes-fondo", eyebrow: "Servicio", title: "Nombre del servicio", text: "Describe el servicio y cómo acompaña el desarrollo del evento." }),
        section([
          heading("Beneficios"),
          cards(m, [
            { icon: "star", title: "Beneficio uno", text: "Descripción breve." },
            { icon: "users", title: "Beneficio dos", text: "Descripción breve." },
            { icon: "zap", title: "Beneficio tres", text: "Descripción breve." },
          ]),
        ], { background: whiteBg, layout: { desktop: { gap: "22px" } } }),
        contactSection(),
      ]),
    },
  ];
}
