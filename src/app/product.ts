import { Injectable, signal } from '@angular/core';
import { Product } from './product.model';

// Service with the list of products: components get it with inject()
@Injectable({ providedIn: 'root' })
export class ProductService {
  private state = signal<Product[]>([
    { id: 1, name: 'Laptop', price: 5000 },
    { id: 2, name: 'Mouse', price: 150 },
    { id: 3, name: 'Keyboard', price: 300 },
  ]);
  readonly products = this.state.asReadonly();
}
