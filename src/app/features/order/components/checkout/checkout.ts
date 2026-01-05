import { Order } from './../../services/order';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ValidationMessages } from '../../../../shared/components/validation-messages/validation-messages';
import { Auth } from '../../../../core/auth/services/auth';
import { Router, ActivatedRoute } from '@angular/router';
// import { Order } from '../../services/order';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule, ValidationMessages],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  checkoutForm!: FormGroup;
  private readonly order = inject(Order);
  private readonly activatedRoute = inject(ActivatedRoute);
  errMsg!: string;
  isLoading: boolean = false;
  cartId!: string;
  private readonly fb = inject(FormBuilder);
  ngOnInit() {
    this.getCartId();
    this.formInit();
  }
  formInit() {
    this.checkoutForm = this.fb.group({
      details: ['', [Validators.required]],
      phone: ['', [Validators.required]],
      city: ['', [Validators.required]],
    });
  }

  getCartId() {
    return this.activatedRoute.paramMap.subscribe({
      next: (params) => {
        this.cartId = params.get('id')!;
      },
    });
  }

  sendData = () => {
    if (this.checkoutForm.valid && !this.isLoading) {
      this.isLoading = true;
      this.order.createCheckout(this.cartId, this.checkoutForm.value).subscribe({
        next: (response) => {
          this.isLoading = false;
          console.log(response);
          open(response.session.url, '_blank');
        },
        error: (err) => {
          this.isLoading = false;
          this.errMsg = err.message;
          console.log(err);
        },
      });
    } else {
      this.checkoutForm.markAllAsTouched();
    }
  };
}
