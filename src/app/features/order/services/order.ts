import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { enviroments } from '../../../../enviroments/enviroments';
import { Observable } from 'rxjs';
import { Auth } from '../../../core/auth/services/auth';

@Injectable({
  providedIn: 'root',
})
export class Order {
  constructor(private http: HttpClient, private auth: Auth) {}

  createCheckout(
    cartId: string,
    shippingAddress: { details: string; city: string; phone: string }
  ): Observable<any> {
    const returnUrl = '?url=http://localhost:4200';
    return this.http.post(
      enviroments.baseUrl + 'orders/checkout-session/' + cartId + returnUrl,
      shippingAddress
    );
  }
}

/* {
    "headers": {
        "headers": {},
        "normalizedNames": {},
        "lazyUpdate": null
    },
    "status": 400,
    "statusText": "Bad Request",
    "url": "https://ecommerce.routemisr.com/api/v1/orders/checkout-session/693c230a2037f0d2903dc8db?url=http:localhost:4200",
    "ok": false,
    "redirected": false,
    "name": "HttpErrorResponse",
    "message": "Http failure response for https://ecommerce.routemisr.com/api/v1/orders/checkout-session/693c230a2037f0d2903dc8db?url=http:localhost:4200: 400 Bad Request",
    "error": {
        "statusMsg": "error",
        "message": "Not a valid URL"
    }
}*/
