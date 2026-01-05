import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { enviroments } from '../../../../enviroments/enviroments';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}

  getProducts(): Observable<any> {
    return this.http.get(enviroments.baseUrl + 'products');
  }

  getProductDetails(id: string): Observable<any> {
    return this.http.get(enviroments.baseUrl + `products/${id}`);
  }
}
