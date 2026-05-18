import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../services/auth';
import { Notification } from '../../services/notification';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  navItems: {
    label: string;
    url: string;
  }[] = [
    { label: 'Bookings', url: '/booking' },
    { label: 'Booking Details', url: '/booking/id' },
    { label: 'Login', url: '/login' },
  ];
}
