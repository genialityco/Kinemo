import type { GlobalSettings, NavLink } from "@/lib/model/settings";
import { EMPTY_SETTINGS } from "@/lib/model/settings";
import type { MediaRef, PageData } from "@/lib/model/types";
import { newBlockId, type ComponentNode } from "@/lib/serialization/page-data";
import type { Background, ResponsiveBox } from "@/builder/styles/types";
import type { BlockType } from "@/builder/schema";
import type { PageLayoutOverrides } from "@/builder/site/LandingShell";

export const DEMO_SLUG = "bingos-especiales";
export const DEMO_NAME = "Bingos Especiales";
export const DEMO_DESCRIPTION = "¿Cansado de tener el mismo formato de siempre?";

const ACCENT = "#F7941D";
const TEXT = "#231F20";
const GRAY = "#D1D2D4";
const SURFACE = "#F2F2F2";
const DARK = "#1E1E1E";
const CONTACT = "https://wa.me/573017036890";
const CONTENT_WIDTH = "clamp(734px, 69vw, 1000px)";

export type MediaMap = Record<string, MediaRef | null>;
type Props = Record<string, unknown>;

const n = (type: BlockType, props: Props): ComponentNode => ({ type, props: { id: newBlockId(type), ...props } });
const heading = (text: string, level: "h1" | "h2" | "h3" = "h2", extra: Props = {}) =>
  n("Heading", { text, level, layout: {}, appearance: { fontFamily: "primary" }, ...extra });
const paragraph = (text: string, extra: Props = {}) => n("Paragraph", { text, layout: {}, appearance: {}, ...extra });
const richText = (body: string, layout: ResponsiveBox) => n("RichText", { body, layout, appearance: {} });
const button = (label: string, href: string, extra: Props = {}) =>
  n("Button", { label, href, variant: "primary", newTab: false, icon: "", iconPosition: "right", layout: {}, appearance: {}, ...extra });
const section = (content: ComponentNode[], extra: Props = {}) =>
  n("Section", { content, contained: true, tag: "section", background: { type: "none" }, layout: {}, appearance: {}, ...extra });
const column = (content: ComponentNode[], layout: ResponsiveBox = {}, extra: Props = {}) =>
  n("Column", { content, layout, appearance: {}, ...extra });
const row = (content: ComponentNode[], gap: string) =>
  n("Row", { content, layout: { desktop: { direction: "row", wrap: false, gap }, tablet: { gap: "28px" }, mobile: { direction: "column", gap: "24px" } }, appearance: {} });
const grid = (content: ComponentNode[], layout: ResponsiveBox) => n("Grid", { content, layout, appearance: {} });
const image = (m: MediaMap, id: string, extra: Props = {}) =>
  n("Image", { image: m[id] ?? null, alt: "", caption: "", fit: "cover", aspectRatio: "auto", radius: "", href: "", newTab: false, priority: false, layout: {}, appearance: {}, ...extra });
const list = (items: string[]) =>
  n("List", { items: items.map((text) => ({ text })), style: "bullet", icon: "", iconColor: "", layout: {}, appearance: {} });
const navLink = (id: string, label: string, href: string, highlight = false): NavLink =>
  ({ id, label, href, highlight, newTab: false, children: [] });

