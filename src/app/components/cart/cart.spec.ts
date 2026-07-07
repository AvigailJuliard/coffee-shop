import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartItem, Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {
  @Input() compact = false;
  cartItems: CartItem[] = [];

  constructor(private cartService: CartService) { }

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe((items: CartItem[]) => {
      this.cartItems = items;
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

  get totalPrice(): number {
    return this.cartService.getTotalPrice();
  }
}