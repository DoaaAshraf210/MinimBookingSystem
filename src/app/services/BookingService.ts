import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { Notification } from './notification';

@Injectable({
  providedIn: 'root',
})
export class BookingService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = `${environment.baseUrl}/bookings`;
  private readonly notify = inject(Notification);

  getAll(): Observable<any[]> {
    return this.httpClient.get<any[]>(this.apiUrl);
  }

  add(booking: any): Observable<any> {
    return this.httpClient
      .post<any>(this.apiUrl, booking)
      .pipe(tap((res) => this.notify.add(`Booking created for ${res.guestName}`)));
  }

  update(id: number, booking: any): Observable<any> {
    return this.httpClient
      .put<any>(`${this.apiUrl}/${id}`, booking)
      .pipe(tap(() => this.notify.add('Booking updated')));
  }

  delete(id: number): Observable<any> {
    return this.httpClient
      .delete<any>(`${this.apiUrl}/${id}`)
      .pipe(tap(() => this.notify.add('Booking deleted')));
  }

  getById(id: number): Observable<any> {
    return this.httpClient.get<any>(`${this.apiUrl}/${id}`);
  }

  checkedOutBooking(id: number): Observable<any> {
    return this.httpClient.patch<any>(`${this.apiUrl}/${id}`, { status: 'checked-out' });
  }
  getBookingsStatus(): Observable<any> {
    return this.getAll().pipe(
      map((bookings) => ({
        total: bookings.length,
        confirmed: bookings.filter((b) => b.status === 'confirmed').length,
        checkedIn: bookings.filter((b) => b.status === 'checked-in').length,
        checkedOut: bookings.filter((b) => b.status === 'checked-out').length,
      })),
    );
  }
}
