import { Data } from './../../../cart/models/cart.interface';
import { Component, computed, inject, signal, WritableSignal } from '@angular/core';
import { ProductService } from '../../services/product';
import { ProductCard } from '../product-card/product-card';
import { CartService } from '../../../cart/services/cart-service';
import { ToastrService } from 'ngx-toastr';
import { SearchPipe } from '../../../../shared/pipes/search-pipe';
import { Product } from '../../models/product';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard, SearchPipe, FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  // counter: WritableSignal<number> = signal(2);
  searchTerm: string = '';
  allProducts: WritableSignal<Product[]> = signal([]);
  cancelSubscription: Subscription = new Subscription();
  // price = signal<number>(20);
  // qty = signal(2);
  // totalPrice = computed(() => this.qty() * this.price());
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly toastr = inject(ToastrService);

  // changeCounter() {
  //   this.qty.update((qty) => qty + 1);
  //   this.counter.update((value) => value + 1);
  // }
  showToastr(msg: string) {
    this.toastr.success(msg, 'Success', {
      progressBar: true,
      timeOut: 3000,
    });
  }
  addToCart(productId: string) {
    this.cartService.addProductToCart(productId).subscribe({
      next: (response) => {
        console.log('Product added to cart:', response);
        this.showToastr('Product added to cart successfully!');
        // this.cartService.cartCounter.next(response.numOfCartItems);
        this.cartService.cartCounter.set(response.numOfCartItems);
      },
      error: (error) => {
        console.error('Error adding product to cart:', error);
      },
    });
  }
  getAllProducts = () => {
    this.cancelSubscription = this.productService.getProducts().subscribe({
      next: (res) => {
        this.allProducts = res.data;
        console.log(res.data);
      },
    });
  };
  ngOnInit() {
    this.getAllProducts();
  }
  ngOnDestroy() {
    this.cancelSubscription.unsubscribe();
  }
}
