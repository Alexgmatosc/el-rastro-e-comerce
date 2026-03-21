import type { Product } from "../types/product";

export const PRODUCTS: Product[] = [
  {
    id: "vestido-laguna",
    name: "Vestido Laguna",
    price: 129,
    category: "Vestidos",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200",
    description:
      "Vestido de lino ligero y transpirable, ideal para dias calidos. Silueta fluida y caida natural para un look refinado sin esfuerzo.",
    composition: "100% lino europeo de gramaje medio.",
    fit: "Corte fluido con cintura suave y largo midi.",
    care: "Lavar en frio, ciclo delicado. Secar al aire y planchar a baja temperatura.",
    galleryImages: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=1200",
    ],
    colors: ["Sage", "Sand", "Cream"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "camisa-arenal",
    name: "Camisa Arenal",
    price: 89,
    category: "Camisas",
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=1200",
    description:
      "Camisa de lino de corte relajado con cuello limpio y textura suave. Funciona tanto para uso diario como para ocasiones especiales.",
    composition: "55% lino, 45% algodon organico.",
    fit: "Regular fit con hombro relajado.",
    care: "Lavado suave maximo 30C. No usar secadora.",
    galleryImages: [
      "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=1200",
    ],
    colors: ["Sand", "White", "Navy"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "pantalon-bruma",
    name: "Pantalon Bruma",
    price: 99,
    category: "Pantalones",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1200",
    description:
      "Pantalon de lino de pierna amplia con cintura comoda y patron atemporal. Pensado para movimiento, frescura y versatilidad.",
    composition: "100% lino lavado en prenda.",
    fit: "Pierna recta amplia y tiro medio-alto.",
    care: "Lavar del reves con colores similares. Plancha media.",
    galleryImages: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&q=80&w=1200",
    ],
    colors: ["Cream", "Sage", "Black"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "top-marea",
    name: "Top Marea",
    price: 69,
    category: "Tops",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=1200",
    description:
      "Top de lino sin mangas con estructura limpia y tacto liviano. Una pieza esencial para combinar con pantalones o faldas de tiro alto.",
    composition: "70% lino, 30% viscosa eco.",
    fit: "Slim fit comodo con sisas amplias.",
    care: "Lavar a mano o programa delicado. No retorcer.",
    galleryImages: [
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1200",
    ],
    colors: ["White", "Sage", "Sand"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "vestido-oleaje",
    name: "Vestido Oleaje",
    price: 149,
    category: "Vestidos",
    image:
      "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&q=80&w=1200",
    description:
      "Vestido midi con escote limpio y tejido de lino premium. Ideal para eventos de dia y noches de verano.",
    composition: "100% lino premium certificado.",
    fit: "Corte midi ajustado en torso y falda fluida.",
    care: "Lavado en frio y secado horizontal.",
    galleryImages: [
      "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=1200",
    ],
    colors: ["Navy", "Cream", "Sand"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "camisa-brisa",
    name: "Camisa Brisa",
    price: 92,
    category: "Camisas",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200",
    description:
      "Camisa de manga larga con patron relajado y botonadura frontal. Acabado suave para uso diario.",
    composition: "60% lino, 40% algodon organico.",
    fit: "Overshirt ligera con caida natural.",
    care: "Lavar en frio. Evitar blanqueadores.",
    galleryImages: [
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=1200",
    ],
    colors: ["White", "Sage", "Black"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "pantalon-salina",
    name: "Pantalon Salina",
    price: 109,
    category: "Pantalones",
    image:
      "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&q=80&w=1200",
    description:
      "Pantalon de cintura alta con estructura recta y caida elegante. Comodidad y presencia en una sola pieza.",
    composition: "100% lino italiano.",
    fit: "Recto relajado con tiro alto.",
    care: "Lavado delicado. Planchar por el interior.",
    galleryImages: [
      "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&q=80&w=1200",
    ],
    colors: ["Sand", "Navy", "Black"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "top-claro",
    name: "Top Claro",
    price: 59,
    category: "Tops",
    image:
      "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&q=80&w=1200",
    description:
      "Top de tirantes finos con textura natural y ajuste comodo. Perfecto para combinar con capas ligeras.",
    composition: "65% lino, 35% tencel.",
    fit: "Ajuste suave y escote recto.",
    care: "Lavado suave y secado a la sombra.",
    galleryImages: [
      "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1200",
    ],
    colors: ["Cream", "White", "Sage"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "falda-duna",
    name: "Falda Duna",
    price: 84,
    category: "Faldas",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1200",
    description:
      "Falda de corte evasé con movimiento ligero y cintura limpia. Diseno versatil para looks casuales o formales.",
    composition: "100% lino ligero.",
    fit: "Cintura media y vuelo suave.",
    care: "Lavado corto en agua fria. No secadora.",
    galleryImages: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&q=80&w=1200",
    ],
    colors: ["Sand", "Cream", "Black"],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "falda-tierra",
    name: "Falda Tierra",
    price: 89,
    category: "Faldas",
    image:
      "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&q=80&w=1200",
    description:
      "Falda envolvente con cintura ajustable y tacto fresco. Una pieza esencial para armarios capsula.",
    composition: "Lino lavado de origen europeo.",
    fit: "Wrap skirt ajustable.",
    care: "Lavar a mano o lavado delicado en bolsa.",
    galleryImages: [
      "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&q=80&w=1200",
    ],
    colors: ["Sage", "Navy", "Cream"],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "chaqueta-aurora",
    name: "Chaqueta Aurora",
    price: 169,
    category: "Chaquetas",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=1200",
    description:
      "Chaqueta ligera estructurada para entretiempo. Combina lineas limpias con una textura natural premium.",
    composition: "Exterior 100% lino, forro de algodon.",
    fit: "Regular fit estructurado.",
    care: "Limpieza en seco recomendada.",
    galleryImages: [
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200",
    ],
    colors: ["Navy", "Sand", "Black"],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "chaqueta-litoral",
    name: "Chaqueta Litoral",
    price: 179,
    category: "Chaquetas",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=1200",
    description:
      "Chaqueta corta de lino con botonadura frontal y patron moderno. Excelente para elevar un look minimalista.",
    composition: "75% lino, 25% algodon.",
    fit: "Boxy cropped fit.",
    care: "Lavado en frio. Secado plano.",
    galleryImages: [
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200",
    ],
    colors: ["Cream", "Sage", "Navy"],
    sizes: ["S", "M", "L"],
  },
];
