import { EMPTY_SETTINGS, type GlobalSettings } from "@/lib/model/settings";
import type { PageData } from "@/lib/model/types";
import type { ComponentNode } from "@/lib/serialization/page-data";
import type { PageLayoutOverrides } from "@/builder/site/LandingShell";
import type { Encuadre, EscenaFranja, Tono } from "@/kinemo/bloques";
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
const dibujo = (m: MediaMap, id: string, estado = "") => n("Distintivo", { dibujo: id, estado, ...fotoDe(m, id), layout: {}, appearance: {} });
const mitad = (a: ComponentNode[], b: ComponentNode[], ancho = 50) => row([column(a, { desktop: { width: `${ancho}%` } }), column(b, { desktop: { width: `${100 - ancho}%` } })]);
const escribir = (label = "Cuéntenos la fecha") => button(label, WHATSAPP, { icon: "whatsapp", iconPosition: "left" });
const linea = (label: string, href: string) => button(label, href, { variant: "outline" });
const foto = (m: MediaMap, id: string, alt: string, caption = "", aspectRatio = "auto") => image(m, id, { alt, caption, aspectRatio, radius: "" });
function pagina(title: string, content: ComponentNode[]): PageData {
  const props: PageLayoutOverrides = { title, navbar: "global", sidebar: "hidden", footer: "global", identidad: IDENTIDAD };
  return { root: { props }, content };
}

function cierre(titulo = "Conversemos sobre su evento", texto = "Cuéntenos la fecha, el lugar y cuántas personas van. Con eso le recomendamos una o dos experiencias y le enviamos una propuesta.") {
  return franja("amanecer", [heading(titulo), paragraph(texto), buttons([escribir("Escribir por WhatsApp"), linea("Ir al formulario", "/contacto")])], { escena: "ola" });
}

/**
 * La foto que aparece al voltear cada dibujo. Casi todas son las del sitio anterior. Solo lleva `evento` la que se tomó de
 * verdad en un evento; las demás están retocadas o hechas con IA y el bloque les pone «Imagen de referencia».
 */
export const FOTOS: Record<string, { imagen: string; encuadre?: Encuadre; evento?: string }> = {
  "robot-pintor": { imagen: "exp-robot-pintor", encuadre: "abajo" },
  "photobooth-ia-movil": { imagen: "2027-andicom", evento: "ANDICOM 2026, en Cartagena" },
  "photo-wall-interactivo": { imagen: "2027-photo-wall" },
  "cara-impresa-en-oblea": { imagen: "exp-oblea" },
  "mininovelas-con-ia": { imagen: "exp-mininovelas" },
  "minitejo-con-mecha-digital": { imagen: "exp-minitejo", encuadre: "abajo" },
  "cadena-humana": { imagen: "2027-el-toque", evento: "Congreso PHropio 2024" },
  "arena-de-interacciones": { imagen: "exp-arena", encuadre: "arriba" },
  "totems-touch": { imagen: "2027-totems", evento: "Open Forum 2026, en Cartagena" },
  "medusas-de-luz": { imagen: "2027-medusas", encuadre: "arriba" },
  bingo: { imagen: "2027-bingo" },
  photobooth: { imagen: "2027-photobooth" },
};
const fotoDe = (m: MediaMap, id: string) => {
  const f = FOTOS[id];
  return f ? { foto: m[f.imagen] ?? null, fotoTexto: f.evento ?? "", encuadre: f.encuadre ?? "centro" } : {};
};

// ---------------------------------------------------------------------------------------
// Las diez experiencias
// ---------------------------------------------------------------------------------------
type Ficha = {
  /** `google` es la descripción que muestra el buscador; `busqueda`, lo que la gente escribe cuando el nombre solo no lo dice. */
  slug: string; nombre: string; tarjeta: string; google: string; busqueda?: string; familia: Familia["id"]; estado?: string; tono: Tono;
  titulo: string; relato: string[]; lleva: string; ideal: string; nota?: string; imagen?: { id: string; alt: string; caption: string };
  juegos?: { titulo: string; texto: string; items: { titulo: string; texto: string; imagen?: string }[] };
};

