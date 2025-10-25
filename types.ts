
export type Role = 'Farmer' | 'SHG' | 'FPO' | 'Processor' | 'Startup' | 'Consumer' | 'Admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  location: string;
}

export interface Product {
  id: string;
  name: string;
  sellerId: string;
  sellerName: string;
  sellerType: Role;
  variety: string;
  quantityKg: number;
  pricePerKg: number;
  certifications: string[];
  imageUrl: string;
  description: string;
  rating: number;
  reviewsCount: number;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
