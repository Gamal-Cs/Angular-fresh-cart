import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { ValidationMessages } from '../../../../shared/components/validation-messages/validation-messages';
import { noSpaceValidator } from '../../../../shared/utils/no-space';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, ValidationMessages],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  errMsg!: string;
  isLoading: boolean = false;
  authForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.pattern('^(?=.*[A-Za-z])(?=.*[0-9])(?=.*[@$!%*#?&])[A-Za-z0-9@$!%*#?&]{8,}$'),
    ]),
    showPassword: new FormControl(false),
  });

  sendData = () => {
    if (this.authForm.valid && !this.isLoading) {
      console.log(this.authForm);
      this.auth.login(this.authForm.value).subscribe({
        next: (response) => {
          console.log(response);
          this.isLoading = false;
          if (response.message === 'success') {
            this.auth.saveToken(response.token);
            this.router.navigate(['/home']);
          }
          console.log('knknjn');
        },
        error: (error) => {
          console.log(error);
          this.errMsg = error.error.message;
          this.isLoading = false;
        },
      });
      this.isLoading = true;
    } else {
      this.authForm.markAllAsTouched();
    }
  };
}
