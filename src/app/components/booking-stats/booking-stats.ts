import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { BookingService } from '../../services/BookingService';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-booking-stats',
  standalone: true,
  templateUrl: './booking-stats.html',
  styleUrl: './booking-stats.css',
})
export class BookingStats implements OnInit, OnDestroy {
  private readonly toastrService = inject(ToastrService);

  total: number = 0;
  confirmed: number = 0;
  checkedIn: number = 0;
  checkedOut: number = 0;
  statusSubscription!: Subscription;

  constructor(private _BookingService: BookingService) {}

  ngOnInit(): void {
    this.statusSubscription = this._BookingService.getBookingsStatus().subscribe({
      next: (value) => {
        this.total = value.total;
        this.confirmed = value.confirmed;
        this.checkedIn = value.checkedIn;
        this.checkedOut = value.checkedOut;
      },
      error: (err) => {
        this.toastrService.error('something happen, plz try again later');
      },
    });
  }
  ngOnDestroy(): void {
    this.statusSubscription.unsubscribe();
  }
}
