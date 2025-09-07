
import { products as mockProducts, farmers as mockFarmers, allUsers as mockUsers, orders as mockOrders, articles as mockArticles, reviews as mockReviews } from '../constants/data';
import { Product, Farmer, User, Order, Article, Review, CartItem } from '../types';

// Simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));


// --- MOCK DATABASE HELPERS ---
const getProductWithFarmer = (product: Product): Product => {
    const farmer = mockFarmers.find(f => f.id === product.farmerId);
    return { ...product, farmer: farmer! };
};

const getReviewWithUser = (review: Review): Review => {
    const user = mockUsers.find(u => u.id === review.userId);
    return { ...review, user: user! };
};

const getOrderWithDetails = (order: Order): Order => {
    const product = getProductWithFarmer(mockProducts.find(p => p.id === order.productId)!);
    const buyer = mockUsers.find(u => u.id === order.buyerId)!;
    return { ...order, product, buyer };
}


// --- API FUNCTIONS ---

// Auth
export const apiLogin = async (email: string, password?: string): Promise<User | null> => {
    await delay(500);
    const user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
        localStorage.setItem('authToken', user.id);
        return user;
    }
    return null;
};

export const apiGetMe = async (): Promise<User | null> => {
    await delay(300);
    const userId = localStorage.getItem('authToken');
    if (!userId) return null;
    return mockUsers.find(u => u.id === userId) || null;
};

export const apiLogout = async () => {
    await delay(300);
    localStorage.removeItem('authToken');
};


// Products
export const getProducts = async (): Promise<Product[]> => {
    await delay(800);
    return mockProducts
        .filter(p => p.status === 'Active')
        .map(getProductWithFarmer);
};

export const getProductById = async (id: string): Promise<Product | null> => {
    await delay(500);
    const product = mockProducts.find(p => p.id === id);
    return product ? getProductWithFarmer(product) : null;
};


// Reviews
export const getReviewsByProductId = async (productId: string): Promise<Review[]> => {
    await delay(600);
    return mockReviews
        .filter(r => r.productId === productId)
        .map(getReviewWithUser);
};

export const createReview = async (productId: string, userId: string, rating: number, comment: string): Promise<Review> => {
    await delay(700);
    const newReview: Review = {
        id: `R${Date.now()}`,
        productId,
        userId,
        rating,
        comment,
        date: new Date().toISOString().split('T')[0],
        user: mockUsers.find(u => u.id === userId)!
    };
    // In a real API, you would save this to the database.
    // Here we'll just return it.
    return newReview;
};

// Cart
export const getCartItems = async (userId: string): Promise<CartItem[]> => {
    await delay(400);
    // This is a mock cart. In a real app, this would come from a database.
    if (userId) {
       return [
            { product: getProductWithFarmer(mockProducts[0]), quantity: 2 },
            { product: getProductWithFarmer(mockProducts[2]), quantity: 1 },
        ];
    }
    return [];
};


// Community
export const getArticles = async(): Promise<Article[]> => {
    await delay(700);
    return mockArticles;
};


// Dashboards
export const getBuyerDashboardData = async (buyerId: string): Promise<Order[]> => {
    await delay(800);
    return mockOrders
        .filter(o => o.buyerId === buyerId)
        .map(getOrderWithDetails);
};

export const getFarmerDashboardData = async (farmerId: string) => {
    await delay(1000);
    const products = mockProducts.filter(p => p.farmerId === farmerId).map(getProductWithFarmer);
    const productIds = products.map(p => p.id);
    const orders = mockOrders.filter(o => productIds.includes(o.productId)).map(getOrderWithDetails);
    const stats = {
        totalSales: orders
            .filter(o => o.status === 'Delivered')
            .reduce((sum, order) => sum + order.totalPrice, 0),
        activeListings: products.filter(p => p.status === 'Active').length,
        pendingProducts: products.filter(p => p.status === 'Pending Approval').length,
    };
    return { products, orders, stats };
};

// Admin
export const getAdminStats = async () => {
    await delay(500);
    return {
        totalRevenue: mockOrders.reduce((sum, order) => sum + order.totalPrice, 0),
        totalUsers: mockUsers.length,
        activeProducts: mockProducts.filter(p => p.status === 'Active').length,
        pendingProducts: mockProducts.filter(p => p.status === 'Pending Approval').length,
    };
};

export const getAllUsers = async (): Promise<User[]> => {
    await delay(700);
    return mockUsers;
};

export const getAllProducts = async (): Promise<Product[]> => {
    await delay(900);
    return mockProducts.map(getProductWithFarmer);
};

export const updateProductStatus = async (productId: string, status: Product['status']): Promise<Product> => {
    await delay(500);
    const productIndex = mockProducts.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
        mockProducts[productIndex].status = status;
        return getProductWithFarmer(mockProducts[productIndex]);
    }
    throw new Error('Product not found');
};


export const getAllOrders = async (): Promise<Order[]> => {
    await delay(1000);
    return mockOrders.map(getOrderWithDetails);
}
