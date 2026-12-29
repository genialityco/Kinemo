import { EMPTY_SETTINGS, type GlobalSettings } from "@/lib/model/settings";
import type { PageData } from "@/lib/model/types";
import type { ComponentNode } from "@/lib/serialization/page-data";
import type { PageLayoutOverrides } from "@/builder/site/LandingShell";
import type { EscenaFranja, Tono } from "@/kinemo/bloques";
import { button, buttons, cards, column, eyebrow, EXPERIENCES, grid, heading as titulo, image, list, n, navLink, paragraph, row, type MediaMap } from "./content";

/**
 * Textos e identidad 2027 de KINEMO. Se cargan como borrador desde el panel (ver cargar-2027.ts);
 * nada de esto llega a los visitantes hasta que alguien publica cada página.
 */
export const IDENTIDAD = "2027";
const WHATSAPP = "https://wa.me/573224387523", TELEFONO = "+57 322 438 7523";
const GENIALITY = "https://geniality.com.co/", GEN_LAB = "https://geniality.com.co/gen-lab/", POLITICA = "https://geniality.com.co/politica-de-datos/";
const FEBRERO = "Desde febrero de 2027", REFERENCIA = "Imagen de referencia";

// ---------------------------------------------------------------------------------------
// Piezas
// ---------------------------------------------------------------------------------------
/** Sin estilos propios: la letra y el tamaño los pone la identidad. */
const heading = (texto: string, nivel: "h1" | "h2" | "h3" = "h2") => titulo(texto, nivel, { appearance: {} });
type Extra = { escena?: EscenaFranja; borde?: boolean; cantidad?: number; ancla?: string };
const franja = (tono: Tono, content: ComponentNode[], { escena = "ninguna", borde = false, cantidad = 0, ancla }: Extra = {}) =>
  n("Franja", { content, tono, escena, borde, cantidad, layout: {}, appearance: ancla ? { anchorId: ancla } : {} });
const dibujo = (id: string, estado = "") => n("Distintivo", { dibujo: id, estado, layout: {}, appearance: {} });
const mitad = (a: ComponentNode[], b: ComponentNode[], ancho = 50) => row([column(a, { desktop: { width: `${ancho}%` } }), column(b, { desktop: { width: `${100 - ancho}%` } })]);
const escribir = (label = "Cuéntenos la fecha") => button(label, WHATSAPP, { icon: "whatsapp", iconPosition: "left" });
const linea = (label: string, href: string) => button(label, href, { variant: "outline" });
const foto = (m: MediaMap, id: string, alt: string, caption = "", aspectRatio = "auto") => image(m, id, { alt, caption, aspectRatio, radius: "" });
function pagina(title: string, content: ComponentNode[]): PageData {
  const props: PageLayoutOverrides = { title, navbar: "global", sidebar: "hidden", footer: "global", identidad: IDENTIDAD };
  return { root: { props }, content };
}

function cierre(titulo = "¿Cuándo es su evento?", texto = "Cuéntenos la fecha y empezamos a imaginarlo con usted.") {
  return franja("amanecer", [heading(titulo), paragraph(texto), buttons([escribir("Escribir por WhatsApp"), linea("Dejar los datos", "/contacto")])], { escena: "ola" });
}

// ---------------------------------------------------------------------------------------
// Las diez experiencias
// ---------------------------------------------------------------------------------------
type Ficha = {
  slug: string; nombre: string; tarjeta: string; familia: Familia["id"]; estado?: string; tono: Tono;
  titulo: string; relato: string[]; lleva: string; ideal: string; nota?: string; imagen?: { id: string; alt: string; caption: string };
  juegos?: { titulo: string; texto: string; items: { titulo: string; texto: string; imagen?: string }[] };
};

