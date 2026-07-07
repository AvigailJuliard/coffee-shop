import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { TrackingService } from '../../tracking';
import { ActionLog } from '../../model/product.model';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './history.html',
  styleUrl: './history.css'
})
export class History implements OnInit {
  logs: ActionLog[] = [];
  private _order: 'asc' | 'desc' = 'desc';

  get order() { return this._order; }
  set order(val: 'asc' | 'desc') {
    this._order = val;
    this.logs = this.trackingService.getSorted(val);
  }

  constructor(private trackingService: TrackingService) {}

  ngOnInit(): void {
    this.trackingService.logs$.subscribe(() => {
      this.logs = this.trackingService.getSorted(this._order);
    });
  }
}
