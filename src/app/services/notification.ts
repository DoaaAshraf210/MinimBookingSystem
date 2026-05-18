import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Notification {
  private readonly notificationsSubject = new BehaviorSubject<string[]>([]);

  readonly notifications$: Observable<string[]> = this.notificationsSubject.asObservable();

  readonly count$: Observable<number> = this.notifications$.pipe(
    map((messages) => messages.length),
  );

  add(message: string): void {
    const current = this.notificationsSubject.value;
    this.notificationsSubject.next([...current, message]);
  }

  clearAll(): void {
    this.notificationsSubject.next([]);
  }
}
