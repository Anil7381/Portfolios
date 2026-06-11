export type Category = 'Lighting' | 'Ceramics' | 'Textiles' | 'Decor' | 'Kitchen' | 'Furniture';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  /** original price, when on sale */
  compareAt?: number;
  /** short one-liner shown on cards */
  tagline: string;
  /** full description for the detail page */
  description: string;
  images: string[];
  colors: string[];
  rating: number;
  reviews: number;
  badge?: 'New' | 'Bestseller' | 'Limited';
  inStock: boolean;
  materials: string[];
}

export interface CartLine {
  product: Product;
  qty: number;
  color: string;
}
