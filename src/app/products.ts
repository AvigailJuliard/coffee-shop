import { Injectable } from '@angular/core';
import { Product } from './model/product.model';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private products: Product[] = [
    { id: 1, name: 'Velvet Cappuccino', description: 'This cappuccino is wrapped in silky foam and a deep, comforting coffee flavor. It is the kind of drink that feels calm and indulgent from the first sip.', price: 4.25, category: 'coffee', subcategory: 'Cappuccino', imageUrl: 'assets/images/קפה/istockphoto-2232554939-1024x1024.jpg' },
    { id: 2, name: 'Golden Latte', description: 'A mellow latte with a smooth finish and a gentle sweetness that lingers pleasantly. It brings warmth and balance to slow mornings.', price: 4.95, category: 'coffee', subcategory: 'Latte', imageUrl: 'assets/images/קפה/קפה (2).jpg' },
    { id: 3, name: 'Caramel Macchiato', description: 'This layered coffee balances bold espresso with soft cream and a hint of sweetness. It is rich without feeling heavy, making it easy to savor.', price: 5.25, category: 'coffee', subcategory: 'Macchiato', imageUrl: 'assets/images/קפה/קפה הפוך.jpg' },
    { id: 4, name: 'Midnight House Blend', description: 'A bold blend roasted for depth, aroma, and a full-bodied finish. Every cup feels polished and satisfying from start to finish.', price: 5.75, category: 'coffee', subcategory: 'House Blend', imageUrl: 'assets/images/קפה/istockphoto-2217630456-1024x1024.jpg' },
    { id: 5, name: 'Sunlit Arabica', description: 'Bright and smooth, this Arabica offers a gentle nutty aroma and a clean finish. It is a comforting choice for anyone who loves a lighter roast.', price: 6.10, category: 'coffee', subcategory: 'Arabica', imageUrl: 'assets/images/קפה/istockphoto-2232885441-1024x1024.jpg' },
    { id: 6, name: 'Ember Espresso', description: 'A concentrated espresso with a striking aroma and a lively, spirited character. It is crafted for those who enjoy a bold cup in a small serving.', price: 6.45, category: 'coffee', subcategory: 'Espresso', imageUrl: 'assets/images/קפה/istockphoto-2241903761-1024x1024.jpg' },
    { id: 7, name: 'Vienna Cream Coffee', description: 'This coffee is softened with a creamy top and a delicate sweetness that feels graceful. It is elegant, smooth, and wonderfully inviting.', price: 6.80, category: 'coffee', subcategory: 'Viennese', imageUrl: 'assets/images/קפה/קפה עם קצפת (2).jpg' },
    { id: 8, name: 'Cocoa Mocha', description: 'A cozy mocha with rich coffee notes and a lovely chocolate finish. It feels indulgent without becoming too heavy.', price: 7.20, category: 'coffee', subcategory: 'Mocha', imageUrl: 'assets/images/קפה/קפה עם קצפת (3).jpg' },
    { id: 9, name: 'Cloud Foam Latte', description: 'This latte is topped with airy foam that makes every sip feel light and luxurious. Its mellow flavor is perfect for relaxing afternoons.', price: 7.60, category: 'coffee', subcategory: 'Cloud Latte', imageUrl: 'assets/images/קפה/קפה עם קצפת.jpg' },
    { id: 10, name: 'Crunchy Chocolate Chip Cookie', description: 'Golden edges and pockets of melted chocolate make this cookie irresistible. It is crisp, warm, and full of classic comfort.', price: 3.20, category: 'pastry', subcategory: 'Chocolate Cookie', imageUrl: 'assets/images/מאפה/עוגיות שוקולד ציפס.jpg' },
    { id: 11, name: 'Fudgy Brownie Bite', description: 'Soft in the center and rich in cocoa, this brownie is a little square of pure comfort. Its deep flavor makes it a favorite for dessert lovers.', price: 3.70, category: 'pastry', subcategory: 'Brownie', imageUrl: 'assets/images/מאפה/עוגיות שוקולד.jpg' },
    { id: 12, name: 'Double Cocoa Cookie', description: 'Packed with chocolate pieces and a chewy center, this cookie is bold and satisfying. It brings a rich sweetness to every bite.', price: 4.10, category: 'pastry', subcategory: 'Chocolate Cookie', imageUrl: 'assets/images/מאפה/עוגיות שוקולדציפס.jpg' },
    { id: 13, name: 'Vanilla Cloud Cupcake', description: 'Light and fluffy, this cupcake is finished with a soft vanilla touch. It feels airy, delicate, and made for a sweet pause.', price: 4.45, category: 'pastry', subcategory: 'Cupcake', imageUrl: 'assets/images/מאפה/מאפינס (2).jpg' },
    { id: 14, name: 'Honey Morning Muffin', description: 'Tender and fragrant, this muffin has a warm vanilla note and a soft crumb. It is simple, cozy, and perfect for a quick treat.', price: 4.80, category: 'pastry', subcategory: 'Muffin', imageUrl: 'assets/images/מאפה/מאפינס.jpg' },
    { id: 15, name: 'Butter Glow Croissant', description: 'Flaky layers and a rich buttery finish make this croissant shine. It has a crisp crust and a delicate interior that feels freshly baked.', price: 4.20, category: 'pastry', subcategory: 'Croissant', imageUrl: 'assets/images/מאפה/istockphoto-2247107074-1024x1024.jpg' },
    { id: 16, name: 'Dark Chocolate Twist', description: 'This croissant is filled with smooth chocolate and baked to a golden finish. It offers a balanced sweetness with a soft, airy bite.', price: 4.65, category: 'pastry', subcategory: 'Croissant', imageUrl: 'assets/images/מאפה/מאפה.jpg' },
    { id: 17, name: 'Buttery Morning Bun', description: 'A refined pastry with a tender crumb and a gentle buttery aroma. It is simple, elegant, and made to enjoy with coffee.', price: 5.05, category: 'pastry', subcategory: 'Croissant', imageUrl: 'assets/images/מאפה/קרואסון.jpg' },
    { id: 18, name: 'Morning Butter Coffee', description: 'This combination pairs a rich coffee with a buttery croissant for a classic start to the day. It is comforting, balanced, and wonderfully satisfying.', price: 7.50, category: 'coffee-and-pastry', subcategory: 'Set 1', imageUrl: 'assets/images/קפה ומאפה/istockphoto-1166130822-1024x1024.jpg' },
    { id: 19, name: 'Sweet Latte Morning', description: 'A smooth latte served alongside a soft vanilla muffin creates a cozy breakfast moment. The pairing feels warm, mellow, and easy to love.', price: 7.90, category: 'coffee-and-pastry', subcategory: 'Set 1', imageUrl: 'assets/images/קפה ומאפה/קפה ומאפה (2).jpg' },
    { id: 20, name: 'Cocoa Comfort Set', description: 'This set brings together a creamy cappuccino and a warm chocolate cookie. It is a perfect pick for a relaxed break or a sweet treat.', price: 8.20, category: 'coffee-and-pastry', subcategory: 'Set 2', imageUrl: 'assets/images/קפה ומאפה/קפה ומאפה (3).jpg' },
    { id: 21, name: 'Espresso & Almond Delight', description: 'Bold espresso meets a freshly baked almond-inspired treat in this rich pairing. It is flavorful, elegant, and made for slow enjoyment.', price: 8.55, category: 'coffee-and-pastry', subcategory: 'Set 2', imageUrl: 'assets/images/קפה ומאפה/קפה ומאפה (4).jpg' },
    { id: 22, name: 'Rustic Coffee Bread', description: 'A warm cup of coffee is paired with fresh bread and a comforting aroma. It feels hearty, homey, and perfect for a calm morning.', price: 8.95, category: 'coffee-and-pastry', subcategory: 'Set 3', imageUrl: 'assets/images/קפה ומאפה/קפה ומאפה.jpg' },
    { id: 23, name: 'Weekend Brunch Pair', description: 'This brunch set combines premium coffee with a freshly baked favorite for a polished start. It feels refined, generous, and made for sharing.', price: 9.30, category: 'coffee-and-pastry', subcategory: 'Set 3', imageUrl: 'assets/images/קפה ומאפה/קפה ומאפהה.jpg' }
  ];

  // When new images are added to the folders, list them here so products can pick them up
  private categoryImages: Record<string, string[]> = {
    'coffee': [
      'assets/images/istockphoto-2251722720-1024x1024.jpg',
      'assets/images/פולי קפה.jpg',
      'assets/images/קפה/istockphoto-2217630456-1024x1024.jpg',
      'assets/images/קפה/istockphoto-2232554939-1024x1024.jpg',
      'assets/images/קפה/istockphoto-2232885441-1024x1024.jpg',
      'assets/images/קפה/istockphoto-2241903761-1024x1024.jpg',
      'assets/images/קפה/קפה.jpg',
      'assets/images/קפה/קפה (1).jpg',
      'assets/images/קפה/קפה (2).jpg',
      'assets/images/קפה/קפה (3).jpg',
      'assets/images/קפה/קפה (4).jpg',
      'assets/images/קפה/קפה (5).jpg',
      'assets/images/קפה/קפה (6).jpg',
      'assets/images/קפה/קפה (7).jpg',
      'assets/images/קפה/קפה (8).jpg',
      'assets/images/קפה/קפה (9).jpg',
      'assets/images/קפה/קפה (10).jpg',
      'assets/images/קפה/קפה (11).jpg',
      'assets/images/קפה/קפה (12).jpg',
      'assets/images/קפה/קפה (13).jpg',
      'assets/images/קפה/קפה (14).jpg',
      'assets/images/קפה/קפה (15).jpg',
      'assets/images/קפה/קפה (16).jpg',
      'assets/images/קפה/קפה (17).jpg',
      'assets/images/קפה/קפה (18).jpg',
      'assets/images/קפה/קפה (19).jpg',
      'assets/images/קפה/קפה (20).jpg',
      'assets/images/קפה/קפה הפוך.jpg',
      'assets/images/קפה/קפה עם קצפת (2).jpg',
      'assets/images/קפה/קפה עם קצפת (3).jpg',
      'assets/images/קפה/קפה עם קצפת.jpg'
    ],
    'pastry': [
      'assets/images/מאפה/istockphoto-2247107074-1024x1024.jpg',
      'assets/images/מאפה/pexels-chris-l-422946548-29918625.jpg',
      'assets/images/מאפה/מאפה.jpg',
      'assets/images/מאפה/מאפה (1).jpg',
      'assets/images/מאפה/מאפה (2).jpg',
      'assets/images/מאפה/מאפה (3).jpg',
      'assets/images/מאפה/מאפה (4).jpg',
      'assets/images/מאפה/מאפה (5).jpg',
      'assets/images/מאפה/מאפה (6).jpg',
      'assets/images/מאפה/מאפה (7).jpg',
      'assets/images/מאפה/מאפה (8).jpg',
      'assets/images/מאפה/מאפה (9).jpg',
      'assets/images/מאפה/מאפה (10).jpg',
      'assets/images/מאפה/מאפה (11).jpg',
      'assets/images/מאפה/מאפה (12).jpg',
      'assets/images/מאפה/מאפה (13).jpg',
      'assets/images/מאפה/מאפה (14).jpg',
      'assets/images/מאפה/מאפה (15).jpg',
      'assets/images/מאפה/מאפה (16).jpg',
      'assets/images/מאפה/מאפה (17).jpg',
      'assets/images/מאפה/מאפה (18).jpg',
      'assets/images/מאפה/מאפה (19).jpg',
      'assets/images/מאפה/מאפה (20).jpg',
      'assets/images/מאפה/מאפה (21).jpg',
      'assets/images/מאפה/מאפה (22).jpg',
      'assets/images/מאפה/מאפה (23).jpg',
      'assets/images/מאפה/מאפה (24).jpg',
      'assets/images/מאפה/מאפה (25).jpg',
      'assets/images/מאפה/מאפה (26).jpg',
      'assets/images/מאפה/מאפה (27).jpg',
      'assets/images/מאפה/מאפה (28).jpg',
      'assets/images/מאפה/מאפינס.jpg',
      'assets/images/מאפה/מאפינס (2).jpg',
      'assets/images/מאפה/עוגיות שוקולד ציפס.jpg',
      'assets/images/מאפה/עוגיות שוקולד.jpg',
      'assets/images/מאפה/עוגיות שוקולדציפס.jpg',
      'assets/images/מאפה/קרואסון.jpg'
    ],
    'coffee-and-pastry': [
      'assets/images/קפה ומאפה/istockphoto-1166130822-1024x1024.jpg',
      'assets/images/קפה ומאפה/קפה ומאפה.jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (1).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (2).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (3).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (4).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (5).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (6).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (7).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (8).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (9).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (10).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (11).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (12).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (13).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (14).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (15).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (16).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (17).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (18).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (19).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (20).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (21).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (22).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (23).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (24).jpg',
      'assets/images/קפה ומאפה/קפה ומאפה (25).jpg'
    ]
  };

  constructor() {
    this.products = this.products.map(product => ({
      ...product,
      imageUrl: product.imageUrl || this.getFallbackImageUrl(product.category)
    }));
  }

  getProducts(): Product[] {
    return this.products;
  }

  // Return list of image items for a category. Each item maps to a product when possible
  getCategoryImageItems(category: string | null): Array<{ imageUrl: string; product?: Product; displayName?: string; price?: number; description?: string }> {
    if (!category) return [];
    const list = [...(this.categoryImages[category] || [])];

    const basename = (path: string) => {
      const parts = path.split('/');
      const file = parts[parts.length - 1];
      return file.replace(/\.[^.]+$/, '').toLowerCase();
    };

    const tokensFrom = (text: string) =>
      (text || '')
        .toLowerCase()
        .split(/[^a-z0-9\u0590-\u05FF]+/)
        .filter(t => t && t.length > 1);

    const items: Array<{ imageUrl: string; product?: Product; displayName?: string; price?: number; description?: string }> = [];

    const productsInCat = this.products.filter(p => p.category === (category as any));

    for (const product of productsInCat) {
      const imageUrl = product.imageUrl || this.getFallbackImageUrl(product.category);
      items.push({ imageUrl, product, displayName: product.name, price: product.price, description: product.description });
    }

    // remaining images become standalone items
    for (const imageUrl of list) {
      const name = this.displayNameFromPath(imageUrl);
      items.push({ imageUrl, displayName: name, price: 6.5, description: this.getImageDescription(category, name) });
    }

    return items;
  }

  private getFallbackImageUrl(category: string): string {
    const list = this.categoryImages[category] || [];
    return list[0] || 'assets/images/no-image.svg';
  }

  private displayNameFromPath(path: string): string {
    const file = path.split('/').pop()?.replace(/\.[^.]+$/, '') ?? 'Featured image';
    return file
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/\b\w/g, char => char.toUpperCase());
  }

  private getImageDescription(category: string | null, name: string): string {
    const normalizedName = name.toLowerCase();
    if (category === 'coffee' || normalizedName.includes('coffee') || normalizedName.includes('cafe') || normalizedName.includes('cup')) {
      return 'This coffee image captures the comfort of a carefully brewed cup. It brings together rich color and a calm, inviting atmosphere.';
    }

    if (category === 'pastry' || normalizedName.includes('pastry') || normalizedName.includes('bread') || normalizedName.includes('cookie') || normalizedName.includes('croissant') || normalizedName.includes('muffin')) {
      return 'This pastry image highlights a fresh and indulgent treat with a golden finish. It captures the softness and sweetness that make every bite memorable.';
    }

    return 'This pairing image celebrates the comfort of coffee and pastry together. It brings warmth, flavor, and a welcoming café atmosphere to life.';
  }
}