export const FICHAS: Ficha[] = [
  {
    slug: "robot-pintor", nombre: "Robot pintor", familia: "presenciales", tono: "alba",
    tarjeta: "Usted posa unos segundos y un brazo robótico dibuja su retrato, trazo a trazo, frente a todos.",
    titulo: "Nadie se va antes del último trazo",
    relato: [
      "Primero se sienta alguien, un poco tieso, como cuando a uno le toman la foto del documento. El brazo empieza a moverse y aparece una línea que todavía no se parece a nada.",
      "Después sale una ceja, el borde de la cara, la sonrisa. Quienes estaban alrededor se acercan a mirar, y la persona recibe un retrato suyo que hace tres minutos no existía.",
    ],
    lleva: "Su retrato, impreso y digital", ideal: "Homenajes y cenas de gala",
  },
  {
    slug: "photobooth-ia-movil", nombre: "Photobooth IA móvil", familia: "presenciales", tono: "azul",
    tarjeta: "La foto va a buscar a la gente. Una pantalla recorre el evento y convierte a cada quien en su mejor personaje.",
    titulo: "La foto llega hasta donde está la conversación",
    relato: [
      "Una persona de nuestro equipo camina por el evento con una pantalla grande en la espalda. Se acerca a un grupo, alguien escoge un estilo, posa, y en un momento se ve convertido en otro personaje.",
      "La foto le llega al celular con un código QR. Mientras la pantalla sigue su camino, va mostrando las fotos de los demás, y es fácil reconocer a un compañero.",
    ],
    lleva: "Sus fotos, por código QR", ideal: "Recesos y muestras comerciales",
    imagen: { id: "2027-andicom", alt: "Una visitante, de espaldas, frente a la pantalla que lleva una anfitriona en ANDICOM 2026", caption: "ANDICOM 2026, en Cartagena." },
  },
  {
    slug: "photo-wall-interactivo", nombre: "Photo Wall", familia: "presenciales", tono: "naranja", estado: FEBRERO,
    tarjeta: "Todos entran a la misma escena ilustrada. Después viene lo divertido: encontrarse.",
    titulo: "¿Ya se encontró?",
    relato: [
      "Usted se toma una foto y su personaje aparece, animado, en la pantalla, en medio de una escena llena de gente conocida.",
      "Ahí empieza el juego: buscarse, buscar al jefe, señalar con el dedo. Al final, la escena queda completa, con todos adentro, y cada quien la abre desde su celular.",
    ],
    lleva: "La escena, con todos adentro", ideal: "Todo el evento, en versión festiva o formal",
    imagen: { id: "2027-photo-wall", alt: "Tres escenas ilustradas del Photo Wall: el Olimpo, una nave espacial y el Viejo Oeste", caption: `${REFERENCIA}. Algunas escenas: Olimpo, Nave espacial y Viejo Oeste.` },
  },
  {
    slug: "cara-impresa-en-oblea", nombre: "Cara impresa en oblea", familia: "presenciales", tono: "alba",
    tarjeta: "Su foto, en una oblea. La duda es si guardarla o comérsela.",
    titulo: "¿Se empieza por la oreja o por la frente?",
    relato: [
      "La persona se toma la foto y, un minuto después, tiene su propia cara en la mano, impresa en una oblea con tintas comestibles.",
      "Unos la muerden de una vez. Otros la envuelven con cuidado para llevársela a los hijos. El borde puede ir con los colores de su evento.",
    ],
    lleva: "La oblea con su foto, y la foto en digital", ideal: "Recesos y stands", nota: "No necesita pantalla.",
  },
  {
    slug: "mininovelas-con-ia", nombre: "Mininovelas con IA", familia: "presenciales", tono: "noche", estado: FEBRERO,
    tarjeta: "Treinta segundos de pose y usted es protagonista de una telenovela.",
    titulo: "Silencio, que empieza la novela",
    relato: [
      "Usted mira a la cámara con cara de sospecha, luego de sorpresa, luego de traición. Con esos treinta segundos, la inteligencia artificial arma una escena de telenovela donde usted es protagonista.",
      "El guion lo escribimos para su evento, así que en la trama pueden aparecer el lanzamiento, la marca o el chiste que todos en la empresa entienden.",
    ],
    lleva: "Su video, por código QR", ideal: "Noches sociales y lanzamientos",
    imagen: { id: "exp-mininovelas", alt: "Pantalla vertical con una escena de telenovela", caption: `${REFERENCIA}.` },
  },
  {
    slug: "minitejo-con-mecha-digital", nombre: "Minitejo con mecha digital", familia: "digitales", tono: "naranja",
    tarjeta: "El tejo de siempre, en un rincón del stand y sin pólvora. Cuando alguien acierta, la pantalla estalla.",
    titulo: "¡Mecha!",
    relato: [
      "Alguien que no jugaba desde la última visita a la finca pide probar un tiro. Calcula, se inclina, lanza. Cuando acierta, la pantalla estalla en luz y sonido, y medio salón voltea a mirar.",
      "La cancha cabe en un stand y los puntajes del día quedan a la vista, así que siempre hay quien vuelva por la revancha.",
    ],
    lleva: "Su puesto en la tabla y el premio, si gana", ideal: "Stands y zonas de exhibición", nota: "No necesita una pantalla adicional.",
    imagen: { id: "exp-minitejo", alt: "Cancha compacta de minitejo con una pantalla de puntaje", caption: `${REFERENCIA}.` },
  },
  {
    slug: "cadena-humana", nombre: "El toque", familia: "presenciales", tono: "azul",
    tarjeta: "Un personaje avanza cuando la gente se da la mano. Entre más manos, más lejos llega.",
    titulo: "¿Me da la mano?",
    relato: [
      "En la pantalla hay un personaje quieto. Dos personas ponen la mano en los sensores, chocan las palmas, y el personaje salta.",
      "Para que llegue más lejos hace falta más gente. Entonces llaman al que iba pasando, él llama a otro, y a los pocos minutos hay una fila de desconocidos tomados de la mano, contando hasta tres.",
    ],
    lleva: "Lo que lograron entre todos", ideal: "Integraciones y zonas de paso", nota: "También se puede jugar en el escenario, con el auditorio entero.",
  },
  {
    slug: "arena-de-interacciones", nombre: "Arena con el celular", familia: "digitales", tono: "naranja", estado: FEBRERO,
    tarjeta: "El celular se vuelve el control y la pantalla grande, la cancha. Treinta segundos y el pasillo entero está gritando.",
    titulo: "Por una vez, saque el celular",
    relato: [
      "Cada persona escanea un código QR y su celular se convierte en el control de lo que pasa en la pantalla grande.",
      "Se juega por equipos o cada quien por su lado, con rondas y tabla de posiciones. Los que solo iban a mirar terminan preguntando cuándo empieza la siguiente.",
    ],
    lleva: "La foto del podio, por código QR", ideal: "Stands y muestras comerciales",
    imagen: { id: "exp-arena-pulso", alt: "Juego de tira y afloja en la pantalla grande, controlado desde los celulares", caption: `${REFERENCIA}.` },
    juegos: {
      titulo: "Los juegos de la arena", texto: "Usted escoge cuáles se juegan ese día. La pantalla y el montaje son los mismos.",
      items: [
        { titulo: "El pulso", texto: "Tira y afloja por equipos: todos tocan la pantalla del celular y la cuerda se mueve en la grande.", imagen: "exp-arena-pulso" },
        { titulo: "Suelta en el cero", texto: "Hay que levantar el dedo justo cuando el contador llega a cero. Parece fácil hasta que uno lo intenta.", imagen: "exp-arena-cero" },
        { titulo: "El barco de vela", texto: "Se sopla en el micrófono del celular para que el barco avance. Sí, soplando de verdad.", imagen: "exp-arena-barco" },
        { titulo: "Sin soltar", texto: "Gana quien levante el dedo en el momento preciso, y la pantalla hace todo lo posible por engañarlo.", imagen: "exp-arena-sin-soltar" },
        { titulo: "Apunta y suelta", texto: "El dedo estira una honda y el proyectil vuela en la pantalla grande.", imagen: "exp-arena-apunta" },
        { titulo: "Reacción", texto: "La pantalla destella y gana el primero que toque. Cada ronda dura ocho segundos.", imagen: "exp-arena-reaccion" },
      ],
    },
  },
  {
    slug: "totems-touch", nombre: "Tótems táctiles", familia: "digitales", tono: "alba",
    tarjeta: "Juegos de un minuto para esa pausa en la que nadie sabe muy bien qué hacer.",
    titulo: "Para ese rato entre charla y charla",
    relato: [
      "En el receso siempre hay alguien parado con el café, mirando el programa por tercera vez. Se acerca al tótem, toca la pantalla, y al minuto está pidiendo otra ronda.",
      "Cada persona escoge su juego y su puntaje entra a la tabla del día. Los juegos se visten con los colores, los productos o los mensajes de su evento.",
    ],
    lleva: "Su puesto en la tabla del día", ideal: "Stands, recepción y zonas de paso",
    juegos: {
      titulo: "Los juegos del tótem", texto: "Están todos en el mismo menú y cada quien escoge.",
      items: [
        { titulo: "La garra", texto: "Se guía con el dedo y se suelta en el momento justo. Lo que atrape es su premio.", imagen: "exp-totem-lucky-grab" },
        { titulo: "Concéntrese", texto: "Voltear fichas y encontrar las parejas antes de que se acabe el tiempo.", imagen: "exp-totem-concentrese" },
        { titulo: "Laberinto de tuberías", texto: "Girar las piezas para unir la tubería antes de que corra el agua.", imagen: "exp-totem-tuberias" },
        { titulo: "Reacción", texto: "Se toca solo cuando aparece el color indicado. El que se adelanta, pierde.", imagen: "exp-totem-reaccion" },
      ],
    },
  },
  {
    slug: "medusas-de-luz", nombre: "Medusas de luz", familia: "dinamicas", tono: "noche", estado: FEBRERO,
    tarjeta: "Flotan sobre el salón y guardan mensajes. Al tocar una, se enciende y le entrega lo que otra persona escribió.",
    titulo: "Alguien dejó un mensaje para usted",
    relato: [
      "Al llegar, cada persona escribe una frase: un deseo, un gracias, algo que le habría gustado oír. La frase se queda en una de las medusas que flotan sobre el salón.",
      "Más tarde alguien estira la mano, toca una, y la medusa se enciende. En su celular aparece lo que escribió una persona que tal vez está a dos mesas.",
    ],
    lleva: "El mensaje que escribió otra persona", ideal: "Zonas de descanso y cenas de gala", nota: "No necesita pantalla. El montaje se hace el día anterior.",
    imagen: { id: "2027-medusas", alt: "Medusas de luz suspendidas sobre un salón a media luz", caption: `${REFERENCIA}.` },
  },
];

