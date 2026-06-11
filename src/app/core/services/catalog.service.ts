import { Injectable } from '@angular/core';
import { PRODUCTS } from '../data/products';
import { Category, Product } from '../models/product';

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private readonly products = PRODUCTS;

  readonly categories: Category[] = ['Lighting', 'Ceramics', 'Textiles', 'Decor', 'Kitchen', 'Furniture'];

  all(): Product[] {
    return this.products;
  }

  featured(): Product[] {
    return this.products.filter((p) => p.badge === 'Bestseller').slice(0, 4);
  }

  newArrivals(): Product[] {
    return this.products.filter((p) => p.badge === 'New').slice(0, 4);
  }

  bySlug(slug: string): Product | undefined {
    return this.products.find((p) => p.slug === slug);
  }

  related(product: Product): Product[] {
    return this.products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .concat(this.products.filter((p) => p.category !== product.category))
      .slice(0, 4);
  }

  /** filtered + sorted view used by the shop page */
  query(opts: { categories: Category[]; maxPrice: number; sort: SortKey; search: string }): Product[] {
    const term = opts.search.trim().toLowerCase();
    let out = this.products.filter((p) => {
      const catOk = opts.categories.length === 0 || opts.categories.includes(p.category);
      const priceOk = p.price <= opts.maxPrice;
      const searchOk =
        !term ||
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.tagline.toLowerCase().includes(term);
      return catOk && priceOk && searchOk;
    });

    switch (opts.sort) {
      case 'price-asc':
        out = [...out].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        out = [...out].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        out = [...out].sort((a, b) => b.rating - a.rating);
        break;
    }
    return out;
  }
}
