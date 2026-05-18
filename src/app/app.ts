import { AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgxSpinnerModule } from 'ngx-spinner';
import { Loading } from './services/loading';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: true,
  imports: [RouterOutlet, AsyncPipe, NgxSpinnerModule],
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('hotel-app');
  loading = inject(Loading);

  ngOnInit() {}
}
