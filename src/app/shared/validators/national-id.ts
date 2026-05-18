import { AbstractControl, ValidationErrors } from '@angular/forms';

export function invalidNationalId(control: AbstractControl): ValidationErrors | null {
  const value = control.value;

  const reqEx = /^[0-9]{14}$/;

  if (value && !reqEx.test(value))
    return { wrongNationalId: { message: 'Must be exactly 14 digits' } };
  return null;
}
