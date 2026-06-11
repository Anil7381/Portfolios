import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { CatalogService, SortKey } from '../../core/services/catalog.service';
import { Category } from '../../core/models/product';
import { ProductCard } from '../../shared/product-card/product-card';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-shop',
  imports: [ProductCard, RevealDirective],
  templateUrl: './shop.html',
  styleUrl: './shop.scss',
})
export class Shop {
  private readonly catalog = inject(CatalogService);
  private readonly route = inject(ActivatedRoute);

  readonly categories = this.catalog.categories;

  // initial category from ?category= query param
  private readonly queryCategory = toSignal(
    this.route.queryParamMap.pipe(map((p) => p.get('category') as Category | null)),
    { initialValue: null },
  );

  readonly selectedCats = signal<Category[]>([]);
  readonly maxPrice = signal(320);
  readonly sort = signal<SortKey>('featured');
  readonly search = signal('');
  readonly filtersOpen = signal(false);
  /** once the user touches a filter, the URL category no longer overrides */
  private readonly touched = signal(false);

  readonly sortOptions: { key: SortKey; label: string }[] = [
    { key: 'featured', label: 'Featured' },
    { key: 'price-asc', label: 'Price: Low to High' },
    { key: 'price-desc', label: 'Price: High to Low' },
    { key: 'rating', label: 'Top rated' },
  ];

  /** the categories actually in effect: URL param until the user touches a filter */
  readonly activeCats = computed<Category[]>(() => {
    if (this.touched()) return this.selectedCats();
    const fromQuery = this.queryCategory();
    return fromQuery ? [fromQuery] : [];
  });

  readonly results = computed(() =>
    this.catalog.query({
      categories: this.activeCats(),
      maxPrice: this.maxPrice(),
      sort: this.sort(),
      search: this.search(),
    }),
  );

  toggleCat(cat: Category): void {
    const base = this.activeCats();
    const next = base.includes(cat) ? base.filter((c) => c !== cat) : [...base, cat];
    this.touched.set(true);
    this.selectedCats.set(next);
  }

  isActive(cat: Category): boolean {
    return this.activeCats().includes(cat);
  }

  setSort(key: SortKey): void { this.sort.set(key); }
  onSearch(value: string): void { this.search.set(value); }
  onPrice(value: string): void { this.maxPrice.set(+value); }

  clearAll(): void {
    this.touched.set(true);
    this.selectedCats.set([]);
    this.maxPrice.set(320);
    this.search.set('');
    this.sort.set('featured');
  }

  toggleFilters(): void { this.filtersOpen.update((v) => !v); }
}
