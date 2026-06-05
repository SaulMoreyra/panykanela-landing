/** Rutas destacadas en la landing. */
export const images = {
  hero: "/images/roles-canela-glaseados-primer-plano.webp",
  story: "/images/pan-elote-coricos-rustico.webp",
  products: {
    panDulce: "/images/conchas-bandeja-mexicanas.webp",
    pasteles: "/images/tarta-chocolate-frutos-rojos.webp",
    galletas: "/images/galletas-mermelada-corazon-apiladas.webp",
  },
} as const;

export type GalleryCategory =
  | "pan-dulce"
  | "pasteles"
  | "galletas"
  | "temporada";

export type GalleryFilter = "todos" | GalleryCategory;

export type GalleryItem = {
  id: string;
  src: string;
  title: string;
  alt: string;
  category: GalleryCategory;
  orientation: "portrait" | "landscape";
};

/** Catálogo completo — 27 fotos en /public/images. */
export const galleryCatalog: GalleryItem[] = [
  {
    id: "galletas-mermelada-corazon-grid-rojo",
    src: "/images/galletas-mermelada-corazon-grid-rojo.webp",
    title: "Galletas con mermelada",
    alt: "Galletas con mermelada en forma de corazón sobre fondo rojo",
    category: "galletas",
    orientation: "portrait",
  },
  {
    id: "galletas-mermelada-corazon-apiladas",
    src: "/images/galletas-mermelada-corazon-apiladas.webp",
    title: "Galletas de corazón",
    alt: "Montón de galletas con mermelada roja y azúcar cristal",
    category: "galletas",
    orientation: "landscape",
  },
  {
    id: "galleta-chocolate-chip-partida",
    src: "/images/galleta-chocolate-chip-partida.webp",
    title: "Galleta con chocolate",
    alt: "Galleta grande de chocolate partida mostrando el interior",
    category: "galletas",
    orientation: "portrait",
  },
  {
    id: "galleta-chocolate-chip-vitrina",
    src: "/images/galleta-chocolate-chip-vitrina.webp",
    title: "Galleta en vitrina",
    alt: "Galleta de chocolate sobre plato en vitrina de panadería",
    category: "galletas",
    orientation: "portrait",
  },
  {
    id: "pay-manzana-galletas-corazon-mesa",
    src: "/images/pay-manzana-galletas-corazon-mesa.webp",
    title: "Pay de manzana",
    alt: "Pay de manzana con rejilla y galletas en forma de corazón",
    category: "pasteles",
    orientation: "portrait",
  },
  {
    id: "budin-naranja-leche-desayuno",
    src: "/images/budin-naranja-leche-desayuno.webp",
    title: "Budín de naranja",
    alt: "Budín de naranja en rodajas con fruta y vaso de leche",
    category: "pasteles",
    orientation: "landscape",
  },
  {
    id: "pay-calabaza-mini-calabazas",
    src: "/images/pay-calabaza-mini-calabazas.webp",
    title: "Pay de calabaza",
    alt: "Pay de calabaza decorado con mini calabazas de fondant",
    category: "temporada",
    orientation: "landscape",
  },
  {
    id: "croissant-capas-cafe",
    src: "/images/croissant-capas-cafe.webp",
    title: "Croissant",
    alt: "Croissant partido mostrando capas de mantequilla en cafetería",
    category: "pasteles",
    orientation: "portrait",
  },
  {
    id: "tarta-chocolate-frutos-rojos",
    src: "/images/tarta-chocolate-frutos-rojos.webp",
    title: "Tarta de chocolate",
    alt: "Tarta de chocolate con fresas, frambuesas, moras y arándanos",
    category: "pasteles",
    orientation: "portrait",
  },
  {
    id: "pay-limon-merengue-capas",
    src: "/images/pay-limon-merengue-capas.webp",
    title: "Pay de limón",
    alt: "Corte de pay de limón con merengue tostado",
    category: "pasteles",
    orientation: "portrait",
  },
  {
    id: "pay-calabaza-chocolate-vista-superior",
    src: "/images/pay-calabaza-chocolate-vista-superior.webp",
    title: "Pay de calabaza",
    alt: "Vista superior de pay de calabaza con decoración de chocolate",
    category: "temporada",
    orientation: "landscape",
  },
  {
    id: "cheesecake-fresas-moras-vista-superior",
    src: "/images/cheesecake-fresas-moras-vista-superior.webp",
    title: "Cheesecake de frutos rojos",
    alt: "Cheesecake cubierto de fresas y moras visto desde arriba",
    category: "pasteles",
    orientation: "portrait",
  },
  {
    id: "conos-crema-azucarados",
    src: "/images/conos-crema-azucarados.webp",
    title: "Conos de crema",
    alt: "Conos de crema pastelera cubiertos de azúcar",
    category: "pan-dulce",
    orientation: "portrait",
  },
  {
    id: "cheesecake-fresas-moras-perfil",
    src: "/images/cheesecake-fresas-moras-perfil.webp",
    title: "Cheesecake",
    alt: "Perfil de cheesecake con fresas, moras y base de galleta",
    category: "pasteles",
    orientation: "landscape",
  },
  {
    id: "conchas-bandeja-mexicanas",
    src: "/images/conchas-bandeja-mexicanas.webp",
    title: "Conchas",
    alt: "Bandeja de conchas mexicanas vainilla y chocolate recién horneadas",
    category: "pan-dulce",
    orientation: "portrait",
  },
  {
    id: "pay-manzana-lattice-corte",
    src: "/images/pay-manzana-lattice-corte.webp",
    title: "Pay de manzana",
    alt: "Primer plano del pay de manzana con costra de rejilla dorada",
    category: "pasteles",
    orientation: "landscape",
  },
  {
    id: "pan-elote-coricos-rustico",
    src: "/images/pan-elote-coricos-rustico.webp",
    title: "Pan de elote",
    alt: "Pan de elote y coricos en mesa rústica con café y mazorcas",
    category: "pan-dulce",
    orientation: "portrait",
  },
  {
    id: "muffins-manzana-canela-apilados",
    src: "/images/muffins-manzana-canela-apilados.webp",
    title: "Muffins de manzana",
    alt: "Muffins de manzana y canela apilados con nueces",
    category: "pasteles",
    orientation: "portrait",
  },
  {
    id: "empanadas-dulces-azucaradas",
    src: "/images/empanadas-dulces-azucaradas.webp",
    title: "Empanadas dulces",
    alt: "Empanadas dulces rellenas de fruta cubiertas de azúcar",
    category: "pan-dulce",
    orientation: "portrait",
  },
  {
    id: "muffins-chocolate-caja-regalo",
    src: "/images/muffins-chocolate-caja-regalo.webp",
    title: "Muffins de chocolate",
    alt: "Cuatro muffins de chocolate en caja para regalo",
    category: "temporada",
    orientation: "portrait",
  },
  {
    id: "galletas-jengibre-navidad-bandeja",
    src: "/images/galletas-jengibre-navidad-bandeja.webp",
    title: "Galletas de jengibre",
    alt: "Bandeja de galletas de jengibre decoradas para navidad",
    category: "temporada",
    orientation: "portrait",
  },
  {
    id: "casa-jengibre-decorada",
    src: "/images/casa-jengibre-decorada.webp",
    title: "Casa de jengibre",
    alt: "Casa de jengibre decorada con glaseado blanco",
    category: "temporada",
    orientation: "portrait",
  },
  {
    id: "pan-dulce-polvillo-caida",
    src: "/images/pan-dulce-polvillo-caida.webp",
    title: "Pan dulce",
    alt: "Pan dulce espolvoreado con azúcar en caída sobre doily",
    category: "pan-dulce",
    orientation: "portrait",
  },
  {
    id: "cheesecake-rebanada-chocolate",
    src: "/images/cheesecake-rebanada-chocolate.webp",
    title: "Rebanada de cheesecake",
    alt: "Rebanada de cheesecake con drizzel de chocolate",
    category: "pasteles",
    orientation: "portrait",
  },
  {
    id: "roles-canela-glaseados-macro",
    src: "/images/roles-canela-glaseados-macro.webp",
    title: "Roles de canela",
    alt: "Macro de roles de canela glaseados en bandeja",
    category: "pan-dulce",
    orientation: "portrait",
  },
  {
    id: "roles-canela-glaseados-primer-plano",
    src: "/images/roles-canela-glaseados-primer-plano.webp",
    title: "Roles de canela",
    alt: "Roles de canela glaseados en primer plano",
    category: "pan-dulce",
    orientation: "landscape",
  },
  {
    id: "pay-limon-merengue-capas-2",
    src: "/images/pay-limon-merengue-capas-2.webp",
    title: "Pay de limón",
    alt: "Segundo encuadre de pay de limón con merengue",
    category: "pasteles",
    orientation: "portrait",
  },
];

export const galleryFilters: { id: GalleryFilter; label: string }[] = [
  { id: "todos", label: "Todo" },
  { id: "pan-dulce", label: "Pan dulce" },
  { id: "pasteles", label: "Pasteles" },
  { id: "galletas", label: "Galletas" },
  { id: "temporada", label: "Temporada" },
];
