import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'usdToIls',
  standalone: true
})
export class UsdToIlsPipe implements PipeTransform {
  private readonly exchangeRate = 3.7;

  transform(value: number | string | null | undefined): string {
    const amount = Number(value ?? 0);
    const ils = amount * this.exchangeRate;
    return new Intl.NumberFormat('he-IL', {
      style: 'currency',
      currency: 'ILS',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(ils);
  }
}
