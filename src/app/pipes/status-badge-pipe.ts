import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statusBadge',
  standalone: true,
})
export class StatusBadgePipe implements PipeTransform {
  transform(value: string, ...args: unknown[]): string {
    switch (value) {
      case 'confirmed':
        return 'badge-blue';
      case 'checked-in':
        return 'badge-green';
      case 'checked-out':
        return 'badge-gray';
      default:
        return 'badge-secondary';
    }
  }
}
