import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Products } from './products';
import { ProductsService } from '../../products';

describe('Products', () => {
  let component: Products;
  let fixture: ComponentFixture<Products>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Products],
    }).compileComponents();

    fixture = TestBed.createComponent(Products);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should provide English descriptions for gallery items', () => {
    const service = TestBed.inject(ProductsService);
    const items = service.getCategoryImageItems('coffee');

    expect(items.some(item => item.description && item.description.includes('coffee'))).toBeTrue();
  });
});
