/**
 * Tema oscuro "gaming" (inspirado en la plantilla Roda) sobre la identidad Kinemo.
 *
 * El contenido original usa una paleta clara (marfil + tinta). Este módulo convierte
 * cualquier dato del constructor (páginas, plantillas, ajustes) a la paleta oscura sin
 * tocar textos ni estructura. La conversión depende del contexto: la tinta usada como
 * fondo pasa a negro azulado, la tinta usada como texto pasa a blanco, y un texto oscuro
 * sobre un fondo de acento (botón naranja) se mantiene oscuro.
 */
import type { ThemeSettings } from "@/lib/model/settings";

export const RODA = {
  bgDeep: "#0B0E16",
  bg: "#12151F",
  surface: "#1C1F2A",
  surface2: "#21232E",
  stroke: "#2E3240",
  stroke2: "#3C3E49",
  title: "#FFFFFF",
  body: "#D1CACA",
  muted: "#A3A8B7",
  accent: "#F49A32",
  accentHover: "#F7AE58",
} as const;

const BG: Record<string, string> = {
  "#F4F0E7": RODA.bg, // marfil
  "#FBF9F4": RODA.surface, // papel
  "#FFFFFF": RODA.surface,
  "#11172D": RODA.bgDeep, // tinta
  "#111827": RODA.bgDeep,
  "#1E2642": RODA.surface2,
  // Colores de familia: se conservan como un tinte sutil (14 %) sobre el fondo oscuro.
  "#B9A8D5": "#292A38", // lavanda
  "#A8BDAA": "#272D32", // salvia
  "#E99A88": "#30282E", // coral
  "#F3D98B": "#32302E", // mantequilla
  "#A9C7D8": "#272E39", // cielo
  // Tintes de una primera versión del tema (más saturados).
  "#29243A": "#292A38",
  "#1F2B25": "#272D32",
  "#33211F": "#30282E",
  "#332D1C": "#32302E",
  "#1B2A35": "#272E39",
};

const TEXT: Record<string, string> = {
  "#11172D": RODA.title,
  "#111827": RODA.title,
  "#1E2642": RODA.title,
  "#4A5168": RODA.body,
  "#F4F0E7": RODA.title,
};

/** Texto oscuro que se queda oscuro porque va sobre un fondo claro (acento). */
const TEXT_ON_LIGHT: Record<string, string> = {
  "#11172D": RODA.bgDeep,
  "#111827": RODA.bgDeep,
  "#1E2642": RODA.bgDeep,
};

const BORDER: Record<string, string> = {
  "#DDD6C6": RODA.stroke,
  "#E5E7EB": RODA.stroke,
  "#11172D": RODA.stroke2,
};

const BG_KEYS = new Set(["background", "iconBackground", "hoverBackground", "socialBackground", "overlayColor", "surface"]);
const BORDER_KEYS = new Set(["border", "borderColor"]);
const TEXT_KEYS = new Set([
  "color", "text", "title", "link", "iconColor", "hoverColor", "socialColor", "hover", "transparentText", "icon", "muted",
]);
const PAIR: Record<string, string> = { iconColor: "iconBackground", hoverColor: "hoverBackground", socialColor: "socialBackground" };
const BACKGROUND_TYPES = new Set(["none", "color", "gradient", "image", "video"]);

const norm = (v: string) => v.trim().toUpperCase();
const isColor = (v: unknown): v is string => typeof v === "string" && /^#[0-9a-f]{3,8}$/i.test(v.trim());

