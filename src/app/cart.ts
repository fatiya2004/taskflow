import { Injectable, computed, signal } from '@angular/core';
import { Product } from './product.model';

// Cart service: starts with an empty array, shared by all the components
@Injectable({ providedIn: 'root' })
export class CartService {
  private state = signal<Product[]>([]);
  readonly items = this.state.asReadonly();
  readonly total = computed(() => this.items().reduce((sum, p) => sum + p.price, 0));

  add(product: Product) {
    this.state.update((list) => [...list, product]);
  }

  remove(index: number) {
    this.state.update((list) => list.filter((_, i) => i !== index));
  }
}