export const FICHAS: Ficha[] = [
  {
    slug: "robot-pintor", nombre: "Robot pintor", familia: "presenciales", tono: "alba",
    google: "Un brazo robótico dibuja el retrato de cada asistente en tres minutos y en un metro cuadrado. Para homenajes, cenas de gala y activaciones en Colombia.",
    tarjeta: "Usted posa unos segundos y un brazo robótico dibuja su retrato, trazo a trazo, frente a todos.",
    titulo: "Un retrato que se dibuja frente a todos",
    relato: [
      "La persona posa unos segundos y el brazo empieza a dibujar. Al principio se ven unas pocas líneas y, poco a poco, aparecen la cara y la expresión.",
      "Quienes están cerca suelen quedarse a mirar cómo termina. En tres minutos la persona tiene su retrato y se lo puede llevar.",
    ],
    lleva: "Su retrato, impreso y digital", ideal: "Homenajes y cenas de gala",
  },
  {
    slug: "photobooth-ia-movil", nombre: "Photobooth IA móvil", familia: "presenciales", tono: "azul",
    google: "Photobooth con inteligencia artificial que recorre el evento, sin espacio fijo. La foto llega por código QR. Para ferias, congresos y activaciones de marca.",
    tarjeta: "Nuestro equipo recorre el evento con una pantalla. La gente se toma la foto donde está y la inteligencia artificial la convierte en un personaje.",
    titulo: "La foto se toma donde está la gente",
    relato: [
      "Una persona de nuestro equipo recorre el evento con una pantalla grande en la espalda y se acerca a los grupos. Cada quien escoge un estilo, posa y en un momento ve su foto convertida en un personaje.",
      "La foto se descarga en el celular con un código QR. La pantalla también va mostrando las fotos de los demás, y es fácil reconocer a un compañero.",
    ],
    lleva: "Sus fotos, por código QR", ideal: "Recesos y muestras comerciales",
    imagen: { id: "2027-andicom", alt: "Una visitante, de espaldas, frente a la pantalla que lleva una anfitriona en ANDICOM 2026", caption: "ANDICOM 2026, en Cartagena." },
  },
  {
    slug: "photo-wall-interactivo", nombre: "Photo Wall", familia: "presenciales", tono: "naranja", estado: FEBRERO,
    busqueda: "Photo Wall interactivo para eventos",
    google: "Una escena ilustrada en la que aparecen todos los asistentes de su evento, con versión festiva o formal. Disponible desde febrero de 2027.",
    tarjeta: "Todos aparecen en una misma escena ilustrada, y parte del juego es encontrarse.",
    titulo: "Una escena con todos los asistentes",
    relato: [
      "Cada persona se toma una foto y su personaje aparece animado en la pantalla, junto a los demás asistentes.",
      "La gente se busca en la escena y busca a sus compañeros. Al final queda completa, con todos los que participaron, y cada quien puede abrirla en su celular.",
    ],
    lleva: "La escena completa, en su celular", ideal: "Todo el evento, en versión festiva o formal",
    imagen: { id: "2027-photo-wall", alt: "Tres escenas ilustradas del Photo Wall: el Olimpo, una nave espacial y el Viejo Oeste", caption: `${REFERENCIA}. Algunas escenas: Olimpo, Nave espacial y Viejo Oeste.` },
  },
  {
    slug: "cara-impresa-en-oblea", nombre: "Cara impresa en oblea", familia: "presenciales", tono: "alba",
    google: "La foto de cada asistente, impresa en un minuto sobre una oblea con tintas comestibles y con su marca en el borde. Para recesos, stands y activaciones.",
    tarjeta: "La foto de cada persona, impresa en un minuto sobre una oblea con tintas comestibles. El borde puede llevar su marca.",
    titulo: "Un recuerdo que también se puede comer",
    relato: [
      "La persona se toma la foto y, un minuto después, recibe su cara impresa en una oblea con tintas comestibles.",
      "Algunos se la comen en el momento y otros prefieren llevársela a la casa. El borde puede ir con los colores de su evento.",
    ],
    lleva: "La oblea con su foto, y la foto en digital", ideal: "Recesos y stands", nota: "No necesita pantalla.",
  },
  {
    slug: "mininovelas-con-ia", nombre: "Mininovelas con IA", familia: "presenciales", tono: "noche", estado: FEBRERO,
    google: "Cada invitado protagoniza una escena de telenovela creada con inteligencia artificial, con un guion para su evento. Disponible desde febrero de 2027.",
    tarjeta: "Usted actúa treinta segundos frente a la cámara y la inteligencia artificial crea una escena de telenovela en la que es protagonista.",
    titulo: "Una telenovela con sus invitados",
    relato: [
      "La persona actúa frente a la cámara durante treinta segundos, con la expresión que le pida la historia. Con esas imágenes, la inteligencia artificial crea una escena de telenovela en la que es protagonista.",
      "Escribimos el guion para su evento, así que la historia puede incluir un lanzamiento, su marca o una anécdota que su equipo reconozca.",
    ],
    lleva: "Su video, por código QR", ideal: "Noches sociales y lanzamientos",
    imagen: { id: "exp-mininovelas", alt: "Pantalla vertical con una escena de telenovela", caption: `${REFERENCIA}.` },
  },
  {
    slug: "minitejo-con-mecha-digital", nombre: "Minitejo con mecha digital", familia: "digitales", tono: "naranja",
    busqueda: "Minitejo digital para eventos y ferias",
    google: "Minitejo digital y sin pólvora para stands y ferias: tejo y cancha de verdad, con pantalla, luz, sonido y tabla de puntajes. Un juego híbrido para su evento.",
    tarjeta: "El tejo de siempre, en un tamaño que cabe en un stand y sin pólvora. Cuando alguien acierta, la pantalla lo celebra con luz y sonido.",
    titulo: "El tejo, en el espacio de un stand",
    relato: [
      "El tejo es un juego que muchos conocen, y quien nunca lo ha jugado lo entiende rápido. La persona lanza y, cuando acierta, la pantalla responde con luz y sonido. A estos juegos, que mezclan lo físico con lo digital, también los llaman híbridos o phygital.",
      "La cancha cabe en un stand y los puntajes del día quedan a la vista, lo que anima a la gente a volver a intentarlo.",
    ],
    lleva: "Su puesto en la tabla y el premio, si gana", ideal: "Stands y zonas de exhibición", nota: "No necesita una pantalla adicional.",
    imagen: { id: "exp-minitejo", alt: "Cancha compacta de minitejo con una pantalla de puntaje", caption: `${REFERENCIA}.` },
  },
  {
    slug: "cadena-humana", nombre: "El toque", familia: "presenciales", tono: "azul",
    busqueda: "El toque, juego de integración para eventos",
    google: "Juego de integración en el que un personaje avanza cuando los asistentes se dan la mano. Para jornadas de integración, congresos y auditorios completos.",
    tarjeta: "Un juego de integración en el que un personaje avanza cuando las personas se dan la mano. Mientras más participan, más lejos llega.",
    titulo: "Un juego para acercar a las personas",
    relato: [
      "En la pantalla hay un personaje. Cuando dos personas ponen la mano en los sensores y chocan las palmas, el personaje salta.",
      "Para que llegue más lejos se necesitan más personas. Por eso quienes juegan invitan a los que están cerca, y gente que no se conocía termina participando junta.",
    ],
    lleva: "Lo que lograron entre todos", ideal: "Integraciones y zonas de paso", nota: "También se puede jugar en el escenario, con el auditorio entero.",
  },
  {
    slug: "arena-de-interacciones", nombre: "Arena con el celular", familia: "digitales", tono: "naranja", estado: FEBRERO,
    busqueda: "Arena, juegos para eventos con el celular",
    google: "Juegos para eventos que se controlan desde el celular, por equipos o de forma individual, con tabla de posiciones. Disponible desde febrero de 2027.",
    tarjeta: "Cada persona usa su celular como control y todos juegan al tiempo en la pantalla grande, en rondas cortas.",
    titulo: "Todos juegan desde su celular",
    relato: [
      "Cada persona escanea un código QR y su celular se convierte en el control de lo que pasa en la pantalla grande.",
      "Se puede jugar por equipos o de forma individual, con rondas y tabla de posiciones. Quienes están mirando pueden entrar a la siguiente ronda.",
    ],
    lleva: "La foto del podio, por código QR", ideal: "Stands y muestras comerciales",
    imagen: { id: "exp-arena-pulso", alt: "Juego de tira y afloja en la pantalla grande, controlado desde los celulares", caption: `${REFERENCIA}.` },
    juegos: {
      titulo: "Los juegos de la arena", texto: "Usted escoge cuáles se juegan ese día. La pantalla y el montaje son los mismos.",
      items: [
        { titulo: "El pulso", texto: "Tira y afloja por equipos: todos tocan la pantalla del celular y la cuerda se mueve en la grande.", imagen: "exp-arena-pulso" },
        { titulo: "Suelta en el cero", texto: "Hay que levantar el dedo justo cuando el contador llega a cero.", imagen: "exp-arena-cero" },
        { titulo: "El barco de vela", texto: "La persona sopla en el micrófono de su celular y el barco avanza.", imagen: "exp-arena-barco" },
        { titulo: "Sin soltar", texto: "Gana quien levante el dedo en el momento preciso, aunque la pantalla intente distraerlo.", imagen: "exp-arena-sin-soltar" },
        { titulo: "Apunta y suelta", texto: "El dedo estira una honda y el proyectil vuela en la pantalla grande.", imagen: "exp-arena-apunta" },
        { titulo: "Reacción", texto: "La pantalla destella y gana el primero que toque. Cada ronda dura ocho segundos.", imagen: "exp-arena-reaccion" },
      ],
    },
  },
  {
    slug: "totems-touch", nombre: "Tótems táctiles", familia: "digitales", tono: "alba",
    google: "Tótems táctiles con juegos de uno a dos minutos y la imagen de su marca. Para stands de feria, recepciones y recesos de congresos en Colombia.",
    tarjeta: "Una pantalla táctil con cuatro juegos cortos y la tabla de puntajes del día. Sirve para un stand, la recepción o los recesos.",
    titulo: "Juegos cortos para los recesos",
    relato: [
      "En los recesos la gente suele tener unos minutos libres. El tótem le permite jugar una partida de un minuto y volver a la charla.",
      "Cada persona escoge su juego y su puntaje entra a la tabla del día. Los juegos pueden llevar los colores, los productos o los mensajes de su evento.",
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
    busqueda: "Medusas de luz, instalación para eventos",
    google: "Instalación de medusas de luz que flotan sobre el salón y guardan mensajes de los asistentes. Para cenas de gala y congresos, desde febrero de 2027.",
    tarjeta: "Flotan sobre el salón y guardan mensajes. Al tocar una, se enciende y le entrega lo que otra persona escribió.",
    titulo: "Alguien dejó un mensaje para usted",
    relato: [
      "Al llegar, cada persona escribe un mensaje, que puede ser un deseo o un agradecimiento. El mensaje queda guardado en una de las medusas que flotan sobre el salón.",
      "Más tarde, alguien toca una medusa y se enciende. En su celular aparece un mensaje que escribió otra persona del evento.",
    ],
    lleva: "El mensaje que escribió otra persona", ideal: "Zonas de descanso y cenas de gala", nota: "No necesita pantalla. El montaje se hace el día anterior.",
    imagen: { id: "2027-medusas", alt: "Medusas de luz suspendidas sobre un salón a media luz", caption: `${REFERENCIA}.` },
  },
];

type Tarjeta = { dibujo: string; titulo: string; texto: string; href: string; estado: string };
const tarjetaDe = (f: Ficha): Tarjeta => ({ dibujo: f.slug, titulo: f.nombre, texto: f.tarjeta, href: `/${f.slug}`, estado: f.estado ?? "" });
const BINGO = { dibujo: "bingo", titulo: "Bingo", texto: "Presencial, virtual o híbrido, con cartones impresos o en el celular. Puede llevar números, fotos de su equipo, palabras o pistas.", href: "/bingo", estado: "" };
const PHOTOBOOTH = { dibujo: "photobooth", titulo: "Photobooth", texto: "Cabina de fotos, plataforma 360 y espejo mágico para celebraciones, ferias y lanzamientos, con los colores y el nombre de su evento.", href: "/photobooth", estado: "" };
const coleccion = (m: MediaMap, items: Tarjeta[], formato: "muro" | "fila" = "muro") => n("Coleccion", { items: items.map((i) => ({ ...i, ...fotoDe(m, i.dibujo) })), formato, layout: {}, appearance: {} });

// ---------------------------------------------------------------------------------------
// Portada
// ---------------------------------------------------------------------------------------
/** Las ocasiones por las que la gente busca un juego o una activación, y qué le sirve en cada una. */
const OCASIONES = [
  { title: "Ferias y congresos", text: "Tótems táctiles y minitejo para que la gente se detenga en el stand, y la cara impresa en oblea para los recesos.", linkLabel: "Ver los juegos", href: "/juegos-y-experiencias-digitales" },
  { title: "Fin de año y aniversarios", text: "Un bingo con la imagen de la empresa, photobooth para los grupos y el robot pintor para un homenaje o la cena.", linkLabel: "Ver el bingo", href: "/bingo" },
  { title: "Día de la familia", text: "Bingo y photobooth, dos experiencias que pueden compartir los niños y los adultos.", linkLabel: "Ver el photobooth", href: "/photobooth" },
  { title: "Integración de equipos", text: "El toque, que se juega dándose la mano, y retos por equipos para personas que trabajan juntas y casi no conversan.", linkLabel: "Ver las dinámicas", href: "/dinamicas-y-activaciones" },
  { title: "Lanzamientos y activaciones", text: "Photobooth IA móvil con los estilos de su marca. Nuestro equipo recorre el lugar y toma la foto donde está la gente.", linkLabel: "Ver el Photobooth IA móvil", href: "/photobooth-ia-movil" },
  { title: "Encuentros virtuales e híbridos", text: "Bingo desde el celular o el computador, con chat y reacciones. Unos pueden jugar en el salón y otros desde su casa.", linkLabel: "Ver cómo funciona", href: "/bingo" },
];

function portada(m: MediaMap) {
  return pagina("Inicio", [
    franja("blanco", [
      eyebrow("Juegos y activaciones para eventos"),
      heading("Lo que se vive con el cuerpo no se olvida", "h1"),
      paragraph("En KINEMO creamos y operamos experiencias interactivas, juegos y photobooths para ferias, congresos y celebraciones de empresa. Puede ser un robot que dibuja retratos, un bingo con las fotos de su equipo o un juego que avanza cuando la gente se da la mano."),
      buttons([button("Ver las experiencias", "#las-experiencias"), escribirLinea()]),
    ], { escena: "viento" }),
    franja("naranja", [
      eyebrow("Juegos para eventos empresariales"),
      heading("Los adultos también quieren jugar"),
      paragraph("Al principio miran de lejos, con el café en la mano. Por eso escogemos juegos que se entienden con solo ver a otra persona, y en la mayoría cada turno dura entre uno y tres minutos. Así es más fácil animarse en un receso o al pasar por un stand."),
    ], { escena: "golosa", borde: true }),
    franja("blanco", [
      heading("Diez experiencias interactivas para su evento"),
      coleccion(m, FICHAS.map(tarjetaDe)),
      paragraph("También llevamos bingo, presencial o virtual, y photobooth con cabina, plataforma 360 o espejo mágico."),
      buttons([linea("Bingo para eventos", "/bingo"), linea("Photobooth para eventos", "/photobooth")]),
    ], { ancla: "las-experiencias" }),
    franja("alba", [
      heading("Ideas según lo que va a celebrar"),
      cards(m, OCASIONES, { transparent: true }),
    ], { ancla: "ocasiones" }),
    franja("noche", [
      mitad([
        eyebrow("ANDICOM 2026, Cartagena"),
        heading("Dos días y medio de fotos"),
        paragraph("En ANDICOM 2026, en Cartagena, las anfitrionas recorrieron el evento con una pantalla en la espalda. 574 personas se registraron para tomarse la foto y verse convertidas en un personaje, en una activación para dos marcas."),
        paragraph("Cada luz que ve abajo representa a una de esas personas."),
      ], [foto(m, "2027-andicom", "Una visitante, de espaldas, frente a la pantalla que lleva una anfitriona en ANDICOM 2026")], 52),
    ], { escena: "desfile", borde: true, cantidad: 574 }),
    franja("blanco", [mitad([
      eyebrow("Activaciones de marca"), heading("La gente se acerca porque quiere participar"),
      paragraph("Su marca puede ir en la pantalla, en las fichas del juego, en el marco de la foto o en el borde de la oblea. La gente la ve mientras juega y también en el recuerdo que se lleva. Al final le contamos cuántas personas participaron."),
    ], [dibujo(m, "cuerda")])]),
    franja("azul", [mitad([
      eyebrow("Para las agencias"), heading("La idea y el cliente son suyos"),
      paragraph("Adaptamos la experiencia a su concepto y nos encargamos del montaje, la operación y el desmontaje. Sabemos lo importante que es para usted cumplirle a su cliente, así que cuidamos los tiempos y mantenemos informado a su equipo."),
    ], [dibujo(m, "avion")])], { borde: true }),
    franja("blanco", [
      mitad([eyebrow("Cómo empezamos"), heading("Primero, cuéntenos de su gente")], [
        paragraph("Nos ayuda saber cuántos son, qué celebran y cómo es el lugar. Con eso le proponemos una o dos experiencias, las adaptamos a la imagen de su evento y nuestro equipo se encarga de llevarlas, operarlas y recogerlas."),
        buttons([linea("Contarles de mi evento", "/contacto")]),
      ]),
    ]),
    franja("blanco", [
      mitad([heading("Detrás está Geniality"), paragraph("KINEMO es la división de juegos, dinámicas y activaciones de Geniality. Somos ingenieros, diseñadores y productores, y disfrutamos ver a la gente jugar con lo que creamos."), buttons([linea("Conocer Geniality", GENIALITY)])],
        [heading("También producimos el evento completo"), paragraph("Si necesita apoyo con todo el evento, el equipo de Gen.Lab puede encargarse de la producción."), buttons([linea("Ir a Gen.Lab", GEN_LAB)])]),
    ], { ancla: "respaldo" }),
    cierre("¿Cuándo es su evento?", "Con la fecha, la ciudad y el número de personas le recomendamos una o dos experiencias y le enviamos una propuesta. Si todavía no tiene la idea clara, la pensamos con usted."),
  ]);
}
function escribirLinea() { return button("Escribir por WhatsApp", WHATSAPP, { variant: "outline", icon: "whatsapp", iconPosition: "left" }); }

// ---------------------------------------------------------------------------------------
// Catálogo y familias
// ---------------------------------------------------------------------------------------
type Familia = { id: "digitales" | "presenciales" | "dinamicas"; slug: string; nombre: string; titulo: string; texto: string; seo: { title: string; description: string }; dibujo: string; tono: Tono; lista: string; items: Tarjeta[]; extra: { titulo: string; texto: string } };
const de = (...slugs: string[]) => slugs.map((s) => tarjetaDe(FICHAS.find((f) => f.slug === s)!));
/** Se conservan las direcciones: ya están en Google. */
export const FAMILIAS: Familia[] = [
  {
    id: "digitales", slug: "juegos-y-experiencias-digitales", nombre: "Juegos y concursos", titulo: "Juegos y concursos para eventos",
    texto: "Sirven para romper el hielo, animar una celebración de empresa o atraer visitantes a un stand. Unos se juegan con cartones, en una pantalla táctil o desde el celular. Otros mezclan lo físico con lo digital, y por eso los llaman phygital: en el minitejo usted lanza de verdad y la pantalla responde con luz y sonido.",
    seo: { title: "Juegos para eventos empresariales: bingo y concursos · KINEMO", description: "Bingo, trivias, tótems táctiles y juegos phygital, como el minitejo digital, para eventos de empresas, colegios y familias en Colombia." },
    dibujo: "arena-de-interacciones", tono: "naranja", lista: "Los juegos que puede llevar", items: [BINGO, ...de("minitejo-con-mecha-digital", "totems-touch", "arena-de-interacciones")],
    extra: { titulo: "Loterías, trivias y Genio Millonario", texto: "Son concursos para poner a prueba lo que la gente sabe de un tema, de un producto o de su propia empresa. Se pueden jugar en la pantalla del auditorio o con una persona que los conduce, y las preguntas salen de los temas que usted escoja." },
  },
  {
    id: "presenciales", slug: "experiencias-presenciales", nombre: "Experiencias presenciales", titulo: "Activaciones y experiencias presenciales",
    texto: "Un retrato dibujado por un robot, una foto impresa en una oblea, un juego que funciona cuando varios se dan la mano. Se montan en un stand, en la recepción o en la zona de recesos, y en la mayoría cada persona se lleva un recuerdo.",
    seo: { title: "Activaciones y experiencias presenciales para eventos · KINEMO", description: "Robot pintor, photobooth con IA, cabina de fotos, espejo mágico y cara impresa en oblea para ferias, congresos y celebraciones de empresa en Colombia." },
    dibujo: "photobooth-ia-movil", tono: "azul", lista: "Fotos, retratos y juegos en persona", items: [...de("robot-pintor", "photobooth-ia-movil", "cara-impresa-en-oblea", "cadena-humana"), PHOTOBOOTH, ...de("photo-wall-interactivo", "mininovelas-con-ia")],
    extra: { titulo: "Cuánto espacio se necesita", texto: "El robot pintor cabe en un metro por un metro. La oblea necesita dos por dos y las mininovelas, tres por tres. El Photobooth IA móvil no ocupa un lugar fijo, porque nuestro equipo recorre el evento con la pantalla." },
  },
  {
    id: "dinamicas", slug: "dinamicas-y-activaciones", nombre: "Dinámicas para integrar", titulo: "Dinámicas de integración para empresas y colegios",
    texto: "A veces las personas llevan años en la misma empresa y casi no han conversado. Estas dinámicas les dan un motivo para acercarse, en una jornada de integración, una capacitación, una inducción o el día de la familia.",
    seo: { title: "Dinámicas de integración empresarial · KINEMO", description: "Dinámicas y juegos de integración para empresas, colegios y familias en Colombia: jornadas de bienestar, capacitaciones, inducciones y día de la familia." },
    dibujo: "cadena-humana", tono: "alba", lista: "Dinámicas para romper el hielo", items: de("cadena-humana", "medusas-de-luz", "arena-de-interacciones", "photo-wall-interactivo"),
    extra: { titulo: "Retos por equipos", texto: "También preparamos retos guiados para trabajar en equipo, con grupos pequeños o grandes. Cuéntenos cuántos son, qué edades tienen y si ya se conocen, y adaptamos la actividad a ellos." },
  },
];
const botonesFamilias = (activa?: string) => buttons(FAMILIAS.filter((f) => f.id !== activa).map((f) => linea(f.nombre, `/${f.slug}`)));

function catalogo(m: MediaMap) {
  return pagina("Experiencias", [
    franja("naranja", [mitad([
      eyebrow("Todas las experiencias"), heading("Experiencias interactivas para eventos", "h1"),
      paragraph("Puede llevar una sola, como el robot pintor en una cena de gala, o combinar varias para los recesos y la muestra comercial. En cada página encontrará el tiempo por persona, el espacio que se necesita y lo que la gente se lleva."), botonesFamilias(),
    ], [dibujo(m, "medusas-de-luz")], 56)]),
    franja("blanco", [heading("Conozca las diez experiencias"), coleccion(m, FICHAS.map(tarjetaDe))], { borde: true }),
    franja("alba", [heading("También llevamos bingo y photobooth"), coleccion(m, [BINGO, PHOTOBOOTH], "fila")]),
    cierre("¿No sabe cuál escoger?", "Cuéntenos qué celebra y cuántas personas van, y le recomendamos la que mejor se adapte a su evento."),
  ]);
}

function familia(m: MediaMap, f: Familia) {
  return pagina(f.nombre, [
    franja(f.tono, [mitad([eyebrow(f.nombre), heading(f.titulo, "h1"), paragraph(f.texto), buttons([escribir()])], [dibujo(m, f.dibujo)], 56)]),
    franja("blanco", [heading(f.lista), coleccion(m, f.items)], { borde: true }),
    franja("alba", [mitad([heading(f.extra.titulo)], [paragraph(f.extra.texto), buttons([linea("Pedir una propuesta", "/contacto")])])]),
    franja("blanco", [heading("Otras experiencias para eventos", "h3"), botonesFamilias(f.id)]),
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
    ], [dibujo(m, f.slug, f.estado)], 50)]),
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
      heading("Lo que incluye"), paragraph("Usted puede dedicarse a atender a sus invitados. Nuestro equipo se encarga de la experiencia de principio a fin."), paragraph("El valor depende de la duración, la ciudad y el montaje. Con la fecha y el lugar le enviamos una propuesta."), buttons([escribir("Pedir una propuesta")]),
    ], [list(INCLUYE)], 48)], { borde: true }),
    franja("blanco", [heading("Combina bien con"), coleccion(m, otras.map(tarjetaDe), "fila")]),
    cierre(),
  ]);
}

