import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Booking } from '../../models/Booking ';
import { BookingService } from '../../services/BookingService';
import { BookingCard } from '../booking-card/booking-card';
import { BookingStats } from '../booking-stats/booking-stats';
import { ToastrService } from 'ngx-toastr';
import { debounceTime, distinctUntilChanged, Subject, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [FormsModule, CommonModule, BookingCard, BookingStats],
  templateUrl: './booking-list.html',
  styleUrl: './booking-list.css',
})
export class BookingList implements OnInit, AfterViewInit {
  private readonly bookingService = inject(BookingService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly toastrService = inject(ToastrService);
  protected totalCount = 0;
  protected searchTerm = '';

  private readonly search$ = new Subject<string>();

  bookings: Booking[] = [];
  filteredBookings: Booking[] = [];
  @ViewChild('quickNote') quickNote!: ElementRef;

  ngOnInit(): void {
    this.loadBookings();
    this.searchWithInput();
  }
  loadBookings() {
    this.bookingService.getAll().subscribe({
      next: (value) => {
        this.bookings = value;
        this.FilterByRoomType();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.toastrService.error('something happen, plz try again later');
      },
    });
  }
  todayDate: Date = new Date(Date.now());
  selectedType: string = 'All';
  newBooking: Booking = {} as Booking;

  FilterByRoomType(): void {
    if (this.selectedType === 'All') this.filteredBookings = this.bookings;
    else this.filteredBookings = this.bookings.filter((b) => b.roomType === this.selectedType);
    this.cdr.detectChanges();
  }

  viewBooking(id: any) {
    this.router.navigate(['/bookings/booking', id]);
  }
  cancelBooking(id: any) {
    this.bookingService.checkedOutBooking(id).subscribe({
      next: (value) => {
        this.loadBookings();
      },
      error: (err) => {
        this.toastrService.error('something happen, plz try again later');
      },
    });
    this.bookingService.getBookingsStatus().subscribe({
      next: (value) => {
        this.loadBookings();
      },
      error: (err) => {
        this.toastrService.error('something happen, plz try again later');
      },
    });
  }
  ngAfterViewInit(): void {
    let input = this.quickNote.nativeElement as HTMLInputElement;

    input.focus();
  }

  searchWithInput(): void {
    this.refreshList('');

    this.search$
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        tap((term) => (this.searchTerm = term)),
        switchMap((term) =>
          this.bookingService.getAll().pipe(
            tap((all) => {
              this.totalCount = all.length;
              this.filteredBookings = all.filter(
                (b) =>
                  b.guestName.toLowerCase().includes(term.toLowerCase()) ||
                  b.roomNumber?.toString().includes(term),
              );
            }),
          ),
        ),
      )
      .subscribe();
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.search$.next(value);
  }

  private refreshList(term: string): void {
    this.bookingService.getAll().subscribe((all) => {
      this.totalCount = all.length;
      this.filteredBookings = all;
    });
  }

  deleteBooking(id: number) {
    this.bookingService.delete(id).subscribe();
  }
}
