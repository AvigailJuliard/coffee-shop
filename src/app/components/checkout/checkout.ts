import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../cart';
import { TrackingService } from '../../tracking';
import { UsdToIlsPipe } from '../../usd-to-ils.pipe';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, UsdToIlsPipe],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout implements OnInit {
  checkoutForm: FormGroup;
  totalPrice = 0;
  totalItems = 0;
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private trackingService: TrackingService
  ) {
    this.checkoutForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      date: [new Date().toISOString().slice(0, 16), Validators.required],
      notes: ['']
    });
  }

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe(items => {
      this.totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
      this.totalPrice = this.cartService.getTotalPrice();
    });
  }

  submit(): void {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    const { name, email, date, notes } = this.checkoutForm.value;
    this.cartService.clearCart();
    this.trackingService.logAction('Checkout completed', undefined, `${name} (${email}) at ${date}${notes ? ' | ' + notes : ''}`);
    this.successMessage = `Thank you, ${name}! Your order was placed successfully.`;
    this.checkoutForm.reset({ name: '', email: '', date: new Date().toISOString().slice(0, 16), notes: '' });
  }
}
