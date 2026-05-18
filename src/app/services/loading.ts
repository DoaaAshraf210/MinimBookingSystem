import { inject, Injectable } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Loading {
  private count = 0;
  loading$ = new BehaviorSubject<boolean>(false);
  private spinner = inject(NgxSpinnerService);

  show() {
    this.count++;
    this.loading$.next(true);
    this.spinner.show();
  }

  hide() {
    this.count--;
    if (this.count <= 0) {
      this.count = 0;
      this.loading$.next(false);
      this.spinner.hide();
    }
  }
}
