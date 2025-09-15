import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private _items$ = new BehaviorSubject<CartItem[]>([]);
  items$ = this._items$.asObservable();

  private get snapshot(): CartItem[] { return this._items$.getValue(); }

  addToCart(product: Product, qty = 1): string | null {
    const items = [...this.snapshot];
    const found = items.find(i => i.product.id === product.id && !i.savedForLater);
    const stock = product.stock;
    const currentQty = found ? found.quantity : 0;
    if (currentQty + qty > stock) {
      return `Cannot add more than stock (${stock}).`;
    }
    if (found) found.quantity += qty;
    else items.push({ product, quantity: qty });
    this._items$.next(items);
    return null;
  }

  removeFromCart(productId: number) {
    const items = this.snapshot.filter(i => i.product.id !== productId);
    this._items$.next(items);
  }

  updateQuantity(productId: number, quantity: number): string | null {
    if (quantity <= 0) { this.removeFromCart(productId); return null; }
    const items = [...this.snapshot];
    const item = items.find(i => i.product.id === productId);
    if (!item) return 'Item not found';
    if (quantity > item.product.stock) return `Cannot set quantity above stock (${item.product.stock}).`;
    item.quantity = quantity;
    this._items$.next(items);
    return null;
  }

  saveForLater(productId: number) {
    const items = [...this.snapshot];
    const item = items.find(i => i.product.id === productId);
    if (item) { item.savedForLater = true; this._items$.next(items); }
  }

  moveToCart(productId: number): string | null {
    const items = [...this.snapshot];
    const item = items.find(i => i.product.id === productId);
    if (!item) return 'Item not found';
    if (!item.savedForLater) return null;
    if (item.quantity > item.product.stock) item.quantity = item.product.stock;
    item.savedForLater = false;
    this._items$.next(items);
    return null;
  }

  checkout(): { success: boolean; message: string } {
    const items = this.snapshot.filter(i => !i.savedForLater);
    if (items.length === 0) return { success: false, message: 'Cart is empty' };
    const saved = this.snapshot.filter(i => i.savedForLater);
    this._items$.next(saved);
    return { success: true, message: 'Checkout successful.' };
  }

  clearCart() { this._items$.next([]); }
}
