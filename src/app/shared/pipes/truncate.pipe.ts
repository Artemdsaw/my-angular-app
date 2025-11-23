import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate', 
  standalone: true
})
export class TruncatePipe implements PipeTransform {

  // Метод transform викликається автоматично
  // value: вхідний текст
  // limit: максимальна довжина (за замовчуванням 20 символів)
  transform(value: string, limit: number = 20): string {
    if (!value) return '';
    
    if (value.length <= limit) {
      return value;
    }


    return value.substring(0, limit) + '...';
  }
}