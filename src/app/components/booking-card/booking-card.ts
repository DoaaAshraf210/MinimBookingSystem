import { CommonModule, NgClass, NgStyle } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Booking } from '../../models/Booking ';
import { RoomTypePricePipe } from '../../pipes/room-type-price-pipe';
import { StatusBadgePipe } from '../../pipes/status-badge-pipe';
import { BookingService } from '../../services/BookingService';

@Component({
  selector: 'app-booking-card',
  standalone: true,
  imports: [NgClass, FormsModule, NgStyle, CommonModule, RoomTypePricePipe, StatusBadgePipe],
  templateUrl: './booking-card.html',
  styleUrl: './booking-card.css',
})
export class BookingCard implements OnInit, OnDestroy, OnChanges {
  @Input({ required: true }) booking: Booking = {} as Booking;
  @Output() cancelEvent = new EventEmitter<number>();
  @Output() viewEvent = new EventEmitter<number>();
  private counterInterval: any;
  counter: number = 0;

  ngOnInit(): void {
    // console.log('ngOnInit');
    // this.counterInterval = setInterval(() => {
    //   console.log(this.counter++);
    // }, 1000);
  }

  ngOnChanges(changes: SimpleChanges): void {
    // console.log('ngOnChanges');
    // console.log(changes['booking'].currentValue);
    // console.log(changes['booking'].previousValue);
  }

  ChangeStatus(booking: Booking) {
    if (booking.status === 'confirmed') {
      booking.status = 'checked-in';
    }
  }

  onCancel(): void {
    this.cancelEvent.emit(this.booking.id);
  }
  onView(): void {
    this.viewEvent.emit(this.booking.id);
  }

  ngOnDestroy(): void {
    clearInterval(this.counterInterval);
  }
}
