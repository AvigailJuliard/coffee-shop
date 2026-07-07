import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartItem, Product } from '../../model/product.model';
import { CartService } from '../../cart';
import { UsdToIlsPipe } from '../../usd-to-ils.pipe';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, UsdToIlsPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {
  @Input() compact = false;
  cartItems: CartItem[] = [];
  totalPrice = 0;
  totalQuantity = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.totalPrice = this.cartService.getTotalPrice();
      this.totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    });
  }

  increase(product: Product): void {
    this.cartService.addToCart(product);
  }

  decrease(product: Product): void {
    this.cartService.decreaseQuantity(product);
  }

  remove(product: Product): void {
    this.cartService.removeFromCart(product);
  }
}