const tarjetaDe = (f: Ficha) => ({ dibujo: f.slug, titulo: f.nombre, texto: f.tarjeta, href: `/${f.slug}`, estado: f.estado ?? "" });
const BINGO = { dibujo: "bingo", titulo: "Bingo", texto: "Con cartones impresos o en el celular, con números, fotos, palabras o pistas. Y alguien que se levanta de la silla gritando.", href: "/bingo", estado: "" };
const PHOTOBOOTH = { dibujo: "photobooth", titulo: "Photobooth", texto: "La cabina de siempre, la plataforma que gira y el espejo. Para los que posan y para los que dicen que no les gustan las fotos.", href: "/photobooth", estado: "" };
const coleccion = (items: object[], formato: "muro" | "fila" = "muro") => n("Coleccion", { items, formato, layout: {}, appearance: {} });

// ---------------------------------------------------------------------------------------
// Portada
// ---------------------------------------------------------------------------------------
function portada(m: MediaMap) {
  return pagina("Inicio", [
    franja("blanco", [
      eyebrow("Experiencias y juegos para eventos"),
      heading("Lo que se vive con el cuerpo no se olvida", "h1"),
      paragraph("Hay un momento, en los buenos eventos, en que la gente guarda el celular, se ríe con un desconocido y llama a los demás para que vengan a ver. En KINEMO nos dedicamos a crear ese momento."),
      buttons([button("Ver las experiencias", "#las-experiencias"), escribirLinea()]),
    ], { escena: "viento" }),
    franja("naranja", [
      heading("Los adultos también quieren jugar"),
      paragraph("Al principio miran de lejos, con el café en la mano. Alguien se anima, los demás se acercan y a los cinco minutos hay fila. Lo hemos visto muchas veces y nos sigue gustando igual."),
    ], { escena: "golosa", borde: true }),
    franja("blanco", [
      heading("¿Qué le gustaría que contaran al llegar a la casa?"),
      coleccion(FICHAS.map(tarjetaDe)),
      paragraph("También llevamos los de siempre."),
      buttons([linea("Bingo", "/bingo"), linea("Photobooth", "/photobooth")]),
    ], { ancla: "las-experiencias" }),
    franja("noche", [
      mitad([
        eyebrow("ANDICOM 2026, Cartagena"),
        heading("Dos días y medio de fotos"),
        paragraph("En ANDICOM 2026, en Cartagena, unas pantallas caminaron por el evento en la espalda de las anfitrionas. 574 personas se registraron para verse transformadas en ellas, en nombre de dos marcas."),
        paragraph("Cada luz de abajo es una de esas personas."),
      ], [foto(m, "2027-andicom", "Una visitante, de espaldas, frente a la pantalla que lleva una anfitriona en ANDICOM 2026")], 52),
    ], { escena: "desfile", borde: true, cantidad: 574 }),
    franja("blanco", [mitad([
      eyebrow("Para las marcas"), heading("La gente recuerda lo que hizo con usted"),
      paragraph("Su marca acompaña un momento que la persona escogió vivir y va en el recuerdo que se lleva. Al final le contamos cuántos participaron."),
    ], [dibujo("cuerda")])]),
    franja("azul", [mitad([
      eyebrow("Para las agencias"), heading("La idea y el cliente son suyos"),
      paragraph("Usted le prometió algo especial a su cliente y sabemos lo que está en juego. Cuidamos los tiempos, mantenemos informado a su equipo y ese día estamos ahí."),
    ], [dibujo("avion")])], { borde: true }),
    franja("blanco", [
      mitad([eyebrow("Cómo empezamos"), heading("Primero, cuéntenos de su gente")], [
        paragraph("Cuántos son, qué celebran y cómo es el lugar. Con eso le proponemos una o dos experiencias, las vestimos con su imagen y nuestro equipo las lleva, las opera y las recoge."),
        buttons([linea("Contarnos del evento", "/contacto")]),
      ]),
    ]),
    franja("blanco", [
      mitad([heading("Detrás está Geniality"), paragraph("Ingenieros, diseñadores y productores que disfrutan ver a la gente jugar con lo que inventaron."), buttons([linea("Conocer Geniality", GENIALITY)])],
        [heading("También producimos el evento completo"), paragraph("Cuando la experiencia es apenas una parte, el equipo de Gen.Lab se encarga del resto del evento."), buttons([linea("Ir a Gen.Lab", GEN_LAB)])]),
    ], { ancla: "respaldo" }),
    cierre(),
  ]);
}
function escribirLinea() { return button("Escribir por WhatsApp", WHATSAPP, { variant: "outline", icon: "whatsapp", iconPosition: "left" }); }

