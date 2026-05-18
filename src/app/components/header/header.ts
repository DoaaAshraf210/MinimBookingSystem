import { Component, inject } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { Notification } from '../../services/notification';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [Navbar, RouterLink, AsyncPipe],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private readonly auth = inject(Auth);
  protected readonly notificationService = inject(Notification);
  flag: boolean = false;
  isLogin() {
    if (this.auth.isLoggedIn()) {
      this.flag = true;
    } else {
      this.flag = false;
    }
  }

  hotelName: string = 'Hotel App';
  userName: string = 'Doaa';
  logo: string = 'favicon.ico';

  navItems: {
    label: string;
    url: string;
  }[] = [
    { label: 'Bookings', url: '/booking' },
    { label: 'Booking Details', url: '/booking/id' },
    { label: 'Login', url: '/login' },
  ];

  protected isDropdownOpen = false;

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  clearAll(): void {
    this.notificationService.clearAll();
    this.isDropdownOpen = false;
  }
}
