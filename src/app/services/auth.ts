import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, switchMap, tap, throwError } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { GuestRegistration } from '../models/GuestRegistration';
import { Notification } from './notification';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly httpClient = inject(HttpClient);
  private readonly notify = inject(Notification);

  register(data: GuestRegistration): Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}/users`, data);
  }
  login(credentials: { email: string; password: string }): Observable<boolean> {
    return this.httpClient
      .get<
        any[]
      >(`${environment.baseUrl}/users?personalInformation.email=${credentials.email}&credentials.password=${credentials.password}`)
      .pipe(
        switchMap((users) => {
          if (users.length > 0) {
            const mockToken = `mock-token-${Math.random().toString(36).substring(2, 9)}`;

            const loginRecord = {
              email: credentials.email,
              password: credentials.password,
              token: mockToken,
              loginAt: new Date().toISOString(),
            };

            return this.httpClient.post(`${environment.baseUrl}/login`, loginRecord).pipe(
              map(() => {
                localStorage.setItem(
                  'currentUser',
                  JSON.stringify({
                    email: loginRecord.email,
                    token: loginRecord.token,
                  }),
                );
                return true;
              }),
            );
          }
          return throwError(() => ({ status: 401, message: 'Unauthorized' }));
        }),
      );
  }
  logout(): void {
    localStorage.removeItem('currentUser');
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('currentUser') !== null;
  }

  getToken(): string | null {
    const userJson = localStorage.getItem('currentUser');
    return userJson ? JSON.parse(userJson).token : null;
  }
}
