import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'roomTypePrice',
  standalone: true,
})
export class RoomTypePricePipe implements PipeTransform {
  transform(value: string, ...args: unknown[]): string {
    switch (value) {
      case 'Standard':
        return '$100/night';
      case 'Deluxe':
        return '$200/night';
      case 'Suite':
        return '$400/night';
      default:
        return 'Price on request';
    }
  }
}
