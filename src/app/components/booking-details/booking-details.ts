import { Component, inject, OnInit } from '@angular/core';
import { BookingService } from '../../services/BookingService';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Booking } from '../../models/Booking ';
import { CommonModule } from '@angular/common';
import { HasUnsavedChanges } from '../../models/HasUnsavedChanges';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-booking-details',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './booking-details.html',
  styleUrl: './booking-details.css',
})
export class BookingDetails implements OnInit, HasUnsavedChanges {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly bookingService = inject(BookingService);
  private readonly toastrService = inject(ToastrService);

  notes: string = '';
  initialNotes: string = '';

  hasUnsavedChanges(): boolean {
    return this.notes !== this.initialNotes;
  }
  bookingDetails: Booking = {} as Booking;
  id!: number;

  ngOnInit(): void {
    this.id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    if (this.id) {
      this.bookingService.getById(this.id).subscribe({
        next: (value) => {
          this.bookingDetails = value;
        },
        error: (err) => {
          this.toastrService.error('something happen, plz try again later');
        },
      });
    }
    this.initialNotes = '';
    this.notes = this.initialNotes;
  }

  onCancel() {
    this.bookingService.checkedOutBooking(this.id);
  }
  saveNotes() {
    this.initialNotes = this.notes;
    alert('Notes saved successfully!');
  }
}
