import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  error: string | null = null;
  successMsg: string | null = null;

  constructor(private productService: ProductService, private cartService: CartService) {}

  ngOnInit(): void { this.load(); }

  load() {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: p => { this.products = p; this.loading = false; },
      error: err => { this.error = 'Failed to load products'; this.loading = false; }
    });
  }

  add(product: Product) {
    this.error = null;
    const err = this.cartService.addToCart(product, 1);
    if (err) this.error = err;
    else { this.successMsg = `${product.name} added to cart.`; setTimeout(()=> this.successMsg=null,1500); }
  }
}
