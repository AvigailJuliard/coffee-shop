export type ProductCategory = 'coffee' | 'pastry' | 'coffee-and-pastry';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  subcategory: string;
  imageUrl: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ActionLog {
  date: Date;
  actionName: string;
  product?: Product;
  notes?: string;
}