function luminance(hex: string) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h.slice(0, 6);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const mapBg = (v: string) => BG[norm(v)] ?? v;
const ivoryAlpha = (v: string) => v.replace(/rgba\(\s*244\s*,\s*240\s*,\s*231\s*,/gi, "rgba(255,255,255,");

function mapText(v: string, onLight: boolean) {
  if (!isColor(v)) return ivoryAlpha(v);
  return (onLight ? TEXT_ON_LIGHT : TEXT)[norm(v)] ?? v;
}

type Ctx = { node?: string };

function restyleObject(obj: Record<string, unknown>, ctx: Ctx): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  const isBackgroundObj = typeof obj.type === "string" && BACKGROUND_TYPES.has(obj.type) && !("props" in obj);
  const isOverlay = "opacity" in obj && "color" in obj && "enabled" in obj;
  const isBorderObj = "color" in obj && ("width" in obj || "style" in obj || "radius" in obj) && !("background" in obj);
  const childCtx: Ctx = typeof obj.type === "string" && "props" in obj ? { node: obj.type } : ctx;

  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "string") {
      if ((isBackgroundObj || isOverlay) && key === "color") out[key] = mapBg(value);
      else if (isBorderObj && key === "color") out[key] = isColor(value) ? BORDER[norm(value)] ?? value : value;
      else if (BG_KEYS.has(key)) out[key] = isColor(value) ? mapBg(value) : value;
      else if (BORDER_KEYS.has(key)) out[key] = isColor(value) ? BORDER[norm(value)] ?? value : value;
      else if (key === "link" && isColor(value) && TEXT[norm(value)]) out[key] = RODA.accent;
      else if (TEXT_KEYS.has(key)) {
        const pairKey = PAIR[key] ?? "background";
        const pair = obj[pairKey];
        const onLight = isColor(pair) && luminance(mapBg(pair)) > 0.45;
        // Etiquetas (eyebrow) en tinta pasan al color de acento, como en la plantilla.
        if (ctx.node === "Subtitle" && key === "color" && isColor(value) && TEXT[norm(value)] && !onLight) out[key] = RODA.accent;
        else out[key] = mapText(value, onLight);
      } else out[key] = value;
    } else out[key] = restyleValue(value, key === "props" ? childCtx : ctx);
  }
  return out;
}

export function restyleValue<T>(value: T, ctx: Ctx = {}): T {
  if (Array.isArray(value)) return value.map((v) => restyleValue(v, ctx)) as T;
  if (value && typeof value === "object") return restyleObject(value as Record<string, unknown>, ctx) as T;
  return value;
}

/** Tema global: tipografías y botones de la plantilla, acento naranja Kinemo. */
export function rodaTheme(current: ThemeSettings): ThemeSettings {
  return {
    ...current,
    fonts: { primary: "Poppins", secondary: "Unbounded" },
    colors: {
      primary: RODA.title,
      secondary: RODA.title,
      accent: RODA.accent,
      text: "#E8E6E3",
      muted: RODA.muted,
      background: RODA.bg,
      surface: RODA.surface,
      border: RODA.stroke,
    },
    headings: {
      ...current.headings,
      h1: { size: { desktop: "clamp(34px, 4.2vw, 62px)", tablet: "44px", mobile: "clamp(28px, 8vw, 36px)" }, weight: 700, lineHeight: "1.14", letterSpacing: "0.01em" },
      h2: { size: { desktop: "clamp(26px, 2.8vw, 42px)", tablet: "34px", mobile: "clamp(24px, 6.6vw, 30px)" }, weight: 600, lineHeight: "1.22", letterSpacing: "0.02em" },
      h3: { size: { desktop: "clamp(16px, 1.3vw, 19px)", mobile: "17px" }, weight: 600, lineHeight: "1.4", letterSpacing: "0.02em" },
    },
    body: { ...current.body, lineHeight: "1.7" },
    layout: { ...current.layout, radius: "0px", shadow: "0 18px 40px rgba(0,0,0,.45)" },
    buttons: {
      ...current.buttons,
      radius: "0px",
      paddingY: "18px",
      paddingX: "34px",
      fontSize: "13px",
      fontWeight: 800,
      primary: { background: RODA.accent, color: RODA.bgDeep, border: RODA.accent, hoverBackground: RODA.title, hoverColor: RODA.bgDeep },
      secondary: { background: RODA.title, color: RODA.bgDeep, border: RODA.title, hoverBackground: RODA.accent, hoverColor: RODA.bgDeep },
      outline: { background: "transparent", color: RODA.title, border: "rgba(255,255,255,.45)", hoverBackground: RODA.title, hoverColor: RODA.bgDeep },
    },
  };
}