// ---------------------------------------------------------------------------------------
// Catálogo y familias
// ---------------------------------------------------------------------------------------
type Familia = { id: "digitales" | "presenciales" | "dinamicas"; slug: string; nombre: string; titulo: string; texto: string; seo: string; dibujo: string; tono: Tono; items: object[] };
const de = (...slugs: string[]) => slugs.map((s) => tarjetaDe(FICHAS.find((f) => f.slug === s)!));
/** Se conservan las direcciones: ya están en Google. */
export const FAMILIAS: Familia[] = [
  { id: "digitales", slug: "juegos-y-experiencias-digitales", nombre: "Juegos y concursos", titulo: "Una ronda más y ya", texto: "Eso dicen todos. Son juegos cortos, fáciles de entender, que se arman en un stand, en la pantalla del auditorio o en el celular de cada quien.", seo: "Bingo, minitejo, tótems táctiles y juegos con el celular para eventos de empresas, colegios y familias en Colombia.", dibujo: "arena-de-interacciones", tono: "naranja", items: [BINGO, ...de("minitejo-con-mecha-digital", "totems-touch", "arena-de-interacciones")] },
  { id: "presenciales", slug: "experiencias-presenciales", nombre: "Experiencias presenciales", titulo: "Hay que estar ahí para contarlo", texto: "Un retrato que nace frente a todos, una foto que se come, una fila de desconocidos tomados de la mano. La gente se va con algo en el bolsillo y con una historia.", seo: "Robot pintor, photobooth con IA, cara impresa en oblea y más experiencias presenciales para eventos y marcas en Colombia.", dibujo: "photobooth-ia-movil", tono: "azul", items: [...de("robot-pintor", "photobooth-ia-movil", "cara-impresa-en-oblea", "cadena-humana"), PHOTOBOOTH, ...de("photo-wall-interactivo", "mininovelas-con-ia")] },
  { id: "dinamicas", slug: "dinamicas-y-activaciones", nombre: "Dinámicas para integrar", titulo: "Al llegar no se conocían", texto: "Hay grupos que trabajan juntos hace años y nunca se han reído de lo mismo. Estas son excusas para que se acerquen, se den la mano y se escriban algo.", seo: "Dinámicas para integrar equipos y experiencias colectivas para empresas, colegios y familias en Colombia.", dibujo: "cadena-humana", tono: "alba", items: de("cadena-humana", "medusas-de-luz", "arena-de-interacciones", "photo-wall-interactivo") },
];
const botonesFamilias = (activa?: string) => buttons(FAMILIAS.filter((f) => f.id !== activa).map((f) => linea(f.nombre, `/${f.slug}`)));

