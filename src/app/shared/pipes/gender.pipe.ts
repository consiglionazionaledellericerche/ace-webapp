import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'gender'
})
export class GenderPipe implements PipeTransform {
  transform(value: string, args: any[]): string {
    if (value === 'F') {
      return 'donna';
    }
    if (value === 'M') {
      return 'uomo';
    }

    return 'not_assigned';
  }
}
