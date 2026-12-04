// Contenido del sitio Ray Volt.
// Los textos "Lorem ipsum" son de ejemplo (vienen así en el Figma) y se reemplazan por los reales.

const LOREM_CORTO =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry.";
const LOREM_MEDIO =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley.";
const LOREM_LARGO =
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type.";

export const menu = [
  { label: "Productos y servicios", href: "#servicios" },
  { label: "App", href: "#app" },
  { label: "Mapa", href: "#mapa" },
  { label: "Contacto", href: "#contacto" },
];

export const banner = [
  {
    titulo: "Carga tu vehículo con el sol",
    texto: LOREM_MEDIO,
    boton: { label: "Saber más", href: "#servicios" },
    imagen: "/imagenes/figma/banner-cargador.png",
  },
  {
    titulo: "Energía limpia en cada recarga",
    texto: LOREM_MEDIO,
    boton: { label: "Saber más", href: "#servicios" },
    imagen: "/imagenes/figma/banner-cargador.png",
  },
  {
    titulo: "Estaciones solares en Colombia",
    texto: LOREM_MEDIO,
    boton: { label: "Ver mapa", href: "#mapa" },
    imagen: "/imagenes/figma/banner-cargador.png",
  },
  {
    titulo: "Recarga desde la app",
    texto: LOREM_MEDIO,
    boton: { label: "Saber más", href: "#app" },
    imagen: "/imagenes/figma/banner-cargador.png",
  },
  {
    titulo: "Haz parte de la red Ray Volt",
    texto: LOREM_MEDIO,
    boton: { label: "Contáctanos", href: "#contacto" },
    imagen: "/imagenes/figma/banner-cargador.png",
  },
];

export const servicios = [
  { titulo: "Carga Pública", texto: LOREM_CORTO, imagen: null, href: "#contacto" },
  { titulo: "Carga Residencial", texto: LOREM_CORTO, imagen: null, href: "#contacto" },
  { titulo: "Carga Empresarial", texto: LOREM_CORTO, imagen: null, href: "#contacto" },
];

export const appSeccion = {
  titulo: "Nueva Ray Volt App, recargada para una nueva experiencia",
  // Orden de izquierda a derecha, como en el diseño.
  capturas: [
    // alto: true = arranca arriba y baja; false = arranca abajo y sube (animación del Figma).
    { src: "/imagenes/figma/app-2.png", alt: "Inicio de sesión en la app Ray Volt", alto: false },
    { src: "/imagenes/figma/app-1.png", alt: "Pantalla de bienvenida de la app Ray Volt", alto: true },
    { src: "/imagenes/figma/app-3.png", alt: "Listado de estaciones de carga cercanas", alto: false },
    { src: "/imagenes/figma/app-4.png", alt: "Método de pago registrado", alto: true },
    { src: "/imagenes/figma/app-5.png", alt: "Método de pago rechazado", alto: false },
  ],
};

export const expansion = {
  titulo: "Expansión",
  presentesEn: { titulo: "Presentes en:", texto: LOREM_CORTO },
  textoDerecha: "Lorem Ipsum is simply dummy text of the printing and typesetting.",
  seParte: {
    titulo: "Sé parte",
    texto: LOREM_CORTO,
    botones: [
      { label: "Saber más", href: "#contacto" },
      { label: "Ver mapa", href: "#mapa" },
    ],
  },
  mapa: "/imagenes/figma/mapa-colombia.png",
};

export const contacto = {
  titulo: "Contáctanos",
  texto: LOREM_LARGO,
  textoSecundario: LOREM_CORTO,
};

export const empresa = {
  // En el Figma aparece "Comercial@Rayvoltt.com"; pendiente confirmar el correo real.
  email: "Comercial@Rayvoltt.com",
  telefono: "(+57) 301 456 0975",
  telefonoHref: "tel:+573014560975",
};

// Interruptores del sitio.
// mostrarLogin: true muestra el botón "Login" en el menú y habilita la página /login
// (pantalla de crear cuenta del Figma, solo visual por ahora). false la oculta.
export const funciones = {
  mostrarLogin: false,
};
