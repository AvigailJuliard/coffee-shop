import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, Product } from './model/product.model';
import { TrackingService } from './tracking';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items: CartItem[] = [];
  private itemsSubject = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.itemsSubject.asObservable();

  constructor(private tracking: TrackingService) {}

  addToCart(product: Product): void {
    const existing = this.items.find(i => i.product.id === product.id);
    if (existing) {
      existing.quantity++;
    } else {
      this.items.push({ product, quantity: 1 });
    }
    this.tracking.logAction('Added to cart', product);
    this.emit();
  }

  decreaseQuantity(product: Product): void {
    const existing = this.items.find(i => i.product.id === product.id);
    if (existing) {
      existing.quantity--;
      this.tracking.logAction('Quantity decreased', product);
      if (existing.quantity <= 0) {
        this.removeFromCart(product);
        return;
      }
    }
    this.emit();
  }

  removeFromCart(product: Product): void {
    this.items = this.items.filter(i => i.product.id !== product.id);
    this.tracking.logAction('Removed from cart', product);
    this.emit();
  }

  getTotalPrice(): number {
    return this.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  }

  getTotalItemsCount(): number {
    return this.items.reduce((sum, i) => sum + i.quantity, 0);
  }

  clearCart(): void {
    this.items = [];
    this.emit();
  }

  private emit(): void {
    this.itemsSubject.next([...this.items]);
  }
}