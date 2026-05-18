import { Routes } from '@angular/router';
import { Confirmation } from './confirmation/confirmation';
import { Payment } from './payment/payment';
import { PersonalInfo } from './personal-info/personal-info';

export const registerRoutes: Routes = [
  { path: '', redirectTo: 'personal-info', pathMatch: 'full' },
  {
    path: 'personal-info',
    component: PersonalInfo,
  },
  {
    path: 'confirmation',
    component: Confirmation,
  },
  {
    path: 'payment',
    component: Payment,
  },
];