function catalogo() {
  return pagina("Experiencias", [
    franja("naranja", [mitad([
      eyebrow("Todas las experiencias"), heading("Escoja con cuál se van a acordar de usted", "h1"),
      paragraph("Puede llevar una sola o juntar varias en el mismo evento. Toque los dibujos: cada uno se mueve distinto, como la experiencia que representa."), botonesFamilias(),
    ], [dibujo("medusas-de-luz")], 56)]),
    franja("blanco", [heading("Diez maneras de romper el hielo"), coleccion(FICHAS.map(tarjetaDe))], { borde: true }),
    franja("alba", [heading("Y los dos de siempre"), coleccion([BINGO, PHOTOBOOTH], "fila")]),
    cierre("¿No sabe cuál escoger?", "Cuéntenos qué celebra y cuántos van. Le decimos cuál llevaríamos nosotros."),
  ]);
}

function familia(f: Familia) {
  return pagina(f.nombre, [
    franja(f.tono, [mitad([eyebrow(f.nombre), heading(f.titulo, "h1"), paragraph(f.texto), buttons([escribir()])], [dibujo(f.dibujo)], 56)]),
    franja("blanco", [coleccion(f.items), heading("¿Busca otra cosa?", "h3"), botonesFamilias(f.id)], { borde: true }),
    cierre(),
  ]);
}

// ---------------------------------------------------------------------------------------
// Página de cada experiencia
// ---------------------------------------------------------------------------------------
const INCLUYE = [
  "Una persona de nuestro equipo, entrenada para recibir a la gente y operar la experiencia",
  "El montaje y el desmontaje",
  "Los colores, los mensajes y la imagen de su evento",
  "Una galería digital con código QR",
  "Un informe de cuántas personas participaron",
  "El manejo de los datos personales según la Ley 1581 de 2012",
];

function datos(f: Ficha) {
  const e = EXPERIENCES.find((x) => x.slug === f.slug)!;
  const filas: [string, string][] = [["Tiempo por persona", e.time], ...(e.space ? [["Espacio", e.space] as [string, string]] : []), ["La persona se lleva", f.lleva], ["Funciona muy bien en", f.ideal]];
  const g = grid(filas.map(([a, b]) => column([eyebrow(a), heading(b, "h3")], { desktop: { gap: "6px" } })), { desktop: { columns: 2, gap: "34px 34px" }, mobile: { columns: 1, gap: "24px" } });
  g.props.appearance = { anchorId: "datos" };
  return g;
}

function ficha(m: MediaMap, f: Ficha) {
  const otras = [...FICHAS.filter((x) => x.familia === f.familia && x.slug !== f.slug), ...FICHAS.filter((x) => x.familia !== f.familia)].slice(0, 3);
  return pagina(f.nombre, [
    franja(f.tono, [mitad([
      eyebrow(FAMILIAS.find((x) => x.id === f.familia)!.nombre), heading(f.nombre, "h1"), paragraph(f.tarjeta), buttons([escribir(), linea("Ver las demás", "/experiencias")]),
    ], [dibujo(f.slug, f.estado)], 50)]),
    franja("blanco", [mitad([
      heading(f.titulo), ...f.relato.map((t) => paragraph(t)), ...(f.nota ? [paragraph(f.nota)] : []),
    ], [datos(f)], 54)], { borde: true }),
    ...(f.imagen ? [franja("blanco", [foto(m, f.imagen.id, f.imagen.alt, f.imagen.caption)], { ancla: "foto" })] : []),
    ...(f.juegos ? [franja("alba", [
      heading(f.juegos.titulo), paragraph(f.juegos.texto),
      cards(m, f.juegos.items.map((j) => ({ title: j.titulo, text: j.texto, image: j.imagen })), { columns: f.juegos.items.length === 4 ? 4 : 3, transparent: true }),
      ...(f.juegos.items.some((j) => j.imagen) ? [paragraph("Imágenes de referencia.")] : []),
    ])] : []),
    franja("azul", [mitad([
      heading("Llega lista para jugar"), paragraph("Usted recibe a su gente y nosotros nos ocupamos de esto."), paragraph("El valor depende de la duración, la ciudad y el montaje. Con la fecha y el lugar le enviamos una propuesta."), buttons([escribir("Pedir una propuesta")]),
    ], [list(INCLUYE)], 48)], { borde: true }),
    franja("blanco", [heading("Combina bien con"), coleccion(otras.map(tarjetaDe), "fila")]),
    cierre(),
  ]);
}

// ---------------------------------------------------------------------------------------
// Nosotros, bingo, bingos especiales, photobooth y contacto
// ---------------------------------------------------------------------------------------
function nosotros() {
  return pagina("Nosotros", [
    franja("naranja", [mitad([
      eyebrow("Nosotros"), heading("Nos gusta ver el instante en que alguien deja de ser espectador", "h1"),
      paragraph("Puede ser una gerente que grita porque ganó una ronda, o un auditorio entero que se da la mano para que un personaje salte."),
    ], [dibujo("cadena-humana")], 60)]),
    franja("blanco", [mitad([heading("Inventamos excusas para que la gente juegue")], [
      paragraph("KINEMO es la división de experiencias de Geniality, y detrás hay ingenieros, diseñadores y productores que siguen inventando excusas para que la gente juegue."),
      paragraph("El día del evento llegamos antes, dejamos todo andando y nos quedamos hasta el final. Después le contamos cuántas personas participaron."),
      buttons([linea("Conocer Geniality", GENIALITY), linea("Ver las experiencias", "/experiencias")]),
    ])], { borde: true }),
    cierre(),
  ]);
}

