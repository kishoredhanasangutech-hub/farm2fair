
import React, { useMemo, useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { UserRole, Product, Order } from '../types';
import { getFarmerDashboardData, getBuyerDashboardData } from '../lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import SalesChart from '../components/SalesChart';
import { generateForecastData, generateProductForecast } from '../lib/forecasting';
import { PlusIcon } from '../components/icons';

const FarmerDashboard = () => {
  const { currentUser } = useAuth();
  const [data, setData] = useState<{ products: Product[], orders: Order[], stats: any } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!currentUser) return;
      setIsLoading(true);
      const farmerData = await getFarmerDashboardData(currentUser.id);
      setData(farmerData);
      setIsLoading(false);
    };
    fetchData();
  }, [currentUser]);

  const forecastData = useMemo(() => {
    if (!data?.products) return [];
    return generateForecastData(data.products);
  }, [data]);
  
  if (isLoading) return <div>Loading dashboard...</div>;
  if (!data) return <div>Could not load dashboard data.</div>;

  const { stats, products: farmerProducts } = data;

  return (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">Farmer Dashboard</h1>
            <Button><PlusIcon className="w-4 h-4 mr-2" />Add New Product</Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
                <CardHeader>
                    <CardTitle>Total Sales</CardTitle>
                    <CardDescription>Total revenue from delivered orders.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-3xl font-bold">₹{stats.totalSales.toLocaleString()}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Active Listings</CardTitle>
                    <CardDescription>Products currently available for sale.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-3xl font-bold">{stats.activeListings}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Pending Products</CardTitle>
                    <CardDescription>Products awaiting admin approval.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-3xl font-bold">{stats.pendingProducts}</p>
                </CardContent>
            </Card>
        </div>
        
        <SalesChart data={forecastData} />

        <Card>
            <CardHeader>
                <CardTitle>Your Products</CardTitle>
                <CardDescription>Manage your product listings and view AI-powered demand forecasts.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {farmerProducts.length > 0 ? farmerProducts.map(product => (
                        <div key={product.id} className="p-4 border rounded-lg flex flex-col md:flex-row items-start gap-4">
                            <img src={product.imageUrl} alt={product.name} className="w-full md:w-24 h-24 rounded-md object-cover" />
                            <div className="flex-grow">
                                <p className="font-semibold">{product.name}</p>
                                <p className="text-sm text-muted-foreground">Status: {product.status}</p>
                                <p className="text-sm text-muted-foreground">Price: ₹{product.price}/kg | Stock: {product.stock} kg</p>
                            </div>
                            <div className="w-full md:w-1/3 bg-muted/50 p-3 rounded-md text-sm">
                                <p className="font-semibold mb-1">💡 AI Demand Forecast</p>
                                <p className="text-muted-foreground">{generateProductForecast(product)}</p>
                            </div>
                        </div>
                    )) : (
                        <p className="text-muted-foreground text-center py-4">You have not listed any products yet.</p>
                    )}
                </div>
            </CardContent>
        </Card>
    </div>
  );
};

const BuyerDashboard = () => {
    const { currentUser } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (!currentUser) return;
            setIsLoading(true);
            const buyerOrders = await getBuyerDashboardData(currentUser.id);
            setOrders(buyerOrders);
            setIsLoading(false);
        };
        fetchData();
    }, [currentUser]);

    const getStatusChip = (status: Order['status']) => {
        switch (status) {
            case 'Delivered': return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
            case 'Shipped': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300';
            case 'Processing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
            case 'Cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
        }
    }

    if (isLoading) return <div>Loading your orders...</div>;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">My Dashboard</h1>
            <Card>
                <CardHeader>
                    <CardTitle>My Orders</CardTitle>
                    <CardDescription>Here's a list of your recent orders.</CardDescription>
                </CardHeader>
                <CardContent>
                    {orders.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                                    <tr>
                                        <th className="px-4 py-2">Order ID</th>
                                        <th className="px-4 py-2">Product</th>
                                        <th className="px-4 py-2">Date</th>
                                        <th className="px-4 py-2">Total</th>
                                        <th className="px-4 py-2">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map(order => (
                                        <tr key={order.id} className="border-b">
                                            <td className="px-4 py-3 font-mono text-xs">{order.id}</td>
                                            <td className="px-4 py-3">{order.product?.name || 'Unknown Product'} (x{order.quantity})</td>
                                            <td className="px-4 py-3">{order.orderDate}</td>
                                            <td className="px-4 py-3 font-semibold">₹{order.totalPrice.toFixed(2)}</td>
                                            <td className="px-4 py-3">
                                                <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusChip(order.status)}`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="text-center text-muted-foreground py-8">You haven't placed any orders yet.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};


const DashboardPage = () => {
  const { currentUser } = useAuth();
  const { role } = useParams<{ role: string }>();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  
  if (role !== currentUser.role) {
    return <Navigate to={`/dashboard/${currentUser.role}`} replace />;
  }

  switch (currentUser.role) {
    case UserRole.Farmer:
      return <FarmerDashboard />;
    case UserRole.Buyer:
      return <BuyerDashboard />;
    case UserRole.Admin:
      return <Navigate to="/dashboard/admin/overview" replace />;
    default:
      return <Navigate to="/" replace />;
  }
};

export default DashboardPage;
