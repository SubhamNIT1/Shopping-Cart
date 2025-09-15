import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  message: string | null = null;
  constructor(private cart: CartService) {}

  checkout() {
    const res = this.cart.checkout();
    this.message = res.message;
    setTimeout(()=> this.message=null,3000);
  }
}
