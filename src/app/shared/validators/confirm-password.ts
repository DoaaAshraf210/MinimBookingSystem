import { AbstractControl, ValidationErrors } from '@angular/forms';

export function confirmPasswordValidator(g: AbstractControl): ValidationErrors | null {
  const passwordInput = g.get('password')?.value;
  const cPasswordInput = g.get('confirmPassword')?.value;

  if (passwordInput !== cPasswordInput && passwordInput !== '')
    return { mismatch: { pass: passwordInput, confirmPass: cPasswordInput } };
  return null;
}
