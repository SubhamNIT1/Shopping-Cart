import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item.model';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  items$: Observable<CartItem[]>;

  constructor(private cart: CartService) {
    this.items$ = this.cart.items$;
  }

  remove(id:number) { this.cart.removeFromCart(id); }
  saveForLater(id:number) { this.cart.saveForLater(id); }
  moveToCart(id:number) { this.cart.moveToCart(id); }
  updateQty(id:number, qtyStr:string) {
    const q = parseInt(qtyStr,10) || 0;
    this.cart.updateQuantity(id,q);
  }

  subtotal(items: CartItem[]) {
    return items.filter(i=>!i.savedForLater).reduce((s, i) => s + i.quantity * i.product.price, 0);
  }
}
