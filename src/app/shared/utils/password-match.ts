import { AbstractControl } from '@angular/forms';

export const passwordsMatchValidator = (controls: AbstractControl) => {
  return controls.get('password')?.value === controls.get('rePassword')?.value
    ? null
    : { passwordsMismatch: true };
};
