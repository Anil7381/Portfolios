import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/services/catalog.service';
import { ProductCard } from '../../shared/product-card/product-card';
import { RevealDirective } from '../../shared/reveal.directive';

interface CategoryTile { name: string; image: string; }
interface Testimonial { quote: string; name: string; place: string; }

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard, RevealDirective],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly catalog = inject(CatalogService);

  readonly bestsellers = this.catalog.featured();
  readonly newArrivals = this.catalog.newArrivals();

  readonly categories: CategoryTile[] = [
    { name: 'Lighting', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80' },
    { name: 'Ceramics', image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=700&q=80' },
    { name: 'Textiles', image: 'https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?auto=format&fit=crop&w=700&q=80' },
    { name: 'Furniture', image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=700&q=80' },
  ];

  readonly testimonials: Testimonial[] = [
    { quote: 'Every piece feels like it was made for our home. The quality is genuinely beautiful in person.', name: 'Amara L.', place: 'Copenhagen' },
    { quote: 'I came for one lamp and now half my living room is Lumièn. Worth every penny.', name: 'Daniel R.', place: 'Brooklyn' },
    { quote: 'Thoughtful packaging, fast shipping, and objects that age gracefully. My go-to for gifts.', name: 'Sofia M.', place: 'Lisbon' },
  ];
}