export function demoSettings(m: MediaMap = {}): GlobalSettings {
  const { theme, navbar, footer } = EMPTY_SETTINGS;
  return {
    ...EMPTY_SETTINGS,
    theme: {
      ...theme,
      fonts: { primary: "Inter", secondary: "Montserrat" },
      colors: { primary: ACCENT, secondary: DARK, accent: ACCENT, text: TEXT, muted: "#403C3D", background: GRAY, surface: SURFACE, border: "#D1D2D4" },
      headings: {
        ...theme.headings,
        h1: { size: { desktop: "clamp(76px, 7.5vw, 104px)", tablet: "68px", mobile: "clamp(46px, 12vw, 62px)" }, weight: 300, lineHeight: "0.85", letterSpacing: "-0.025em" },
        h2: { size: { desktop: "clamp(58px, 5.85vw, 80px)", tablet: "clamp(44px, 6vw, 60px)", mobile: "clamp(36px, 8.8vw, 52px)" }, weight: 300, lineHeight: "0.96", letterSpacing: "-0.022em" },
        h3: { size: { desktop: "clamp(22px, 2.15vw, 28px)", mobile: "21px" }, weight: 700, lineHeight: "1.2", letterSpacing: "-0.035em" },
      },
      body: { size: { desktop: "clamp(16px, 1.45vw, 19px)", mobile: "16px" }, lineHeight: "1.3", weight: 400 },
      layout: {
        ...theme.layout,
        containerMaxWidth: CONTENT_WIDTH,
        sectionPaddingY: { desktop: "28px", tablet: "26px", mobile: "23px" },
        gutter: { desktop: "28px", mobile: "24px" },
        radius: "20px",
        shadow: "0 2px 14px rgba(30,30,30,.24)",
      },
      buttons: {
        ...theme.buttons,
        radius: "999px", paddingY: "20px", paddingX: "clamp(22px, 4.7vw, 54px)", fontSize: "clamp(18px, 2.1vw, 24px)", fontWeight: 700,
        primary: { background: ACCENT, color: TEXT, border: ACCENT, hoverBackground: "#FFAB45", hoverColor: TEXT },
        secondary: { background: DARK, color: "#FFFFFF", border: DARK, hoverBackground: TEXT, hoverColor: "#FFFFFF" },
        outline: { ...theme.buttons.outline, color: TEXT, border: TEXT, hoverBackground: DARK },
      },
    },
    navbar: {
      ...navbar,
      enabled: true,
      style: "transparent",
      sticky: false,
      logo: m["logo-kinemo"] ?? null,
      logoText: "Kinemo",
      links: [navLink("home", "Home", "/#inicio"), navLink("bingo", "BINGO", `/${DEMO_SLUG}`, true), navLink("contacto", "Contacto", "#contacto")],
      colors: { background: GRAY, text: TEXT, hover: ACCENT, transparentText: "#504D4E" },
      fontSize: "13px",
      gap: "30px",
      paddingY: "14px",
      maxWidth: `calc(${CONTENT_WIDTH} + 56px)`,
      collapseAt: "mobile",
      mobileMenu: "dropdown",
    },
    footer: {
      ...footer,
      enabled: true,
      about: "mnet\nBy Geniality",
      columns: [{ id: "geniality", title: "GEN.iality\nCREA Y COMPARTE", links: [] }],
      colors: { background: "#FFFFFF", text: TEXT, muted: TEXT, link: "#176287" },
      paddingY: "22px",
      maxWidth: CONTENT_WIDTH,
    },
    site: { ...EMPTY_SETTINGS.site, siteName: "Magnetic · Bingos especiales", homeSlug: DEMO_SLUG },
  };
}

const imageBackground = (m: MediaMap, id: string, extra: Partial<Background> = {}): Background =>
  ({ type: "image", image: m[id] ?? null, ...extra });
const white = { type: "color", color: "#FFFFFF" };
const introText = {
  desktop: { fontSize: "clamp(28px, 2.75vw, 36px)", lineHeight: "1.15", maxWidth: "660px" },
  mobile: { fontSize: "22px", lineHeight: "1.25" },
};

type Detail = { title: string; text: string };

function modality(m: MediaMap, title: string, id: string, details: Detail[], imageFirst: boolean) {
  const visual = column([image(m, `carton-${id}`, { layout: { desktop: { maxWidth: "420px" }, mobile: { maxWidth: "320px" } } })], { desktop: { width: "41%" } });
  const copy = column(details.flatMap(({ title, text }) => [
    heading(title, "h3"),
    paragraph(text, { layout: { desktop: { margin: { bottom: "12px" } } } }),
  ]), { desktop: { width: "54%", gap: "16px" }, mobile: { gap: "12px" } });
  return section([
    heading(title),
    row(imageFirst ? [visual, copy] : [copy, visual], "clamp(42px, 5vw, 74px)"),
  ], { background: white, appearance: { anchorId: `bingo-${id}` }, layout: { desktop: { gap: "36px" }, mobile: { gap: "20px" } } });
}

const cardsDescription = [
  "Generación de cartones de forma aleatoria automáticamente",
  "Podrás llenar tú cartón de manera virtual",
  "Descarga el cartón si prefieres llenarlo de manera manual",
];

function featureCard(title: string, lines: string[]) {
  return column([heading(title, "h3"), ...lines.map((text) => paragraph(text))], {
    desktop: { gap: "20px", padding: { top: "26px", bottom: "26px", left: "clamp(20px, 3vw, 34px)", right: "clamp(20px, 3vw, 34px)" } },
    mobile: { gap: "14px" },
  }, { appearance: { background: "#FFFFFF", border: { color: "var(--lp-color-accent)", width: "4px 0 0", radius: "20px" }, shadow: "theme" } });
}