// ---------------------------------------------------------------------------------------
// Nosotros, bingo, bingos especiales, photobooth y contacto
// ---------------------------------------------------------------------------------------
function nosotros(m: MediaMap) {
  return pagina("Nosotros", [
    franja("naranja", [mitad([
      eyebrow("Nosotros"), heading("Creamos experiencias interactivas, juegos y photobooths", "h1"),
      paragraph("Nos gusta ver cuando alguien deja de mirar y empieza a participar. Puede ser una gerente que celebra porque ganó una ronda, o un auditorio entero que se da la mano para que un personaje avance."),
    ], [dibujo(m, "cadena-humana")], 60)]),
    franja("blanco", [mitad([heading("Las creamos, las adaptamos y las operamos")], [
      paragraph("KINEMO es la división de Geniality dedicada a los juegos, las dinámicas y las activaciones para eventos. Somos un equipo de ingenieros, diseñadores y productores."),
      paragraph("El día del evento llegamos antes, dejamos todo funcionando y nos quedamos hasta el final. Después le contamos cuántas personas participaron."),
      buttons([linea("Conocer Geniality", GENIALITY), linea("Ver las experiencias", "/experiencias")]),
    ])], { borde: true }),
    franja("alba", [
      heading("Para quién trabajamos"),
      cards(m, [
        { title: "Empresas", text: "Áreas de talento humano, bienestar y comunicaciones que preparan una celebración, una capacitación o una jornada de integración." },
        { title: "Marcas y agencias", text: "Equipos de mercadeo, agencias y organizadores que quieren una activación para una feria, un congreso o un lanzamiento." },
        { title: "Colegios y familias", text: "Actividades escolares y encuentros familiares, sobre todo con bingo y photobooth." },
      ], { transparent: true }),
    ]),
    cierre(),
  ]);
}

