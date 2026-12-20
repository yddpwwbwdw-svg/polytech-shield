/*
  CATÁLOGO EDITABLE — POLYTECH SHIELD

  Cambia aquí los nombres, descripciones, precios, cantidades y fotos.
  Cada producto usa exactamente dos imágenes. Reemplaza las dos direcciones
  dentro de images por tus propias fotos, por ejemplo:
  images: ["img/productos/tire-shine-frente.jpg", "img/productos/tire-shine-aplicacion.jpg"]

  price: escribe un número (ejemplo: 85000) o déjalo en null.
  quantity: escribe las unidades disponibles o déjalo en null.
  Los valores null se muestran como "Por confirmar".
*/
window.POLYTECH_CONFIG = { currency: "COP", locale: "es-CO" };

window.POLYTECH_PRODUCTS = [
  {
    number: "01", name: "TIRE SHINE", category: "Exterior",
    description: "Abrillantador y acondicionador de neumáticos.",
    price: null, quantity: null,
    images: [
      "https://images.unsplash.com/photo-1789122848497-1538bd70d8ca?auto=format&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1761934658331-2e00b20dc6c6?auto=format&fit=crop&fm=jpg&q=85&w=1000"
    ]
  },
  {
    number: "02", name: "TRIM RESTORER", category: "Exterior",
    description: "Restaurador de plásticos y molduras.",
    price: null, quantity: null,
    images: [
      "https://images.unsplash.com/photo-1781627153852-7458476debb3?auto=format&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1761934658331-2e00b20dc6c6?auto=format&fit=crop&fm=jpg&q=85&w=1000"
    ]
  },
  {
    number: "03", name: "SHIELD PROTECT", category: "Visibilidad",
    description: "Tratamiento hidrorrepelente y antiempañante para visores, parabrisas, retrovisores y vidrios.",
    price: null, quantity: null,
    images: [
      "https://images.unsplash.com/photo-1788581170972-a58085d6a990?auto=format&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1775687902964-c790f40a8dbd?auto=format&fit=crop&fm=jpg&q=85&w=1000"
    ]
  },
  {
    number: "04", name: "INTERIOR DETAILER", category: "Interior",
    description: "Silicona para limpieza y mantenimiento de superficies interiores.",
    price: null, quantity: null,
    images: [
      "https://images.unsplash.com/photo-1789122848497-1538bd70d8ca?auto=format&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1694678505384-5c28eb08dc60?auto=format&fit=crop&fm=jpg&q=85&w=1000"
    ]
  },
  {
    number: "05", name: "FÓRMULA 05", category: "En desarrollo",
    description: "Espacio reservado para el próximo producto de la línea.",
    price: null, quantity: null,
    images: [
      "https://images.unsplash.com/photo-1736310305282-2603cf03cb82?auto=format&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1780558852669-1bd1ae615506?auto=format&fit=crop&fm=jpg&q=85&w=1000"
    ]
  },
  {
    number: "06", name: "FÓRMULA 06", category: "En desarrollo",
    description: "Espacio reservado para el próximo producto de la línea.",
    price: null, quantity: null,
    images: [
      "https://images.unsplash.com/photo-1761000989410-3fa81f1b94cb?auto=format&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1775687902964-c790f40a8dbd?auto=format&fit=crop&fm=jpg&q=85&w=1000"
    ]
  },
  {
    number: "07", name: "FÓRMULA 07", category: "En desarrollo",
    description: "Espacio reservado para el próximo producto de la línea.",
    price: null, quantity: null,
    images: [
      "https://images.unsplash.com/photo-1781627153852-7458476debb3?auto=format&fit=crop&fm=jpg&q=85&w=1000",
      "https://images.unsplash.com/photo-1761000989410-3fa81f1b94cb?auto=format&fit=crop&fm=jpg&q=85&w=1000"
    ]
  }
];
