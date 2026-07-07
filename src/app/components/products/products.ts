import { Component, OnInit, Pipe, PipeTransform } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product, ProductCategory } from '../../model/product.model';
import { ProductsService } from '../../products';
import { CartService } from '../../cart';
import { PricePipe } from '../../price-pipe';
import { Cart } from '../cart/cart';

type CategoryOption = { key: ProductCategory; label: string; emoji: string; description: string };
type GalleryItem = { imageUrl: string; product?: Product; displayName?: string; price?: number; description?: string };

@Pipe({ name: 'categoryFind', standalone: true, pure: true })
export class CategoryFindPipe implements PipeTransform {
  transform(options: CategoryOption[], key: ProductCategory | null): string {
    return options.find(o => o.key === key)?.label ?? '';
  }
}

@Pipe({ name: 'categoryDesc', standalone: true, pure: true })
export class CategoryDescPipe implements PipeTransform {
  transform(options: CategoryOption[], key: ProductCategory | null): string {
    return options.find(o => o.key === key)?.description ?? '';
  }
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, PricePipe, RouterLink, CategoryFindPipe, CategoryDescPipe, Cart],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {
  products: Product[] = [];
  selectedProduct: Product | null = null;
  selectedImageItem: GalleryItem | null = null;
  currentCategory: ProductCategory | null = null;
  private nextSyntheticId = 1000;

  readonly mainCategories: CategoryOption[] = [
    { key: 'coffee', label: 'Coffee Drinks', emoji: '☕', description: 'Freshly brewed coffee and carefully selected beans for every morning.' },
    { key: 'pastry', label: 'Fresh Pastries', emoji: '🥐', description: 'Warm, buttery pastries made to bring comfort and sweetness to your day.' },
    { key: 'coffee-and-pastry', label: 'Coffee & Pastry', emoji: '☕🥐', description: 'A perfect blend of rich coffee and freshly baked pastries in one place.' }
  ];

  constructor(
    private productsService: ProductsService,
    private cartService: CartService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.products = this.productsService.getProducts();
    this.route.paramMap.subscribe(params => {
      const cat = params.get('category');
      this.currentCategory = this.mainCategories.some(o => o.key === cat)
        ? (cat as ProductCategory)
        : null;
      this.selectedProduct = null;
      this.selectedImageItem = null;
    });
  }

  get filteredProducts(): Product[] {
    return this.currentCategory
      ? this.products.filter(p => p.category === this.currentCategory)
      : [];
  }

  get displayItems() {
    return this.productsService.getCategoryImageItems(this.currentCategory as any);
  }

  openProduct(product: Product): void { this.selectedProduct = product; this.selectedImageItem = null; }
  openImageItem(item: GalleryItem): void {
    if (item.product) {
      this.openProduct(item.product);
    } else {
      this.selectedImageItem = {
        ...item,
        displayName: item.displayName || 'Featured image',
        description: item.description || this.getDefaultImageDescription(this.currentCategory)
      };
      this.selectedProduct = null;
    }
  }

  closeProduct(): void { this.selectedProduct = null; this.selectedImageItem = null; }

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).style.display = 'none';
  }

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.closeProduct();
  }

  onAddToCartFromItem(item: GalleryItem): void {
    if (item.product) {
      this.onAddToCart(item.product);
      return;
    }

    const syntheticProduct: Product = {
      id: this.nextSyntheticId++,
      name: item.displayName || 'Featured image',
      description: item.description || this.getDefaultImageDescription(this.currentCategory),
      price: item.price ?? 6.5,
      category: this.currentCategory ?? 'coffee',
      subcategory: this.getCategoryLabel(this.currentCategory),
      imageUrl: item.imageUrl
    };

    this.onAddToCart(syntheticProduct);
  }

  addSelectedItemToCart(): void {
    if (this.selectedProduct) {
      this.onAddToCart(this.selectedProduct);
    } else if (this.selectedImageItem) {
      this.onAddToCartFromItem(this.selectedImageItem);
    }
  }

  getShortDescription(product: Product, max = 70): string {
    if (!product || !product.description) return '';
    return product.description.length > max ? product.description.slice(0, max).trim() + '…' : product.description;
  }

  getDisplayPrice(item: Product | GalleryItem | null | undefined): number {
    if (!item) return 6.5;
    return (item as Product).price ?? (item as GalleryItem).price ?? 6.5;
  }

  private getDefaultImageDescription(category: ProductCategory | null): string {
    switch (category) {
      case 'pastry':
        return 'This pastry image highlights a fresh and indulgent treat with a golden finish. It captures the softness and sweetness that make every bite memorable.';
      case 'coffee-and-pastry':
        return 'This pairing image celebrates the comfort of coffee and pastry together. It brings warmth, flavor, and a welcoming café atmosphere to life.';
      default:
        return 'This coffee image captures the comfort of a carefully brewed cup. It brings together rich color and a calm, inviting atmosphere.';
    }
  }

  private getCategoryLabel(category: ProductCategory | null): string {
    return this.mainCategories.find(option => option.key === category)?.label ?? 'Coffee';
  }
}
