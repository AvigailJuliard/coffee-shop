import { Component } from '@angular/core';
import { Site } from './components/site/site';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Site],
  template: `<app-site></app-site>`
})
export class AppComponent { }