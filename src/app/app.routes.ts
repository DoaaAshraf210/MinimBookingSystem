import { Routes } from '@angular/router';
import { BookingList } from './components/booking-list/booking-list';
import { AddBooking } from './components/new-booking/new-booking';
import { Login } from './components/login/login';
import { EditBooking } from './components/edit-booking/edit-booking';
import { authGuard } from './guard/auth-guard';
import { MainLayout } from './Layout/main-layout/main-layout';
import { unsavedChangesGuard } from './guard/guards/unsaved-changes-guard';

export const routes: Routes = [
  { path: 'login', redirectTo: 'login', pathMatch: 'full' },
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', redirectTo: 'bookings', pathMatch: 'full' },
      { path: 'bookings', component: BookingList },
      {
        path: 'bookings/booking/:id',
        loadComponent: () =>
          import('./components/booking-details/booking-details').then((c) => c.BookingDetails),
        title: 'Bookings',
        canActivate: [authGuard],
        canDeactivate: [unsavedChangesGuard],
      },
      {
        path: 'registerGuest',
        loadChildren: () =>
          import('./features/register/register.routes').then((f) => f.registerRoutes),
        title: 'Register Guest',
        canActivate: [authGuard],
      },
      {
        path: 'booking/new',
        component: AddBooking,
        canActivate: [authGuard],
        title: 'New Booking',
      },
      {
        path: 'booking/edit',
        component: EditBooking,
        canActivate: [authGuard],
        title: 'Edit Booking',
      },
    ],
  },
  { path: 'login', component: Login, title: 'login' },
  {
    path: '**',
    loadComponent: () => import('./components/not-found/not-found').then((c) => c.NotFound),
    title: 'Not Found',
  },
];
