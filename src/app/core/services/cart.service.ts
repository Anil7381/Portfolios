import { computed, effect, Injectable, signal } from '@angular/core';
import { PRODUCTS } from '../data/products';
import { CartLine, Product } from '../models/product';

const STORAGE_KEY = 'lumien-cart-v1';

interface StoredLine { id: string; qty: number; color: string; }

@Injectable({ providedIn: 'root' })
export class CartService {
  /** cart lines */
  private readonly _lines = signal<CartLine[]>(this.restore());
  readonly lines = this._lines.asReadonly();

  /** drawer open state */
  private readonly _open = signal(false);
  readonly isOpen = this._open.asReadonly();

  readonly count = computed(() => this._lines().reduce((n, l) => n + l.qty, 0));
  readonly subtotal = computed(() => this._lines().reduce((s, l) => s + l.product.price * l.qty, 0));
  readonly shipping = computed(() => (this.subtotal() > 150 || this.subtotal() === 0 ? 0 : 9));
  readonly total = computed(() => this.subtotal() + this.shipping());

  constructor() {
    // persist on any change
    effect(() => this.persist(this._lines()));
  }

  add(product: Product, color = product.colors[0], qty = 1): void {
    this._lines.update((lines) => {
      const i = lines.findIndex((l) => l.product.id === product.id && l.color === color);
      if (i > -1) {
        const next = [...lines];
        next[i] = { ...next[i], qty: next[i].qty + qty };
        return next;
      }
      return [...lines, { product, color, qty }];
    });
    this.open();
  }

  setQty(id: string, color: string, qty: number): void {
    if (qty <= 0) return this.remove(id, color);
    this._lines.update((lines) =>
      lines.map((l) => (l.product.id === id && l.color === color ? { ...l, qty } : l)),
    );
  }

  remove(id: string, color: string): void {
    this._lines.update((lines) => lines.filter((l) => !(l.product.id === id && l.color === color)));
  }

  clear(): void {
    this._lines.set([]);
  }

  open(): void { this._open.set(true); }
  close(): void { this._open.set(false); }
  toggle(): void { this._open.update((v) => !v); }

  // --- persistence -------------------------------------------------
  private persist(lines: CartLine[]): void {
    if (typeof localStorage === 'undefined') return;
    const data: StoredLine[] = lines.map((l) => ({ id: l.product.id, qty: l.qty, color: l.color }));
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* ignore quota */ }
  }

  private restore(): CartLine[] {
    if (typeof localStorage === 'undefined') return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const stored = JSON.parse(raw) as StoredLine[];
      return stored
        .map((s) => {
          const product = PRODUCTS.find((p) => p.id === s.id);
          return product ? { product, qty: s.qty, color: s.color } : null;
        })
        .filter((l): l is CartLine => l !== null);
    } catch {
      return [];
    }
  }
}
