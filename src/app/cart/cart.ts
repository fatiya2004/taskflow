import { Component, inject } from '@angular/core';
import { CartService } from '../cart';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.html',
})
export class Cart {
  // the cart reads the same service as the catalog
  private cartService = inject(CartService);
  items = this.cartService.items;
  total = this.cartService.total;

  remove(index: number) {
    this.cartService.remove(index);
  }
}
