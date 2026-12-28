import { Component, inject } from '@angular/core';
import { ProductService } from '../product';
import { CartService } from '../cart';
import { Product } from '../product.model';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-catalog',
  imports: [ProductCard],
  templateUrl: './catalog.html',
})
export class Catalog {
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  products = this.productService.products;

  // the parent receives the event of the child and updates the service
  onAdded(product: Product) {
    this.cartService.add(product);
  }
}