function bingo(m: MediaMap) {
  return pagina("Bingo", [
    franja("naranja", [mitad([
      eyebrow("Juegos y concursos"), heading("Bingo para empresas, colegios y familias", "h1"),
      paragraph("Casi todos saben jugarlo y lo pueden compartir personas de distintas edades. Lo preparamos para el cierre o el inicio de año, una jornada de integración, una actividad del colegio o un encuentro familiar."),
      buttons([escribir("Quiero un bingo"), linea("Ver los bingos especiales", "/bingos-especiales")]),
    ], [dibujo(m, "bingo")], 54)]),
    franja("blanco", [mitad([
      heading("Un cartón con la imagen de su evento"),
      paragraph("Puede llevar sus colores, su logo y una foto de fondo. También se puede personalizar la marca con la que se tacha cada casilla."),
      paragraph("Usted escoge el tamaño del cartón y la figura con la que se gana: una letra de su empresa, una columna, cuatro cubos o un solo punto. Así el juego se ajusta al tiempo que tiene y a los premios que va a entregar."),
    ], [foto(m, "carton-imagenes", "Cartón de bingo personalizado con ilustraciones")], 58)], { borde: true }),
    franja("alba", [
      heading("Bingo presencial, virtual o híbrido"),
      cards(m, [
        { title: "Presencial", text: "Con cartones impresos o con el celular, después de escanear un código QR. La balotera se proyecta en la pantalla." },
        { title: "Virtual", text: "Los participantes reciben un enlace por WhatsApp o por correo, se registran y juegan desde el celular o el computador, con chat y reacciones." },
        { title: "Híbrido", text: "Unas personas juegan en el salón y otras desde su casa, en la misma partida y con las mismas balotas." },
      ], { transparent: true }),
    ]),
    franja("azul", [mitad([
      heading("El ganador se confirma en el momento"),
      paragraph("Cada cartón tiene un código. Cuando alguien canta bingo, el sistema revisa si ganó, sin necesidad de repasar los números uno por uno."),
      buttons([escribir("Preguntar por una fecha")]),
    ], [foto(m, "carton-numeros", "Cartón de bingo con números")], 58)], { borde: true }),
    franja("blanco", [heading("Combina bien con"), coleccion(m, de("minitejo-con-mecha-digital", "totems-touch", "photobooth-ia-movil"), "fila")]),
    cierre("Conversemos sobre su bingo", "Cuéntenos la fecha, cuántas personas juegan más o menos y si será presencial, virtual o híbrido. Con eso le enviamos una propuesta."),
  ]);
}

