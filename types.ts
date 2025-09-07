
export interface Product {
  id: string;
  name: string;
  milletType: string;
  price: number;
  originalPrice?: number;
  farmerId: string;
  imageUrl: string;
  description: string;
  rating: number;
  stock: number;
  tags: ('Organic' | 'Natural' | 'Processed' | 'Featured')[];
  location: string;
  reviews: number;
  traceabilityId: string;
  status: 'Active' | 'Pending Approval' | 'Rejected';
  farmer: Farmer; // Embedded farmer object
}

export interface Farmer {
  id: string;
  name: string;
  farmName: string;
  location: string;
  certifications: string[];
  avatarUrl: string;
  joinDate: string;
}

export enum UserRole {
  Buyer = 'buyer',
  Farmer = 'farmer',
  Admin = 'admin',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
}

export interface Order {
  id: string;
  productId: string;
  buyerId: string;
  quantity: number;
  totalPrice: number;
  orderDate: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  product: Product; // Embedded product object
  buyer: User; // Embedded buyer object
}

export interface Article {
  id: string;
  title: string;
  author: string;
  publishDate: string;
  imageUrl: string;
  excerpt: string;
  content: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  rating: number;
  comment: string;
  date: string;
  user: User; // Embedded user object
}
