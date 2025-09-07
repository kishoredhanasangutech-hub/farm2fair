

import { Product, Farmer, User, Order, Article, UserRole, Review } from '../types';

export const farmers: Farmer[] = [
  { id: 'F001', name: 'Rajesh Kumar', farmName: 'Green Valley Millets', location: 'Mysore, Karnataka', certifications: ['Organic Certified', 'Fair Trade'], avatarUrl: 'https://i.pravatar.cc/150?u=F001', joinDate: '2022-03-15' },
  { id: 'F002', name: 'Sunita Devi', farmName: 'Deccan Millet Farms', location: 'Jodhpur, Rajasthan', certifications: ['Organic Certified'], avatarUrl: 'https://i.pravatar.cc/150?u=F002', joinDate: '2021-11-20' },
  { id: 'F003', name: 'Murugan Farmers Group', farmName: 'Kaveri Delta Grains', location: 'Coimbatore, Tamil Nadu', certifications: [], avatarUrl: 'https://i.pravatar.cc/150?u=F003', joinDate: '2023-01-10' },
];

export const products: Product[] = [
  // FIX: Added embedded farmer object to each product to satisfy the 'Product' type.
  { id: 'P005', name: 'Premium Organic Finger Millet', milletType: 'Finger', price: 125, originalPrice: 140, farmerId: 'F001', imageUrl: 'https://images.unsplash.com/photo-1627482274432-625427b0394d?q=80&w=800&auto=format&fit=crop', description: 'Rich in calcium and fiber, great for making porridge, dosas, and healthy snacks.', rating: 4.8, stock: 500, tags: ['Organic', 'Featured'], location: 'Mysore, Karnataka', reviews: 62, traceabilityId: 'TRACE-9I0J', status: 'Active', farmer: farmers[0] },
  { id: 'P002', name: 'Fresh Pearl Millet Bulk Pack', milletType: 'Pearl', price: 78, originalPrice: 85, farmerId: 'F002', imageUrl: 'https://images.unsplash.com/photo-1597401574348-54042551a3f0?q=80&w=800&auto=format&fit=crop', description: 'High in iron and protein, perfect for making flatbreads and porridge.', rating: 4.6, stock: 1000, tags: ['Natural'], location: 'Jodhpur, Rajasthan', reviews: 32, traceabilityId: 'TRACE-3C4D', status: 'Active', farmer: farmers[1] },
  { id: 'P001', name: 'Value-Added Foxtail Millet Flour', milletType: 'Foxtail', price: 110, farmerId: 'F003', imageUrl: 'https://images.unsplash.com/photo-1607698054203-05f09e33c4fd?q=80&w=800&auto=format&fit=crop', description: 'Nutrient-rich and gluten-free Foxtail millet, processed into fine flour.', rating: 4.7, stock: 200, tags: ['Processed'], location: 'Coimbatore, Tamil Nadu', reviews: 45, traceabilityId: 'TRACE-1A2B', status: 'Active', farmer: farmers[2] },
  { id: 'P006', name: 'Traditional Barnyard Millet', milletType: 'Barnyard', price: 100, farmerId: 'F003', imageUrl: 'https://images.unsplash.com/photo-1600721391689-2564bb805459?q=80&w=800&auto=format&fit=crop', description: 'Low glycemic index millet, suitable for all age groups. Easy to cook and digest.', rating: 4.7, stock: 80, tags: ['Natural'], location: 'Thanjavur, TN', reviews: 19, traceabilityId: 'TRACE-1K2L', status: 'Active', farmer: farmers[2] },
  { id: 'P003', name: 'Premium Little Millet', milletType: 'Little', price: 90, farmerId: 'F001', imageUrl: 'https://images.unsplash.com/photo-1615807713086-bfc497584513?q=80&w=800&auto=format&fit=crop', description: 'A versatile and quick-cooking millet, perfect for upma, pulao, and other savory dishes.', rating: 4.3, stock: 120, tags: ['Natural'], location: 'Anantapur, AP', reviews: 28, traceabilityId: 'TRACE-5E6F', status: 'Active', farmer: farmers[0] },
  { id: 'P004', name: 'Gluten-Free Sorghum (Jowar)', milletType: 'Sorghum', price: 75, originalPrice: 80, farmerId: 'F001', imageUrl: 'https://images.unsplash.com/photo-1601849226903-a2390f74a85a?q=80&w=800&auto=format&fit=crop', description: 'A versatile gluten-free grain, excellent for rotis and as a rice substitute.', rating: 4.7, stock: 180, tags: ['Organic'], location: 'Anantapur, AP', reviews: 51, traceabilityId: 'TRACE-7G8H', status: 'Active', farmer: farmers[0] },
  { id: 'P007', name: 'Value-Added Proso Millet Flour', milletType: 'Proso', price: 110, farmerId: 'F001', imageUrl: 'https://images.unsplash.com/photo-1508210249237-2d0d34468a35?q=80&w=800&auto=format&fit=crop', description: 'High-protein Proso millet, perfect for salads and side dishes.', rating: 4.4, stock: 90, tags: ['Processed'], location: 'Pune, Maharashtra', reviews: 12, traceabilityId: 'TRACE-3M4N', status: 'Active', farmer: farmers[0] },
  { id: 'P008', name: 'Kodo Millet', milletType: 'Kodo', price: 105, farmerId: 'F002', imageUrl: 'https://plus.unsplash.com/premium_photo-1694539152223-7080f836c642?q=80&w=800&auto=format&fit=crop', description: 'Digestible and rich in antioxidants, Kodo millet is a great addition to a healthy diet.', rating: 0, stock: 110, tags: ['Natural'], location: 'Raichur, KA', reviews: 0, traceabilityId: 'TRACE-5P6Q', status: 'Pending Approval', farmer: farmers[1] },
];