function bingosEspeciales(m: MediaMap) {
  const modo = (titulo: string, textos: string[], id: string, alt: string, tono: Tono, borde = false) => franja(tono, [mitad([heading(titulo), ...textos.map((t) => paragraph(t))], [foto(m, id, alt)], 58)], { borde });
  return pagina("Bingos especiales", [
    franja("alba", [mitad([
      eyebrow("Juegos y concursos"), heading("Bingos especiales con fotos, pistas y palabras", "h1"),
      paragraph("El cartón puede llevar las fotos de su equipo, sus productos o las respuestas de una capacitación. Usted nos comparte el material y nosotros armamos los cartones, impresos o para el celular."),
      buttons([escribir("Quiero un bingo especial"), linea("Ver el bingo para eventos", "/bingo")]),
    ], [dibujo(m, "bingo")], 54)]),
    modo("Bingo con imágenes", ["Se juega como una lotería, con las fotos o las ilustraciones que usted escoja."], "carton-imagenes", "Cartón de bingo con ilustraciones", "blanco"),
    modo("Bingo con pistas", ["Quien dirige hace una pregunta y la respuesta está en el cartón. Es una buena forma de repasar los temas de una capacitación."], "carton-pistas", "Cartón de bingo con pistas y una pregunta de química", "azul", true),
    modo("Bingo con números", ["Es el bingo tradicional, con balotera digital. Usted decide cuántas balotas hay y qué tan rápido salen."], "carton-numeros", "Cartón de bingo con números", "blanco"),
    modo("Bingo mezclado", ["Números, palabras e imágenes en el mismo cartón, para quienes quieren un juego más variado."], "carton-mezclado", "Cartón de bingo con números y emojis", "naranja", true),
    cierre("¿Qué le gustaría poner en el cartón?", "Envíenos las ideas, las fotos o las preguntas, y preparamos los cartones con usted."),
  ]);
}

