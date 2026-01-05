import { HttpClient } from '@angular/common/http';
import { Injectable, signal, WritableSignal } from '@angular/core';
import { enviroments } from '../../../../enviroments/enviroments';
import { Auth } from '../../../core/auth/services/auth';
import { Observable, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  // cartCounter = new BehaviorSubject<number>(0);
  cartCounter: WritableSignal<number> = signal<number>(0);
  constructor(private http: HttpClient, private auth: Auth) {}

  addProductToCart(productId: string): Observable<any> {
    return this.http.post(enviroments.baseUrl + 'cart', { productId });
  }

  updateCart(productId: string, count: number): Observable<any> {
    return this.http.put(enviroments.baseUrl + 'cart/' + productId, { count });
  }

  getLoggedUserCart(): Observable<any> {
    return this.http.get(enviroments.baseUrl + 'cart');
  }

  removeCartItem(productId: string): Observable<any> {
    return this.http.delete(enviroments.baseUrl + 'cart/' + productId);
  }

  clearCart() {
    return this.http.delete(enviroments.baseUrl + 'cart');
  }
}
