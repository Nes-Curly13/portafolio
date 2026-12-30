// Contenido del portafolio. Este es el único archivo que hay que editar.
// Lo que quede vacío ("" o []) no aparece en la página.

const perfil = {
  nombre: "Nestor Giraldo",
  titulo: "Modelador BIM",
  presentacion: "Aquí reúno los proyectos en los que he participado y lo que hice en cada uno.",
  ciudad: "",
  enlaces: [
    { texto: "LinkedIn", url: "https://www.linkedin.com/in/nestorgiraldo/" },
  ],
};

// El proyecto más nuevo va primero. Para agregar otro, copia un bloque { ... } y pégalo arriba.
const proyectos = [
  {
    id: "planta-industrial",   // sin espacios ni tildes; no se repite
    nombre: "Modelo BIM de una planta industrial existente",
    fecha: "2026",
    estado: "En ajustes finales",
    resumen: "Modelado en Revit de una planta existente: arquitectura, estructura y redes sanitaria, pluvial y de procesos, a partir de nube de puntos, fotos y planos.",
    portada: { src: "img/planta-modelo.webp", alt: "Modelo 3D de la planta con muros translúcidos, tanques grises, equipos en naranja y tuberías en azul y verde" },
    cifra: { valor: "+700", texto: "tramos de tubería modelados, con sus cajas, pozos y cárcamos" },
    participacion: [
      ["Criterios de modelado", "Definí cómo ajustar arquitectura, estructura y redes cuando la nube de puntos, las fotos y los planos no coincidían."],
      ["Revisión técnica", "Coordiné varias rondas de correcciones, incluidos los cruces entre tuberías y vigas."],
      ["Simulación hidráulica", "Orienté la preparación de la red para simularla, con una prueba básica en EPA SWMM usando caudales supuestos."],
      ["Entregables", "Coordiné modelos RVT e IFC, planos por edificio y tablas de cantidades."],
      ["IA en el flujo BIM", "Integré Claude como apoyo para modelar, revisar y documentar."],
    ],
    imagenes: [
      { src: "img/planta-redes.webp", alt: "Tuberías y cajas en 3D, azules y verdes", pie: "Detalle de las redes: procesos en azul, lluvias en verde." },
      { src: "img/planta-canal.webp", alt: "Canal de cubierta amarillo sobre un bajante verde", pie: "Canal de cubierta con su bajante, hecho como familia propia de Revit." },
    ],
    herramientas: ["Revit", "IFC", "Nube de puntos", "EPA SWMM", "Excel", "Claude"],
  },
];