function photobooth(m: MediaMap) {
  return pagina("Photobooth", [
    franja("azul", [mitad([
      eyebrow("Experiencias presenciales"), heading("Photobooth para eventos", "h1"),
      paragraph("Para fiestas de empresa, ferias, lanzamientos y celebraciones familiares. La gente se junta, posa y se lleva la foto impresa o en el celular, con los colores y el nombre de su evento."),
      buttons([escribir("Quiero un photobooth"), linea("Ver el Photobooth IA móvil", "/photobooth-ia-movil")]),
    ], [dibujo(m, "photobooth")], 54)]),
    franja("blanco", [
      heading("Cuatro formatos para escoger"),
      cards(m, [
        { title: "La cabina", text: "Fotos con los marcos de su evento, en tira o en el tamaño que prefiera. Se imprimen en el momento o se descargan con un código QR." },
        { title: "Photobooth 360", text: "Una plataforma con luces y una cámara que gira alrededor de la persona. El resultado es un video corto, listo para compartir." },
        { title: "Espejo mágico", text: "La persona se ve en el espejo tal como va a quedar en la foto, así que puede acomodarse antes de tomarla." },
        { title: "Photobooth IA móvil", text: "Nuestro equipo recorre el evento con una pantalla y la inteligencia artificial convierte a cada persona en un personaje.", linkLabel: "Conocerlo", href: "/photobooth-ia-movil" },
      ], { columns: 4, transparent: true }),
    ], { borde: true }),
    franja("alba", [mitad([
      heading("Un recuerdo con la imagen de su evento"),
      paragraph("Antes del evento preparamos los marcos con sus colores, su nombre y su logo. Si es una activación de marca, el Photobooth IA móvil también puede usar estilos creados para esa marca."),
    ], [foto(m, "2027-andicom", "Una visitante, de espaldas, frente a la pantalla que lleva una anfitriona en ANDICOM 2026", "El Photobooth IA móvil en ANDICOM 2026, en Cartagena.")], 50)]),
    franja("blanco", [heading("Combina bien con"), coleccion(m, de("robot-pintor", "cara-impresa-en-oblea", "cadena-humana"), "fila")]),
    cierre(),
  ]);
}