export const allUsers: User[] = [
  { id: 'U001', name: 'Priya Sharma', email: 'priya@example.com', role: UserRole.Buyer, avatarUrl: 'https://i.pravatar.cc/150?u=U001' },
  { id: 'U002', name: 'Arun Verma', email: 'arun@example.com', role: UserRole.Buyer, avatarUrl: 'https://i.pravatar.cc/150?u=U002' },
  { id: 'U003', name: 'Meena Iyer', email: 'meena@example.com', role: UserRole.Buyer, avatarUrl: 'https://i.pravatar.cc/150?u=U003' },
  { id: 'U004', name: 'Sanjay Patel', email: 'sanjay@example.com', role: UserRole.Buyer, avatarUrl: 'https://i.pravatar.cc/150?u=U004' },
  { id: 'F001', name: 'Rajesh Kumar', email: 'ravi@example.com', role: UserRole.Farmer, avatarUrl: 'https://i.pravatar.cc/150?u=F001' },
  { id: 'F002', name: 'Sunita Devi', email: 'sunita@example.com', role: UserRole.Farmer, avatarUrl: 'https://i.pravatar.cc/150?u=F002' },
  { id: 'F003', name: 'Murugan Farmers Group', email: 'muthu@example.com', role: UserRole.Farmer, avatarUrl: 'https://i.pravatar.cc/150?u=F003' },
  { id: 'A001', name: 'Admin User', email: 'admin@millet.com', role: UserRole.Admin, avatarUrl: 'https://i.pravatar.cc/150?u=A001' },
];

export const users: { [key in UserRole]: User } = {
  [UserRole.Buyer]: allUsers.find(u => u.id === 'U001')!,
  [UserRole.Farmer]: allUsers.find(u => u.id === 'F001')!,
  [UserRole.Admin]: allUsers.find(u => u.id === 'A001')!,
};

