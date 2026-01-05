import { CartService } from './../../../cart/services/cart-service';
import { Component, EventEmitter, inject, Input, input, Output } from '@angular/core';
import { Product } from '../../models/product';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import {
  CurrencyPipe,
  DatePipe,
  JsonPipe,
  LowerCasePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import { StockStatusPipe } from '../../../../shared/pipes/stock-status-pipe';

@Component({
  selector: 'app-product-card',
  imports: [
    RouterLink,
    StockStatusPipe,
    DatePipe,
    TitleCasePipe,
    LowerCasePipe,
    UpperCasePipe,
    CurrencyPipe,
    JsonPipe,
  ],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() product!: Product;
  @Output() addToCart = new EventEmitter<string>();

  onAddToCart() {
    this.addToCart.emit(this.product._id);
  }
}