function contacto() {
  const campo = (label: string, name: string, type: string, required = false, options = "", placeholder = type === "select" ? "Escoja una opción" : "") => ({ label, name, type, required, placeholder, options });
  return pagina("Contacto", [
    franja("naranja", [row([
      column([
        eyebrow("Contacto"), heading("Hablemos de su evento", "h1"),
        paragraph("Cuéntenos qué va a celebrar, a quiénes quiere reunir, la fecha y cómo es el lugar. Le ayudamos a escoger la experiencia según su público, el espacio y el presupuesto. Si todavía no tiene todo definido, lo pensamos juntos."),
        buttons([button(`WhatsApp ${TELEFONO}`, WHATSAPP, { icon: "whatsapp", iconPosition: "left" })]),
        paragraph("Estamos en Bogotá y también viajamos a otras ciudades."),
      ], { desktop: { width: "46%" } }),
      column([
        n("Form", {
          formId: "contacto",
          fields: [
            campo("Nombre", "nombre", "text", true), campo("Correo", "email", "email", true), campo("Teléfono", "telefono", "tel"),
            campo("¿Qué le llamó la atención?", "interes", "select", false, [...FICHAS.map((f) => f.nombre), "Bingo", "Photobooth", "Todavía no lo sé"].join(", ")),
            campo("Cuéntenos de su evento", "mensaje", "textarea", false, "", "La fecha, la ciudad, cuántas personas van…"),
          ],
          submitLabel: "Enviar", successMessage: "Gracias por escribirnos. Leeremos su mensaje y le responderemos pronto.", buttonVariant: "primary",
          layout: { desktop: { maxWidth: "100%", padding: { top: "34px", bottom: "34px", left: "34px", right: "34px" } }, mobile: { padding: { top: "24px", bottom: "24px", left: "20px", right: "20px" } } },
          appearance: { background: "#FFFFFF", border: { radius: "28px" } },
        }),
        n("RichText", { body: `<p>Usamos estos datos para responderle. Puede consultar aquí nuestra <a href="${POLITICA}">política de datos</a>.</p>`, layout: {}, appearance: {} }),
      ], { desktop: { width: "54%" } }),
    ], undefined, "start")]),
  ]);
}

// ---------------------------------------------------------------------------------------
// Sitio
// ---------------------------------------------------------------------------------------
export const SEO_INICIO = {
  title: "KINEMO: juegos y activaciones para eventos empresariales",
  description: "Experiencias interactivas, juegos, bingo y photobooths para ferias, congresos y celebraciones de empresa en Colombia. Los creamos y los operamos en su evento.",
};
export type Pagina2027 = { slug: string; nombre: string; seo: { title: string; description: string }; datos: (m: MediaMap) => PageData };

export const PAGINAS_2027: Pagina2027[] = [
  { slug: "inicio", nombre: "Inicio", seo: SEO_INICIO, datos: portada },
  { slug: "experiencias", nombre: "Experiencias", seo: { title: "Experiencias interactivas para eventos en Colombia · KINEMO", description: "Diez experiencias, bingo y photobooth para ferias, congresos y eventos corporativos. Vea el tiempo por persona, el espacio y lo que la gente se lleva." }, datos: catalogo },
  ...FAMILIAS.map((f) => ({ slug: f.slug, nombre: f.nombre, seo: f.seo, datos: (m: MediaMap) => familia(m, f) })),
  { slug: "nosotros", nombre: "Nosotros", seo: { title: "Quiénes hacemos KINEMO · Geniality", description: "KINEMO es la división de juegos, dinámicas y activaciones de Geniality: ingenieros, diseñadores y productores que crean experiencias para eventos." }, datos: nosotros },
  { slug: "bingo", nombre: "Bingo", seo: { title: "Bingo para empresas: presencial, virtual o híbrido · KINEMO", description: "Bingo para eventos empresariales, colegios y familias, con cartones impresos o en el celular, la imagen de su evento y validación inmediata del ganador." }, datos: bingo },
  { slug: "bingos-especiales", nombre: "Bingos especiales", seo: { title: "Bingos personalizados con fotos y pistas · KINEMO", description: "Bingos personalizados con las fotos de su equipo, sus productos o preguntas de una capacitación, para eventos presenciales, virtuales e híbridos." }, datos: bingosEspeciales },
  { slug: "photobooth", nombre: "Photobooth", seo: { title: "Photobooth para eventos: cabina, 360 y espejo · KINEMO", description: "Photobooth para eventos empresariales y celebraciones en Colombia: cabina de fotos, plataforma 360, espejo mágico y photobooth móvil con IA." }, datos: photobooth },
  ...FICHAS.map((f) => ({ slug: f.slug, nombre: f.nombre, seo: { title: `${f.busqueda ?? `${f.nombre} para eventos`} · KINEMO`, description: f.google }, datos: (m: MediaMap) => ficha(m, f) })),
  { slug: "contacto", nombre: "Contacto", seo: { title: "Contacto · KINEMO, juegos para eventos", description: "Cuéntenos la fecha, la ciudad y cuántas personas van, y le proponemos un juego o una activación para su evento. Estamos en Bogotá y viajamos a otras ciudades." }, datos: contacto },
];

