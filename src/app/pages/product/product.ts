import { CurrencyPipe } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { CatalogService } from '../../core/services/catalog.service';
import { CartService } from '../../core/services/cart.service';
import { ProductCard } from '../../shared/product-card/product-card';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-product',
  imports: [CurrencyPipe, RouterLink, ProductCard, RevealDirective],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class ProductDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly catalog = inject(CatalogService);
  readonly cart = inject(CartService);

  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')),
    { initialValue: '' },
  );

  readonly product = computed(() => this.catalog.bySlug(this.slug()));
  readonly related = computed(() => {
    const p = this.product();
    return p ? this.catalog.related(p) : [];
  });

  // selection state
  readonly activeImage = signal(0);
  readonly selectedColor = signal<string | null>(null);
  readonly qty = signal(1);
  readonly added = signal(false);
  readonly openAccordion = signal<string | null>('details');

  constructor() {
    // reset selection when navigating to a different product
    effect(() => {
      this.slug();
      this.activeImage.set(0);
      this.selectedColor.set(null);
      this.qty.set(1);
    });
  }

  color(): string {
    return this.selectedColor() ?? this.product()?.colors[0] ?? '';
  }

  setImage(i: number): void { this.activeImage.set(i); }
  pickColor(c: string): void { this.selectedColor.set(c); }
  incQty(): void { this.qty.update((q) => Math.min(9, q + 1)); }
  decQty(): void { this.qty.update((q) => Math.max(1, q - 1)); }

  toggleAccordion(key: string): void {
    this.openAccordion.update((cur) => (cur === key ? null : key));
  }

  addToCart(): void {
    const p = this.product();
    if (!p || !p.inStock) return;
    this.cart.add(p, this.color(), this.qty());
    this.added.set(true);
    setTimeout(() => this.added.set(false), 1800);
  }

  goShop(): void { this.router.navigate(['/shop']); }
}