function bingo(m: MediaMap) {
  return pagina("Bingo", [
    franja("naranja", [mitad([
      eyebrow("Juegos y concursos"), heading("Bingo para eventos", "h1"),
      paragraph("Falta un número. Medio salón está de pie y alguien, al fondo, tiene la mano en la boca. Llevamos ese momento a su empresa, su colegio o su familia."),
      buttons([escribir("Quiero un bingo"), linea("Ver los bingos especiales", "/bingos-especiales")]),
    ], [dibujo("bingo")], 54)]),
    franja("blanco", [mitad([
      heading("El cartón lleva lo que usted quiera"),
      paragraph("Los colores de su evento, el logo, la foto de fondo. Hasta la marca con la que se tacha cada casilla puede ser suya."),
      paragraph("También se escoge el tamaño del cartón y la figura con la que se gana: una letra, una columna, cuatro cubos o un solo punto. Así el juego dura lo que usted necesita."),
    ], [foto(m, "carton-imagenes", "Cartón de bingo personalizado con ilustraciones")], 58)], { borde: true }),
    franja("alba", [
      heading("Se juega donde esté la gente"),
      cards(m, [
        { title: "En el salón", text: "Con cartones impresos o con el celular, después de escanear un código QR. La balotera se proyecta en la pantalla." },
        { title: "Cada quien en su casa", text: "Reciben un enlace por WhatsApp o por correo, se registran y juegan desde el celular o el computador, con chat y reacciones." },
        { title: "Unos allá y otros acá", text: "Algunos tachan el cartón en la mesa y otros lo hacen a kilómetros, en la misma partida y con las mismas balotas." },
      ], { transparent: true }),
    ]),
    franja("azul", [mitad([
      heading("«¡Bingo!» y se sabe de una vez"),
      paragraph("Cada cartón tiene un código. Cuando alguien canta, el sistema revisa si ganó, y nadie tiene que esperar mientras se repasan los números uno por uno."),
      buttons([escribir("Preguntar por una fecha")]),
    ], [foto(m, "carton-numeros", "Cartón de bingo con números")], 58)], { borde: true }),
    franja("blanco", [heading("Combina bien con"), coleccion(de("minitejo-con-mecha-digital", "totems-touch", "photobooth-ia-movil"), "fila")]),
    cierre("¿Para cuándo es el bingo?", "Cuéntenos la fecha, cuántos juegan y si estarán en el mismo lugar. Armamos la partida con usted."),
  ]);
}

function bingosEspeciales(m: MediaMap) {
  const modo = (titulo: string, textos: string[], id: string, alt: string, tono: Tono, borde = false) => franja(tono, [mitad([heading(titulo), ...textos.map((t) => paragraph(t))], [foto(m, id, alt)], 58)], { borde });
  return pagina("Bingos especiales", [
    franja("alba", [mitad([
      eyebrow("Juegos y concursos"), heading("Bingos especiales", "h1"),
      paragraph("En lugar del B-7 sale la foto del compañero que siempre llega tarde. La gente se ríe, la busca en el cartón y el juego ya es otro."),
      buttons([escribir("Quiero un bingo especial"), linea("Ver el bingo de siempre", "/bingo")]),
    ], [dibujo("bingo")], 54)]),
    modo("Con imágenes", ["Se juega como una lotería, con las fotos o las ilustraciones que usted escoja: sus productos, su equipo, los lugares donde han trabajado."], "carton-imagenes", "Cartón de bingo con ilustraciones", "blanco"),
    modo("Con pistas", ["Quien dirige hace una pregunta y la respuesta está en el cartón. Sirve para repasar una capacitación sin que parezca un examen."], "carton-pistas", "Cartón de bingo con pistas y una pregunta de química", "azul", true),
    modo("Con números", ["El de toda la vida, con balotera digital. Usted decide cuántas balotas hay y qué tan rápido va, para que dure lo que tiene que durar."], "carton-numeros", "Cartón de bingo con números", "blanco"),
    modo("Mezclado", ["Números, palabras e imágenes en el mismo cartón, para los grupos que ya se saben todos los trucos."], "carton-mezclado", "Cartón de bingo con números y emojis", "naranja", true),
    cierre("¿Con qué quiere llenar el cartón?", "Mándenos las ideas, las fotos o las preguntas, y lo armamos con usted."),
  ]);
}

function photobooth(m: MediaMap) {
  return pagina("Photobooth", [
    franja("azul", [mitad([
      eyebrow("Experiencias presenciales"), heading("Photobooth para eventos", "h1"),
      paragraph("Entran serios, de a dos. A la tercera foto ya son siete, uno tiene un sombrero y otro salió con los ojos cerrados. Esa es la que todos quieren."),
      buttons([escribir("Quiero un photobooth"), linea("Ver el que camina", "/photobooth-ia-movil")]),
    ], [dibujo("photobooth")], 54)]),
    franja("blanco", [
      heading("Cuatro maneras de salir en la foto"),
      cards(m, [
        { title: "La cabina", text: "Fotos con los marcos de su evento, en tira o en el tamaño que quiera. Se imprimen ahí mismo o se bajan con un código QR." },
        { title: "Photobooth 360", text: "Una plataforma con luces y una cámara que gira alrededor. El video queda corto, listo para compartir." },
        { title: "Espejo mágico", text: "Uno se ve en el espejo tal como va a quedar en la foto, y todavía tiene tiempo de arreglarse el pelo." },
        { title: "Photobooth IA móvil", text: "La pantalla sale a buscar a la gente y la convierte en su mejor personaje.", linkLabel: "Conocerlo", href: "/photobooth-ia-movil" },
      ], { columns: 4, transparent: true }),
    ], { borde: true }),
    franja("alba", [mitad([
      heading("Esa foto se queda en la nevera"),
      paragraph("Va con los colores y el nombre de su evento, así que cada vez que alguien la vea se va a acordar de ese día."),
    ], [foto(m, "2027-andicom", "Una visitante, de espaldas, frente a la pantalla que lleva una anfitriona en ANDICOM 2026", "El Photobooth IA móvil en ANDICOM 2026, en Cartagena.")], 50)]),
    franja("blanco", [heading("Combina bien con"), coleccion(de("robot-pintor", "cara-impresa-en-oblea", "cadena-humana"), "fila")]),
    cierre(),
  ]);
}