function service(m: MediaMap, id: string, title: string, text: string) {
  return column([
    image(m, `servicio-${id}`, { aspectRatio: "4/3", radius: "12px" }),
    heading(title, "h3"),
    paragraph(text),
  ], { desktop: { gap: "20px" }, mobile: { gap: "14px" } });
}

function contactSection() {
  const layout: ResponsiveBox = {
    desktop: { minHeight: "42px", fontSize: "14px", padding: { top: "10px", bottom: "10px", left: "26px", right: "26px" } },
    mobile: { align: "center", maxWidth: "100%" },
  };
  return section([
    richText("<p>¡Permítenos transformar la manera de realizar <strong>BINGOS</strong> en tu empresa!</p>", {
      desktop: { align: "center", textAlign: "center", maxWidth: "720px", fontSize: "clamp(36px, 3.8vw, 50px)", lineHeight: "0.98" },
      tablet: { maxWidth: "640px" },
      mobile: { fontSize: "30px", lineHeight: "1.05" },
    }),
    n("Row", { content: [
      button("SOLICITAR ASESORÍA", CONTACT, { layout }),
      button("Whatsapp: +57 3017036890", CONTACT, { layout, newTab: true }),
    ], layout: { desktop: { justify: "center", gap: "18px", wrap: true }, mobile: { direction: "column", gap: "12px" } }, appearance: {} }),
  ], {
    background: { type: "color", color: "var(--lp-color-bg)" },
    appearance: { anchorId: "contacto", fontWeight: "300", color: "var(--lp-color-muted)" },
    layout: { desktop: { gap: "28px", padding: { top: "38px", bottom: "40px" } }, mobile: { gap: "24px" } },
  });
}

function page(title: string, content: ComponentNode[]): PageData {
  const props: PageLayoutOverrides = { title, navbar: "global", sidebar: "global", footer: "global" };
  return { root: { props }, content };
}

