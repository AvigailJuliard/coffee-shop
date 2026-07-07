import { TestBed } from '@angular/core/testing';

import { ProductsService } from './products';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductsService);
  });

  it('should assign each product its own image', () => {
    const seen = new Set<string>();

    for (const product of service.getProducts()) {
      expect(product.imageUrl).toBeTruthy();
      expect(seen.has(product.imageUrl)).toBeFalse();
      seen.add(product.imageUrl);
    }
  });

  it('should use each product image in the gallery items', () => {
    const items = service.getCategoryImageItems('coffee');
    const itemImages = items.filter(item => item.product).map(item => item.imageUrl);

    expect(itemImages.length).toBeGreaterThan(0);
    expect(new Set(itemImages).size).toBe(itemImages.length);
  });
});