function contacto() {
  const campo = (label: string, name: string, type: string, required = false, options = "", placeholder = type === "select" ? "Escoja una opción" : "") => ({ label, name, type, required, placeholder, options });
  return pagina("Contacto", [
    franja("naranja", [row([
      column([
        eyebrow("Contacto"), heading("¿Cuándo es su evento?", "h1"),
        paragraph("Cuéntenos de su gente: cuántos son, qué celebran y cómo es el lugar. Si todavía no tiene todo claro, escríbanos igual y lo pensamos juntos."),
        buttons([button(`WhatsApp ${TELEFONO}`, WHATSAPP, { icon: "whatsapp", iconPosition: "left" })]),
        paragraph("Estamos en Bogotá y viajamos."),
      ], { desktop: { width: "46%" } }),
      column([
        n("Form", {
          formId: "contacto",
          fields: [
            campo("Nombre", "nombre", "text", true), campo("Correo", "email", "email", true), campo("Teléfono", "telefono", "tel"),
            campo("¿Qué le llamó la atención?", "interes", "select", false, [...FICHAS.map((f) => f.nombre), "Bingo", "Photobooth", "Todavía no lo sé"].join(", ")),
            campo("Cuéntenos de su evento", "mensaje", "textarea", false, "", "La fecha, la ciudad, cuántas personas van…"),
          ],
          submitLabel: "Enviar", successMessage: "¡Gracias! Lo leemos y le escribimos pronto.", buttonVariant: "primary",
          layout: { desktop: { maxWidth: "100%", padding: { top: "34px", bottom: "34px", left: "34px", right: "34px" } }, mobile: { padding: { top: "24px", bottom: "24px", left: "20px", right: "20px" } } },
          appearance: { background: "#FFFFFF", border: { radius: "28px" } },
        }),
        n("RichText", { body: `<p>Usamos estos datos para responderle. Así los cuidamos: <a href="${POLITICA}">política de datos</a>.</p>`, layout: {}, appearance: {} }),
      ], { desktop: { width: "54%" } }),
    ], undefined, "start")]),
  ]);
}

// ---------------------------------------------------------------------------------------
// Sitio
// ---------------------------------------------------------------------------------------
export const SEO_INICIO = {
  title: "KINEMO: experiencias y juegos interactivos para eventos",
  description: "Robot pintor, photobooth con IA, juegos con el celular y más experiencias para eventos y marcas en Colombia. Una división de Geniality.",
};
export type Pagina2027 = { slug: string; nombre: string; seo: { title: string; description: string }; datos: (m: MediaMap) => PageData };

export const PAGINAS_2027: Pagina2027[] = [
  { slug: "inicio", nombre: "Inicio", seo: SEO_INICIO, datos: portada },
  { slug: "experiencias", nombre: "Experiencias", seo: { title: "Experiencias interactivas para eventos en Colombia · KINEMO", description: "Las diez experiencias de KINEMO, más bingo y photobooth. Cada una con el tiempo por persona, el espacio que necesita y lo que la gente se lleva." }, datos: catalogo },
  ...FAMILIAS.map((f) => ({ slug: f.slug, nombre: f.nombre, seo: { title: `${f.nombre} para eventos · KINEMO`, description: f.seo }, datos: () => familia(f) })),
  { slug: "nosotros", nombre: "Nosotros", seo: { title: "Quiénes hacemos KINEMO · Geniality", description: "KINEMO es la división de experiencias de Geniality: ingenieros, diseñadores y productores que inventan excusas para que la gente juegue." }, datos: nosotros },
  { slug: "bingo", nombre: "Bingo", seo: { title: "Bingo para empresas, colegios y familias · KINEMO", description: "Bingo para eventos con cartones impresos o en el celular, en el salón, a distancia o las dos cosas, y validación inmediata del ganador." }, datos: bingo },
  { slug: "bingos-especiales", nombre: "Bingos especiales", seo: { title: "Bingos con imágenes, pistas y palabras · KINEMO", description: "Bingos personalizados con fotos, pistas, números o todo mezclado, para eventos presenciales y a distancia." }, datos: bingosEspeciales },
  { slug: "photobooth", nombre: "Photobooth", seo: { title: "Photobooth para eventos en Colombia · KINEMO", description: "Cabina de fotos, Photobooth 360, espejo mágico y Photobooth IA móvil para eventos de empresas y celebraciones." }, datos: photobooth },
  ...FICHAS.map((f) => ({ slug: f.slug, nombre: f.nombre, seo: { title: `${f.nombre} para eventos · KINEMO`, description: f.tarjeta }, datos: (m: MediaMap) => ficha(m, f) })),
  { slug: "contacto", nombre: "Contacto", seo: { title: "Contacto · KINEMO, experiencias para eventos", description: "Cuéntenos la fecha, la ciudad y cuántos son. Le proponemos una o dos experiencias para su evento." }, datos: contacto },
];