export const orders: Order[] = [
  // FIX: Added embedded product and buyer objects to each order to satisfy the 'Order' type.
  { id: 'O001', productId: 'P001', buyerId: 'U001', quantity: 2, totalPrice: 240, orderDate: '2023-10-25', status: 'Delivered', product: products.find(p => p.id === 'P001')!, buyer: allUsers.find(u => u.id === 'U001')! },
  { id: 'O002', productId: 'P005', buyerId: 'U001', quantity: 5, totalPrice: 550, orderDate: '2023-10-28', status: 'Shipped', product: products.find(p => p.id === 'P005')!, buyer: allUsers.find(u => u.id === 'U001')! },
  { id: 'O003', productId: 'P002', buyerId: 'U002', quantity: 3, totalPrice: 240, orderDate: '2023-11-01', status: 'Processing', product: products.find(p => p.id === 'P002')!, buyer: allUsers.find(u => u.id === 'U002')! },
  { id: 'O004', productId: 'P004', buyerId: 'U003', quantity: 10, totalPrice: 750, orderDate: '2023-11-03', status: 'Delivered', product: products.find(p => p.id === 'P004')!, buyer: allUsers.find(u => u.id === 'U003')! },
  { id: 'O005', productId: 'P001', buyerId: 'U004', quantity: 1, totalPrice: 120, orderDate: '2023-11-05', status: 'Cancelled', product: products.find(p => p.id === 'P001')!, buyer: allUsers.find(u => u.id === 'U004')! },
  { id: 'O006', productId: 'P003', buyerId: 'U002', quantity: 4, totalPrice: 380, orderDate: '2023-11-06', status: 'Shipped', product: products.find(p => p.id === 'P003')!, buyer: allUsers.find(u => u.id === 'U002')! },
];

export const articles: Article[] = [
    { id: 'A01', title: 'The Health Benefits of Millets', author: 'Dr. Anita Desai', publishDate: '2023-09-15', imageUrl: 'https://picsum.photos/seed/article1/400/250', excerpt: 'Discover why millets are considered superfoods and how they can improve your health.', content: 'Full article content here...' },
    { id: 'A02', title: 'Cooking with Millets: A Beginner\'s Guide', author: 'Chef Vikram Singh', publishDate: '2023-09-20', imageUrl: 'https://picsum.photos/seed/article2/400/250', excerpt: 'Learn simple and delicious recipes to incorporate millets into your daily meals.', content: 'Full article content here...' },
    { id: 'A03', title: 'Sustainable Farming: The Millet Revolution', author: 'Eco Warriors Foundation', publishDate: '2023-10-05', imageUrl: 'https://picsum.photos/seed/article3/400/250', excerpt: 'How millet cultivation helps in conserving water and promoting biodiversity.', content: 'Full article content here...' },
];

export const reviews: Review[] = [
  // FIX: Added embedded user object to each review to satisfy the 'Review' type.
  { id: 'R001', productId: 'P001', userId: 'U001', rating: 5, comment: 'Absolutely fantastic quality! The millet was clean and cooked perfectly. Will definitely buy again.', date: '2023-11-05', user: allUsers.find(u => u.id === 'U001')! },
  { id: 'R002', productId: 'P001', userId: 'U002', rating: 4, comment: 'Very good product. Packaging was secure and delivery was prompt.', date: '2023-11-02', user: allUsers.find(u => u.id === 'U002')! },
  { id: 'R003', productId: 'P005', userId: 'U001', rating: 5, comment: 'Ragi is of premium quality. Made the best dosas. Highly recommended!', date: '2023-10-30', user: allUsers.find(u => u.id === 'U001')! },
  { id: 'R004', productId: 'P002', userId: 'U002', rating: 4, comment: 'Good quality Bajra. A staple in our kitchen now.', date: '2023-11-10', user: allUsers.find(u => u.id === 'U002')! },
  { id: 'R005', productId: 'P005', userId: 'U002', rating: 5, comment: 'My kids love the ragi porridge I make with this. Excellent!', date: '2023-11-11', user: allUsers.find(u => u.id === 'U002')! },
];