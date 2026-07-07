import { Pipe, PipeTransform } from '@angular/core';
import { ProductCategory } from './model/product.model';

@Pipe({
  name: 'categoryName',
  standalone: true
})
export class CategoryNamePipe implements PipeTransform {
  private names: Record<ProductCategory, string> = {
    'coffee': 'Coffee',
    'pastry': 'Pastry',
    'coffee-and-pastry': 'Coffee & Pastry'
  };

  transform(value: ProductCategory): string {
    return this.names[value] ?? value;
  }
}