/** La que se ve al compartir un enlace del sitio. */
export const IMAGEN_COMPARTIR = "2027-compartir";

/** Imágenes que usan las páginas. Las que ya están en la biblioteca se reutilizan. */
export const IMAGENES_2027: { id: string; ruta: string; alt: string; referencia?: boolean }[] = [
  { id: "2027-andicom", ruta: "/kinemo/2027/andicom-2026.jpg", alt: "Una visitante, de espaldas, frente a la pantalla que lleva una anfitriona en ANDICOM 2026" },
  { id: "2027-medusas", ruta: "/kinemo/2027/medusas.jpg", alt: "Medusas de luz suspendidas sobre un salón a media luz", referencia: true },
  { id: "2027-photo-wall", ruta: "/kinemo/2027/photo-wall.jpg", alt: "Tres escenas ilustradas del Photo Wall", referencia: true },
  ...["mininovelas", "minitejo", ...["pulso", "cero", "barco", "sin-soltar", "apunta", "reaccion"].map((x) => `arena-${x}`), ...["lucky-grab", "concentrese", "tuberias", "reaccion"].map((x) => `totem-${x}`)]
    .map((x) => ({ id: `exp-${x}`, ruta: `/kinemo/exp-${x}.jpg`, alt: REFERENCIA, referencia: true })),
  ...["imagenes", "pistas", "numeros", "mezclado"].map((x) => ({ id: `carton-${x}`, ruta: `/bingos/carton-${x}.jpg`, alt: `Cartón de bingo: ${x}` })),
  { id: IMAGEN_COMPARTIR, ruta: "/kinemo/2027/compartir.jpg", alt: "Una niña abre los brazos y el viento le lleva la bufanda. Lo que se vive con el cuerpo no se olvida" },
  { id: "2027-logo", ruta: "/kinemo/2027/logo-azul.png", alt: "KINEMO" },
  { id: "logo-kinemo-blanco", ruta: "/bingos/logo-kinemo-blanco.png", alt: "KINEMO" },
];

/** Cabeza y pie de página 2027. El resto de los ajustes se queda como está. */
export function ajustes2027(m: MediaMap, actual: Pick<GlobalSettings, "navbar" | "footer"> = EMPTY_SETTINGS): Pick<GlobalSettings, "navbar" | "footer"> {
  const enlace = (id: string, label: string, href: string, newTab = false) => ({ id, label, href, newTab });
  const familias = (p: string) => FAMILIAS.map((f) => enlace(`${p}-${f.id}`, f.nombre, `/${f.slug}`));
  const base = EMPTY_SETTINGS;
  return {
    navbar: {
      ...base.navbar, enabled: true, style: "solid", sticky: true, logo: m["2027-logo"] ?? actual.navbar.logo, logoText: "KINEMO", logoHeight: { desktop: "36px", mobile: "30px" },
      links: [
        navLink("experiencias", "Experiencias", "/experiencias", [...familias("nav"), enlace("nav-todas", "Verlas todas", "/experiencias")]),
        navLink("bingo", "Bingo", "/bingo"), navLink("photobooth", "Photobooth", "/photobooth"), navLink("nosotros", "Nosotros", "/nosotros"),
      ],
      buttons: [{ id: "contacto", label: "Cuéntenos la fecha", href: "/contacto", variant: "primary" }],
      colors: { background: "#FFFFFF", text: "#133851", hover: "#133851", transparentText: "#133851" },
      fontSize: "17px", fontWeight: 600, gap: "34px", paddingY: "14px", maxWidth: "1480px", collapseAt: "tablet", mobileMenu: "drawer",
    },
    footer: {
      ...base.footer, enabled: true, logo: m["logo-kinemo-blanco"] ?? actual.footer.logo, logoHeight: { desktop: "38px" },
      about: "Experiencias y juegos para eventos.\nUna división de Geniality.",
      columns: [
        { id: "experiencias", title: "Experiencias", links: [...familias("pie"), enlace("pie-bingo", "Bingo", "/bingo"), enlace("pie-photobooth", "Photobooth", "/photobooth")] },
        { id: "geniality", title: "La familia", links: [enlace("pie-geniality", "Geniality", GENIALITY), enlace("pie-genlab", "Gen.Lab, eventos completos", GEN_LAB), enlace("pie-genhealth", "Gen.Health", "https://genhealth.geniality.com.co/"), enlace("pie-magnetic", "Magnetic", "https://magneticevents.co/")] },
        { id: "hablemos", title: "Hablemos", links: [enlace("pie-wa", `WhatsApp ${TELEFONO}`, WHATSAPP, true), enlace("pie-contacto", "Dejar los datos", "/contacto"), enlace("pie-nosotros", "Nosotros", "/nosotros")] },
      ],
      social: actual.footer.social, copyright: "© {year} KINEMO, una división de Geniality", legalLinks: [enlace("pie-datos", "Política de datos", POLITICA)],
      colors: { background: "#133851", text: "#FFFFFF", muted: "#CDDBE4", link: "#FFFFFF" }, background: { image: null, overlayColor: "#133851", overlayOpacity: 0 },
      socialStyle: { variant: "circle", background: "#FA9209", color: "#133851" }, paddingY: "84px", maxWidth: "1480px", linkSize: "17px",
    },
  };
}
