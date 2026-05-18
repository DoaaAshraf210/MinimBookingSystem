import { AbstractControl, ValidationErrors } from '@angular/forms';

export function invalidPhoneNumber(control: AbstractControl): ValidationErrors | null {
  const value = control.value;

  const reqEx = /^01[0125][0-9]{8}$/;

  if (value && !reqEx.test(value))
    return {
      wrongPhone: {
        message: 'Must be a valid Egyptian phone (starts with 01, 2 5 1 0, 11 digits total) ',
      },
    };
  return null;
}
