import { CurrencyPipe } from '@angular/common';
import { Component, HostListener, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart-drawer',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart-drawer.html',
  styleUrl: './cart-drawer.scss',
})
export class CartDrawer {
  readonly cart = inject(CartService);

  readonly freeThreshold = 150;

  remaining(): number {
    return Math.max(0, this.freeThreshold - this.cart.subtotal());
  }

  progress(): number {
    return Math.min(100, (this.cart.subtotal() / this.freeThreshold) * 100);
  }

  @HostListener('document:keydown.escape')
  onEsc(): void {
    if (this.cart.isOpen()) this.cart.close();
  }
}
