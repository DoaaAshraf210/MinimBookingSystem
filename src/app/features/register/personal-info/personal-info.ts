import { Component, inject } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { confirmPasswordValidator } from '../../../shared/validators/confirm-password';
import { invalidNationalId } from '../../../shared/validators/national-id';
import { invalidPhoneNumber } from '../../../shared/validators/phone-number';
import { Auth } from '../../../services/auth';
import { Router } from '@angular/router';
import {
  Credentials,
  GuestRegistration,
  StayInfo,
  PersonalInformation,
} from '../../../models/GuestRegistration';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-personal-info',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './personal-info.html',
  styleUrl: './personal-info.css',
})
export class PersonalInfo {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(Auth);
  private readonly router = inject(Router);
  private readonly toastrService = inject(ToastrService);

  registrationForm = this.fb.group({
    personalInformation: this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      nationalId: ['', [Validators.required, invalidNationalId]],
      phone: ['', [Validators.required, invalidPhoneNumber]],
    }),
    StayInfo: this.fb.group({
      roomType: ['', [Validators.required]],
      checkIn: ['', [Validators.required]],
      nights: [1, [Validators.required, Validators.min(1)]],
      preferences: this.fb.array([]),
    }),
    Credentials: this.fb.group(
      {
        password: [
          '',
          [
            Validators.required,
            Validators.minLength(8),
            Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
          ],
        ],
        confirmPassword: ['', [Validators.required]],
      },
      { validators: [confirmPasswordValidator] },
    ),
  });

  get fullName() {
    return this.registrationForm.get('personalInformation.fullName');
  }

  get email() {
    return this.registrationForm.get('personalInformation')?.get('email');
  }

  get phone() {
    return this.registrationForm.get('personalInformation')?.get('phone');
  }
  get nationalId() {
    return this.registrationForm.get('personalInformation')?.get('nationalId');
  }

  get roomType() {
    return this.registrationForm.get('StayInfo')?.get('roomType');
  }

  get checkIn() {
    return this.registrationForm.get('StayInfo')?.get('checkIn');
  }

  get nights() {
    return this.registrationForm.get('StayInfo')?.get('nights');
  }

  get Preferences(): FormArray {
    return this.registrationForm.get('StayInfo')?.get('preferences') as FormArray;
  }

  get password() {
    return this.registrationForm.get('Credentials')?.get('password');
  }

  get confirmPassword() {
    return this.registrationForm.get('Credentials')?.get('confirmPassword');
  }

  removePreference(index: number) {
    this.Preferences.removeAt(index);
  }
  addPreference() {
    this.Preferences.push(new FormControl('', [Validators.required]));
  }
  AddUser() {
    if (this.registrationForm.valid) {
      const formValue = this.registrationForm.getRawValue();

      const userPayload: GuestRegistration = {
        personalInformation: formValue.personalInformation as PersonalInformation,
        stayInfo: formValue.StayInfo as StayInfo,
        credentials: formValue.Credentials as Credentials,
      };
      this.authService.register(userPayload).subscribe({
        next: (value) => {
          this.toastrService.success('User Created Successfully');
          this.router.navigate(['/login']);
        },
      });
    }
  }
}
