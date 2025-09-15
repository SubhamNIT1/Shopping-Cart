import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductApiService implements InMemoryDbService {
  createDb() {
    const products: Product[] = [
      { id: 1, name: 'Laptop', price: 120000, stock: 5 },
      { id: 2, name: 'Headphones', price: 5000, stock: 10 },
      { id: 3, name: 'Smartphone', price: 60000, stock: 3 },
      { id: 4, name: 'USB-C Cable', price: 499, stock: 25 }
    ];
    return { products };
  }
}
