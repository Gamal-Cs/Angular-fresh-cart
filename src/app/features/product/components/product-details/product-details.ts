import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';
import { CartService } from '../../../cart/services/cart-service';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  productId!: string | null;
  ProductDetails: Product = {} as Product;

  private readonly acrivatedRoute = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  getProductId() {
    // console.log(this.acrivatedRoute.snapshot.params['id']);
    return this.acrivatedRoute.paramMap.subscribe({
      next: (res) => {
        this.productId = res.get('id');
      }, 
    });
  }

  getProductDetails(id: string | null) {
    this.productService.getProductDetails(id!).subscribe({
      next: (res) => {
        this.ProductDetails = res.data;
        console.log(this.ProductDetails);
      },
    });
  }

  ngOnInit(): void {
    this.getProductId();
    this.getProductDetails(this.productId);
  }
}
