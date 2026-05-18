import { Component, inject, Inject, Optional } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Booking } from '../../models/Booking ';
import { Router } from '@angular/router';
import { BookingService } from '../../services/BookingService';
import { RoomType } from '../../models/RoomType';

@Component({
  selector: 'app-new-booking',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-booking.html',
  styleUrl: './new-booking.css',
})
export class AddBooking {
  private readonly router = inject(Router);
  private readonly bookingService = inject(BookingService);
  booking: any = {} as Booking;
  bookingsList: Booking[] = [];
  msgError: string = '';
  getPriceByRoomType(type: string): number {
    switch (type) {
      case 'Standard':
        return 100;
      case 'Deluxe':
        return 200;
      case 'Suite':
        return 400;
      default:
        return 0;
    }
  }
  onSubmit(form: any) {
    if (form.valid) {
      let obj: Booking = {
        id: this.bookingsList.length + 1,
        guestName: this.booking.guestName,
        roomNumber: this.booking.roomNumber,
        roomType: this.booking.roomType as RoomType,
        nights: this.booking.nights || 1,
        price: this.getPriceByRoomType(this.booking.roomType),
        checkIn: new Date().toISOString(),
        status: 'confirmed',
        email: this.booking.email,
        phone: this.booking.phone,
      };

      this.bookingService.add(obj).subscribe({
        next: (value) => {},
      });
      this.bookingService.getBookingsStatus().subscribe({
        next: (value) => {},
      });

      this.booking = {} as Booking;
      this.router.navigate(['/bookings']);
    }
  }
}
