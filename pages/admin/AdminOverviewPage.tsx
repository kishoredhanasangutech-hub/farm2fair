
import React, { useMemo, useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../../components/ui/Card';
import { DollarSignIcon, UsersIcon, PackageIcon, CreditCardIcon } from '../../components/icons';
import { getAdminStats, getAllProducts } from '../../lib/api';
import SalesChart from '../../components/SalesChart';
import { generateForecastData } from '../../lib/forecasting';
import { Product } from '../../types';

const AdminOverviewPage = () => {
    const [stats, setStats] = useState<any>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            try {
                const [statsData, productsData] = await Promise.all([
                    getAdminStats(),
                    getAllProducts()
                ]);
                setStats(statsData);
                setProducts(productsData.filter(p => p.status === 'Active'));
            } catch (error) {
                console.error("Failed to fetch admin data", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    const allProductForecast = useMemo(() => generateForecastData(products), [products]);

    if (isLoading) return <div>Loading overview...</div>;
    if (!stats) return <div>Failed to load data.</div>;

    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSignIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₹{stats.totalRevenue.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground">+5.2% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                        <UsersIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+{stats.totalUsers}</div>
                        <p className="text-xs text-muted-foreground">+10 since last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Products</CardTitle>
                        <PackageIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.activeProducts}</div>
                        <p className="text-xs text-muted-foreground">+3 since last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                        <CreditCardIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.pendingProducts}</div>
                        <p className="text-xs text-muted-foreground">New products to review</p>
                    </CardContent>
                </Card>
            </div>
            <div>
                 <SalesChart data={allProductForecast} />
            </div>
        </div>
    );
};

export default AdminOverviewPage;
