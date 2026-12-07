
export type ProductCategory =
  | "computadoras"
  | "componentes"
  | "perifericos"
  | "accesorios";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: ProductCategory;
  rating: number;
  stock: number;
  featured: boolean;
  badge?: string;
}
