import { Routes } from '@angular/router';
import { Login } from './core/auth/components/login/login';
import { Home } from './features/home/components/home/home';
import { Category } from './features/category/components/category/category';
import { NotFound } from './core/auth/components/not-found/not-found';
import { Register } from './core/auth/components/register/register';
import { AuthLayout } from './core/layouts/auth-layout/auth-layout';
import { MainLayout } from './core/layouts/main-layout/main-layout';
import { ProductList } from './features/product/components/product-list/product-list';
import { BrandList } from './features/brand/components/brand-list/brand-list';
import { ProductDetails } from './features/product/components/product-details/product-details';
import { authGuard } from './core/guards/auth-guard';
import { allowedToLogin } from './core/guards/allowed-to-login';
import { CartList } from './features/cart/components/cart-list/cart-list';
import { Checkout } from './features/order/components/checkout/checkout';
import { Orders } from './features/order/components/orders/orders';

export const routes: Routes = [
  {
    path: '',
    component: AuthLayout,
    canActivate: [allowedToLogin],
    children: [
      { path: 'login', component: Login },
      { path: 'register', component: Register },
    ],
  },
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home, title: 'home' },
      { path: 'category', component: Category },
      { path: 'cart', component: CartList },
      { path: 'product', component: ProductList },
      { path: 'product-details/:id', component: ProductDetails },
      { path: 'brand', component: BrandList },
      { path: 'checkout/:id', component: Checkout },
      { path: 'allorders', component: Orders },
      { path: '**', component: NotFound },
    ],
  },
];
