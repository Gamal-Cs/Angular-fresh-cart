import { Auth } from '../../services/auth';
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ValidationMessages } from '../../../../shared/components/validation-messages/validation-messages';
import { Router } from '@angular/router';
import { passwordsMatchValidator } from '../../../../shared/utils/password-match';
import { noSpaceValidator } from '../../../../shared/utils/no-space';
@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, ValidationMessages],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  errMsg!: string;
  isLoading: boolean = false;
  authForm!: FormGroup;
  formInit() {
    this.authForm = this.fb.group(
      {
        name: [null, [Validators.required, Validators.minLength(2), Validators.maxLength(20)]],
        email: [null, [Validators.required, Validators.email]],
        password: [
          null,
          [
            Validators.required,
            Validators.pattern(
              '^(?=.*[A-Za-z])(?=.*[0-9])(?=.*[@$!%*#?&])[A-Za-z0-9@$!%*#?&]{8,}$'
            ),
          ],
        ],
        rePassword: [null, [Validators.required]],
      },
      { validators: [passwordsMatchValidator, noSpaceValidator] }
    );
  }
  ngOnInit() {
    this.formInit();
  }
  sendData = () => {
    if (this.authForm.valid && !this.isLoading) {
      console.log(this.authForm);
      this.auth.register(this.authForm.value).subscribe({
        next: (response) => {
          console.log(response);
          this.isLoading = false;
          if (response.message === 'success') {
            this.router.navigate(['/login']);
          }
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
