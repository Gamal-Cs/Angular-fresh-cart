import { CartService } from './../../services/cart-service';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { Product } from '../../models/cart.interface';

@Component({
  selector: 'app-cart-item',
  imports: [],
  templateUrl: './cart-item.html',
  styleUrl: './cart-item.css',
})
export class CartItem {
  @Input() product: Product = {} as Product;
  private readonly cartService = inject(CartService);
  @Output() deleteProduct = new EventEmitter<string>();
  @Output() updateQuantity = new EventEmitter<{ productId: string; newCount: number }>();

  onRemove() {
    this.deleteProduct.emit(this.product.product._id);
  }
  onQyt(newCount: number) {
    this.updateQuantity.emit({ productId: this.product.product._id, newCount });
  }
}
