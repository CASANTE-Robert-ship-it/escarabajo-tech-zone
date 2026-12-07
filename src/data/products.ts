
import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "Gaming PC RGB",
    description: "Computadora gamer de alto rendimiento.",
    price: 8500,
    image:
      "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=700",
    category: "computadoras",
    rating: 4.9,
    stock: 8,
    featured: true,
    badge: "DESTACADO",
  },
  {
    id: 2,
    name: "Tarjeta Gráfica RTX",
    description: "Potencia gráfica para gaming y creación.",
    price: 4200,
    oldPrice: 4600,
    image:
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=700",
    category: "componentes",
    rating: 4.8,
    stock: 5,
    featured: true,
    badge: "OFERTA",
  },
  {
    id: 3,
    name: "Teclado Mecánico RGB",
    description: "Teclado gamer con iluminación RGB.",
    price: 450,
    image:
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=700",
    category: "perifericos",
    rating: 4.7,
    stock: 15,
    featured: true,
  },
  {
    id: 4,
    name: "Mouse Gaming Pro",
    description: "Precisión y velocidad para competir.",
    price: 280,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=700",
    category: "perifericos",
    rating: 4.6,
    stock: 20,
    featured: false,
  },
  {
    id: 5,
    name: "Auriculares Gamer",
    description: "Sonido envolvente y comodidad.",
    price: 390,
    oldPrice: 450,
    image:
      "https://images.unsplash.com/photo-1599669454699-248893623440?w=700",
    category: "accesorios",
    rating: 4.8,
    stock: 12,
    featured: true,
    badge: "OFERTA",
  },
  {
    id: 6,
    name: "Monitor Gaming",
    description: "Pantalla para una experiencia inmersiva.",
    price: 1850,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=700",
    category: "computadoras",
    rating: 4.9,
    stock: 7,
    featured: true,
  },
  {
    id: 7,
    name: "Memoria RAM RGB",
    description: "Memoria de alto rendimiento para tu PC.",
    price: 650,
    image:
      "https://images.unsplash.com/photo-1562976540-1502c2145186?w=700",
    category: "componentes",
    rating: 4.5,
    stock: 18,
    featured: false,
  },
  {
    id: 8,
    name: "Mousepad Gaming",
    description: "Superficie optimizada para precisión.",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=700",
    category: "accesorios",
    rating: 4.4,
    stock: 25,
    featured: false,
  },
];
