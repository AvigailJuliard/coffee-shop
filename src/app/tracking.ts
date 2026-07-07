import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ActionLog, Product } from './model/product.model';

@Injectable({ providedIn: 'root' })
export class TrackingService {
  private logs: ActionLog[] = [];
  private logsSubject = new BehaviorSubject<ActionLog[]>([]);
  logs$ = this.logsSubject.asObservable();

  logAction(actionName: string, product?: Product, notes?: string): void {
    this.logs.push({ date: new Date(), actionName, product, notes });
    this.logsSubject.next([...this.logs]);
  }

  getSorted(order: 'asc' | 'desc'): ActionLog[] {
    return [...this.logs].sort((a, b) =>
      order === 'asc'
        ? a.date.getTime() - b.date.getTime()
        : b.date.getTime() - a.date.getTime()
    );
  }
}