export function demoPage(m: MediaMap): PageData {
  return page(DEMO_NAME, [
    section([
      n("HeroImage", {
        ariaLabel: "Bingo mnet de Magnetic",
        background: imageBackground(m, "hero-bingo", { position: { desktop: { x: 50, y: 0 } } }),
        contentPosition: {},
        content: [],
        layout: {
          desktop: { height: "clamp(36.53vw, 60vh, 40.2vw)" },
          tablet: { height: "calc(36.53vw + 45px)" },
          mobile: { height: "calc(36.53vw + 54px)" },
        },
        appearance: {},
      }),
    ], {
      contained: false,
      layout: { desktop: { padding: { top: "0px", right: "0px", bottom: "0px", left: "0px" } } },
      background: imageBackground(m, "hero-fondo", { position: { desktop: { x: 50, y: 0 } } }),
      appearance: { anchorId: "inicio", background: "var(--lp-color-bg)" },
    }),
    section([
      heading(DEMO_NAME, "h1", { layout: { desktop: { maxWidth: "5.4em" } } }),
      richText("<p>EXPLORA OTRAS MANERAS DE <strong>JUGAR BINGO</strong></p>", {
        desktop: { fontSize: "clamp(20px, 1.95vw, 24px)", margin: { top: "-8px" } }, mobile: { fontSize: "17px", margin: { top: "0px" } },
      }),
      paragraph(DEMO_DESCRIPTION, { layout: introText }),
      richText("<p>¡Sorprende a tu público! <strong>MAGNETIC</strong> mejora la experiencia para jugar bingo en cualquier ocasión eventos virtuales, presenciales</p>", introText),
      button("Conversemos!", "#contacto"),
    ], {
      background: white,
      appearance: { anchorId: "intro-bingos", fontWeight: "300" },
      layout: { desktop: { gap: "25px", padding: { top: "36px", bottom: "0px" } }, mobile: { gap: "20px", padding: { top: "28px" } } },
    }),
    section([
      heading("Nuevas maneras de jugar"),
      paragraph("¡Revolucionamos la manera de jugar bingo! Aprovecha las diferentes formas de configurarlo que tenemos para tí, para darle a tu público un momento inigualable. ¡No te limites jugando con números al azar! crea mejores experiencias con imágenes, pistas o preguntas, haciéndolo más llamativo y aportando mayor impacto dentro de tu evento."),
    ], { background: white, layout: { desktop: { gap: "30px", padding: { top: "20px", bottom: "0px" } }, mobile: { gap: "18px", padding: { top: "32px" } } } }),
    section([
      grid(["imagenes", "palabras", "numeros", "mezclado", "pistas"].map((id) => image(m, `carton-${id}-mini`)), {
        desktop: { columns: 5, gap: "6px", maxWidth: "clamp(908px, 85vw, 1220px)", align: "center" },
        tablet: { columns: 5 },
        mobile: { columns: 3, gap: "8px" },
      }),
    ], { contained: false, background: white, layout: { desktop: { padding: { top: "58px", bottom: "28px" } }, mobile: { padding: { top: "24px", bottom: "12px" } } } }),
    section([
      row([
        column([
          heading("Bingo Presencial", "h2", { layout: { desktop: { maxWidth: "6em" }, mobile: { maxWidth: "100%" } } }),
          paragraph("En el desarrollo del bingo presencial te ofrecemos"),
          list([
            "Una experiencia diferente",
            "Proyección del bingo",
            "No necesitará de elementos adicionales como balotera o tablero digital",
            "Cartón físico / Cartón virtual mobile",
            "Validación de ganadores en segundos",
          ]),
        ], { desktop: { gap: "20px" }, mobile: { gap: "14px" } }),
        column([
          heading("Bingo Virtual", "h2", { layout: { desktop: { maxWidth: "4.5em" }, mobile: { maxWidth: "100%" } } }),
          paragraph("El participante podrá simultáneamente:"),
          list([
            "Participar en el chat del evento",
            "Consultar reglamento – premios",
            "Revisar balotas que hayan salido",
            "Ver transmisión del evento",
            "Completar el cartón",
            "Cantar bingo",
          ]),
        ], { desktop: { gap: "20px" }, mobile: { gap: "14px" } }),
      ], "70px"),
    ], { background: white }),
    section([
      heading("Maneras de jugar"),
      paragraph("¿Por qué conformarse con una sola modalidad cuando puedes tenerlo todo? Nuestros bingos mixtos te ofrecen una mezcla irresistible de números, palabras e imágenes, ¡una experiencia única y adictiva!"),
      button("Conoce cómo funciona", "#bingo-imagenes"),
    ], { background: white, layout: { desktop: { gap: "22px" }, mobile: { gap: "18px" } } }),
    modality(m, "Bingo con imágenes", "imagenes", [
      { title: "Sorprende a tu público", text: "Revive la experiencia de jugar una lotería a través de la plataforma, con imágenes completamente personalizadas para darle un toque exclusivo a tu empresa o evento." },
      { title: "Juega con las imágenes", text: "Puedes aprovechar, para jugar con tus patrocinadores, imagen corporativa, fotos de tus asistentes, en fin son muchas las posibilidades para que puedas sacarle el jugo a este tipo de BINGO" },
      { title: "Configúralo de manera sencilla", text: "Solo debes cargar tus imágenes, seleccionar este tipo de BINGO y es todo. Ya tus asistentes podrán jugar" },
    ], true),
    modality(m, "Bingo con pistas", "pistas", [
      { title: "Prueba los conocimientos de tus asistentes", text: "Pon a prueba tu conocimiento y completa el bingo con las preguntas que se hagan desde el host." },
      { title: "Dos actividades en una", text: "Haz mucho más entretenida la actividad, esta opción de BINGO, permite que tus asistentes jueguen cultura general, mientras que al mismo tiempo participa en el BINGO." },
      { title: "Tus asistentes conectados en todo momento", text: "Este tipo de BINGO permite que tus asistentes no se desconecten del evento, se requiere una máxima concentración para ir llenando el cartón con la respuesta correcta de cada pregunta, un descuido puede hacer que pierdas la oportunidad de ganar" },
    ], false),
    modality(m, "Bingo con números", "numeros", [
      { title: "Bingo Tradicional", text: "El Bingo más conocido y jugado, viene listo para jugar, con balotera digital que facilita el juego, y evita engorrosas preparaciones." },
      { title: "Bingo con números / rompe las reglas", text: "Más allá del bingo tradicional puedes jugar bingos con diferentes cantidad de balotas, diferentes números y diferentes reglas. para variar la dificultad, o el tiempo de duración del bingo, o según tu estrategía comercial, educativa o de diversión." },
      { title: "Configura el cartón", text: "Puedes jugar con las columnas y filas para generar cartones, de esta manera ofrecerás un bingo diferente y acorde a tus necesidades" },
    ], true),
    modality(m, "Mezclado", "mezclado", [
      { title: "Números, palabras e imágenes", text: "¿Quieres algo más llamativo? Pues esta opción te permite mezclar todas nuestras modalidades para hacer un bingo totalmente innovador para tus eventos." },
      { title: "Sorprende a tus participantes", text: "Con cartones y balotas que mezclan preguntas, imágenes y números. Vive una experiencia diferente jugando BINGO" },
      { title: "Conecta con tus participantes", text: "Configura el bingo con preguntas para tus asistentes, divierte a tus asistentes con imágenes. Brinda una experiencia completa con cartones, transmisión, chat, y juegos en una sola actividad" },
    ], false),
    section([
      row([
        column([paragraph("magnetic", {
          layout: { desktop: { align: "end", fontSize: "clamp(30px, 3.65vw, 46px)", lineHeight: "1" }, mobile: { align: "start", fontSize: "28px" } },
          appearance: { fontWeight: "800", letterSpacing: "-0.085em" },
        })], { desktop: { width: "28%" } }),
        column([heading("Presentes en todos los momentos", "h2", {
          layout: { desktop: { maxWidth: "6.3em", fontSize: "clamp(64px, 6.3vw, 86px)", lineHeight: "0.86" }, tablet: { fontSize: "clamp(48px, 6.3vw, 64px)" }, mobile: { fontSize: "clamp(38px, 10vw, 54px)" } },
          appearance: { fontFamily: "primary", fontWeight: "800" },
        })], { desktop: { width: "65%" } }),
      ], "40px"),
    ], {
      background: imageBackground(m, "presentes-fondo", { position: { desktop: { x: 50, y: 34 } }, overlay: { enabled: true, color: DARK, opacity: 0.62 } }),
      appearance: { anchorId: "presentes", background: DARK, color: "#FFFFFF" },
      layout: {
        desktop: { padding: { top: "clamp(82px, 8.7vw, 120px)", bottom: "clamp(82px, 8.7vw, 120px)" } },
        mobile: { padding: { top: "54px", bottom: "54px" } },
      },
    }),
    section([
      grid([
        featureCard("Cartones", cardsDescription),
        featureCard("Balotera", [
          "De manera aleatoria se mostrarán las balotas, con el fin de garantizar transparencia y agilidad",
          "Tenemos una sección que permite ver el conteo de las balotas que han salido",
        ]),
        featureCard("Cartones", cardsDescription),
      ], { desktop: { columns: 3, gap: "30px" }, tablet: { gap: "18px" }, mobile: { columns: 1 } }),
    ], { background: { type: "color", color: "var(--lp-color-surface)" }, layout: { desktop: { padding: { top: "42px", bottom: "40px" } }, mobile: { padding: { top: "26px", bottom: "26px" } } } }),
    section([
      heading("Servicios Adicionales"),
      grid([
        service(m, "escenarios", "Escenarios", "Disponemos de diferentes estudios de grabación para la producción del evento"),
        service(m, "animacion", "Animación", "Contamos con un amplio catálogo de presentadores con mucha trayectoria y experiencia en el desarrollo de bingos"),
        service(m, "produccion", "Producción", "Los mejores profesionales acompañando el desarrollo del evento, contamos con productores y equipo de soporte tecnológico"),
      ], { desktop: { columns: 3, gap: "29px" }, tablet: { gap: "18px" }, mobile: { columns: 1, gap: "28px" } }),
    ], { background: white, layout: { desktop: { padding: { top: "38px", bottom: "70px" } }, mobile: { padding: { top: "32px", bottom: "36px" } } } }),
    contactSection(),
    n("Divider", { thickness: "7px", color: "var(--lp-color-secondary)", lineStyle: "solid", layout: {}, appearance: {} }),
  ]);
}

export function templates(m: MediaMap) {
  return [
    {
      id: "tpl-modalidad-bingo",
      name: "Landing de modalidad de bingo",
      category: "bingo",
      description: "Presentación de una modalidad, muestra de cartón y contacto.",
      data: page("Modalidad de bingo", [
        section([
          heading("Modalidad de bingo", "h1"),
          paragraph("Presenta la experiencia de bingo que pueden jugar tus participantes."),
        ], { background: white }),
        modality(m, "Así se juega", "imagenes", [
          { title: "Personaliza tus cartones", text: "Describe cómo puedes adaptar los cartones al evento." },
          { title: "Explica la dinámica", text: "Agrega las reglas y los pasos para participar." },
        ], true),
        contactSection(),
      ]),
    },
    {
      id: "tpl-servicio-magnetic",
      name: "Página de servicio",
      category: "servicios",
      description: "Presentación de un servicio, imagen y botones de asesoría.",
      data: page("Servicio", [
        section([
          heading("Nombre del servicio", "h1"),
          paragraph("Describe el servicio y cómo acompaña el desarrollo del evento."),
          image(m, "servicio-produccion", { aspectRatio: "16/9", radius: "12px" }),
        ], { background: white }),
        contactSection(),
      ]),
    },
  ];
}