/** La que se ve al compartir un enlace del sitio. */
export const IMAGEN_COMPARTIR = "2027-compartir";

const altDeJuego = (id: string) => {
  for (const f of FICHAS) for (const j of f.juegos?.items ?? []) if (j.imagen === id) return `Juego «${j.titulo}» de ${f.nombre}. ${REFERENCIA}`;
  return REFERENCIA;
};

/** Imágenes que usan las páginas. Las que ya están en la biblioteca se reutilizan. */
export const IMAGENES_2027: { id: string; ruta: string; alt: string; referencia?: boolean }[] = [
  { id: "2027-andicom", ruta: "/kinemo/2027/andicom-2026.jpg", alt: "Una visitante, de espaldas, frente a la pantalla que lleva una anfitriona en ANDICOM 2026" },
  { id: "2027-el-toque", ruta: "/kinemo/2027/el-toque.jpg", alt: "Un auditorio de pie mientras la pantalla muestra el avance del juego, en el Congreso PHropio 2024" },
  { id: "2027-totems", ruta: "/kinemo/2027/totems.jpg", alt: "Tres asistentes juegan en un tótem táctil en el Open Forum 2026" },
  { id: "2027-medusas", ruta: "/kinemo/2027/medusas.jpg", alt: "Medusas de luz suspendidas sobre un salón a media luz", referencia: true },
  { id: "2027-photo-wall", ruta: "/kinemo/2027/photo-wall.jpg", alt: "Tres escenas ilustradas del Photo Wall", referencia: true },
  { id: "2027-bingo", ruta: "/kinemo/2027/bingo.jpg", alt: "Un grupo juega bingo frente a una pantalla con las balotas", referencia: true },
  { id: "2027-photobooth", ruta: "/kinemo/2027/photobooth.jpg", alt: "Un grupo de amigos posa y baila en una fiesta", referencia: true },
  { id: "exp-robot-pintor", ruta: "/kinemo/exp-robot-pintor.jpg", alt: "Un brazo robótico dibuja un retrato junto a la pantalla donde se toma la foto", referencia: true },
  { id: "exp-oblea", ruta: "/kinemo/exp-oblea.jpg", alt: "Dos personas miran una oblea con una foto impresa", referencia: true },
  { id: "exp-arena", ruta: "/kinemo/exp-arena.jpg", alt: "Un grupo juega desde el celular frente a una pantalla grande", referencia: true },
  { id: "exp-mininovelas", ruta: "/kinemo/exp-mininovelas.jpg", alt: "Dos personas se ríen frente a una pantalla vertical con una escena de telenovela", referencia: true },
  { id: "exp-minitejo", ruta: "/kinemo/exp-minitejo.jpg", alt: "Cancha compacta de minitejo con una pantalla de puntaje", referencia: true },
  ...[...["pulso", "cero", "barco", "sin-soltar", "apunta", "reaccion"].map((x) => `arena-${x}`), ...["lucky-grab", "concentrese", "tuberias", "reaccion"].map((x) => `totem-${x}`)]
    .map((x) => ({ id: `exp-${x}`, ruta: `/kinemo/exp-${x}.jpg`, alt: altDeJuego(`exp-${x}`), referencia: true })),
  ...Object.entries({ imagenes: "Cartón de bingo personalizado con ilustraciones", pistas: "Cartón de bingo con pistas y una pregunta de química", numeros: "Cartón de bingo con números", mezclado: "Cartón de bingo con números y emojis" })
    .map(([x, alt]) => ({ id: `carton-${x}`, ruta: `/bingos/carton-${x}.jpg`, alt })),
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
        navLink("experiencias", "Experiencias", "/experiencias", [...familias("nav"), enlace("nav-todas", "Ver todas", "/experiencias")]),
        navLink("bingo", "Bingo", "/bingo"), navLink("photobooth", "Photobooth", "/photobooth"), navLink("nosotros", "Nosotros", "/nosotros"),
      ],
      buttons: [{ id: "contacto", label: "Cuéntenos la fecha", href: "/contacto", variant: "primary" }],
      colors: { background: "#FFFFFF", text: "#133851", hover: "#133851", transparentText: "#133851" },
      fontSize: "17px", fontWeight: 600, gap: "34px", paddingY: "14px", maxWidth: "1480px", collapseAt: "tablet", mobileMenu: "drawer",
    },
    footer: {
      ...base.footer, enabled: true, logo: m["logo-kinemo-blanco"] ?? actual.footer.logo, logoHeight: { desktop: "38px" },
      about: "Juegos, dinámicas y activaciones para eventos.\nUna división de Geniality.",
      columns: [
        { id: "experiencias", title: "Experiencias", links: [...familias("pie"), enlace("pie-bingo", "Bingo", "/bingo"), enlace("pie-photobooth", "Photobooth", "/photobooth")] },
        { id: "geniality", title: "Nuestros otros sitios", links: [enlace("pie-geniality", "Geniality", GENIALITY), enlace("pie-genlab", "Gen.Lab, producción de eventos", GEN_LAB), enlace("pie-genhealth", "Gen.Health", "https://genhealth.geniality.com.co/"), enlace("pie-magnetic", "Magnetic", "https://magneticevents.co/")] },
        { id: "hablemos", title: "Hablemos", links: [enlace("pie-wa", `WhatsApp ${TELEFONO}`, WHATSAPP, true), enlace("pie-contacto", "Formulario de contacto", "/contacto"), enlace("pie-nosotros", "Nosotros", "/nosotros")] },
      ],
      /* las redes que haya en el panel se conservan; el WhatsApp pasa al número único */
      social: actual.footer.social.map((r) => (r.network === "whatsapp" ? { ...r, url: WHATSAPP } : r)), copyright: "© {year} KINEMO, una división de Geniality", legalLinks: [enlace("pie-datos", "Política de datos", POLITICA)],
      colors: { background: "#133851", text: "#FFFFFF", muted: "#CDDBE4", link: "#FFFFFF" }, background: { image: null, overlayColor: "#133851", overlayOpacity: 0 },
      socialStyle: { variant: "circle", background: "#FA9209", color: "#133851" }, paddingY: "84px", maxWidth: "1480px", linkSize: "17px",
    },
  };
}
