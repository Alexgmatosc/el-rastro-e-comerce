import { Product } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Vestido de Lino 'Aria'",
    price: 125.00,
    category: "Vestidos",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800",
    description: "Un vestido de lino ligero y transpirable, perfecto para los días calurosos de verano. Confeccionado con lino 100% orgánico.",
    colors: ["Sage", "Sand", "Cream"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "2",
    name: "Camisa de Lino 'Elias'",
    price: 85.00,
    category: "Camisas",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&q=80&w=800",
    description: "Camisa de lino de corte clásico con cuello mao. Una prenda versátil para cualquier ocasión.",
    colors: ["Sand", "White", "Navy"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "3",
    name: "Pantalón de Lino 'Luna'",
    price: 95.00,
    category: "Pantalones",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800", // Placeholder
    description: "Pantalones de lino de pierna ancha con cintura elástica para máxima comodidad.",
    colors: ["Cream", "Sage", "Black"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "4",
    name: "Top de Lino 'Sola'",
    price: 65.00,
    category: "Tops",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    description: "Top sin mangas de lino con detalle de botones en la espalda.",
    colors: ["White", "Sage", "Sand"],
    sizes: ["XS", "S", "M", "L"]
  }
];
