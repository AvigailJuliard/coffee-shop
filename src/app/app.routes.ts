import { Routes } from '@angular/router';
import { About } from './components/about/about';
import { Products } from './components/products/products';
import { Cart } from './components/cart/cart';
import { Checkout } from './components/checkout/checkout';
import { History } from './components/history/history';

export const routes: Routes = [
  {
    path: 'about',
    component: About
  },
  {
    path: 'products',
    component: Products
  },
  {
    path: 'products/:category',
    component: Products
  },
  {
    path: 'cart',
    component: Cart
  },
  {
    path: 'checkout',
    component: Checkout
  },
  {
    path: 'user-actions',
    component: History
  },
  {
    path: '',
    redirectTo: 'about',
    pathMatch: 'full'
  }
];
