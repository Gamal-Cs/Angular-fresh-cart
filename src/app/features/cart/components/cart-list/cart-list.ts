import { Cart } from '../../models/cart.interface';
import { CartService } from './../../services/cart-service';
import { Component, inject, PLATFORM_ID } from '@angular/core';
import { CartItem } from '../cart-item/cart-item';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart-list',
  imports: [CartItem, RouterLink],
  templateUrl: './cart-list.html',
  styleUrl: './cart-list.css',
})
export class CartList {
  cartDetails: Cart = {} as Cart;
  private readonly cartService = inject(CartService);
  isLoaded = false;

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartService.getLoggedUserCart().subscribe({
      next: (response) => {
        console.log(response);
        this.cartService.cartCounter.set(response.numOfCartItems);
        this.cartDetails = response;
        this.isLoaded = true;
      },
      error: (error) => {
        console.error('Error loading user cart:', error);
      },
    });
  }
  handleDelete(productId: string) {
    this.cartService.removeCartItem(productId).subscribe({
      next: (response) => {
        console.log('Product removed from cart:', response);
        this.cartDetails = response;
        this.cartService.cartCounter.set(response.numOfCartItems);
      },
      error: (error) => {
        console.error('Error removing product from cart:', error);
      },
    });
  }
  handleUpdateQyt(productId: string, newCount: number) {
    this.cartService.updateCart(productId, newCount).subscribe({
      next: (response) => {
        console.log('Product quantity updated:', response);
        this.cartDetails = response;
      },
      error: (error) => {
        console.error('Error updating product quantity:', error);
      },
    });
  }
  clearCart() {
    this.cartService.clearCart().subscribe({
      next: (response) => {
        console.log('Cart cleared:', response);
        this.loadCart();
      },
      error: (error) => {
        console.error('Error clearing cart:', error);
      },
    });
  }
}
