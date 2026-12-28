import { Component, input, output } from '@angular/core';
import { Product } from '../product.model';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
})
export class ProductCard {
  // data goes down with input(), the event goes up with output()
  product = input.required<Product>();
  added = output<Product>();

  onAdd() {
    this.added.emit(this.product());
  }
}
