

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../../components/ui/Card';
import { getAllOrders } from '../../lib/api';
import { Order } from '../../types';

const AdminOrdersPage = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            setIsLoading(true);
            const ordersData = await getAllOrders();
            setOrders(ordersData);
            setIsLoading(false);
        };
        fetchOrders();
    }, []);

    const getStatusChip = (status: Order['status']) => {
        switch (status) {
            case 'Delivered': return 'bg-green-100 text-green-800';
            case 'Shipped': return 'bg-blue-100 text-blue-800';
            case 'Processing': return 'bg-yellow-100 text-yellow-800';
            case 'Cancelled': return 'bg-red-100 text-red-800';
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>All Orders</CardTitle>
                <CardDescription>Monitor and manage all transactions on the platform.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? <p>Loading orders...</p> : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left whitespace-nowrap">
                            <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                                <tr>
                                    <th className="px-6 py-3">Order ID</th>
                                    <th className="px-6 py-3">Product</th>
                                    <th className="px-6 py-3">Buyer</th>
                                    <th className="px-6 py-3">Date</th>
                                    <th className="px-6 py-3">Total</th>
                                    <th className="px-6 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(order => {
                                    const { product, buyer } = order;
                                    return (
                                        <tr key={order.id} className="border-b">
                                            <td className="px-6 py-4 font-mono text-xs">{order.id}</td>
                                            <td className="px-6 py-4">{product?.name} (x{order.quantity})</td>
                                            <td className="px-6 py-4">{buyer?.name}</td>
                                            <td className="px-6 py-4">{order.orderDate}</td>
                                            <td className="px-6 py-4 font-semibold">₹{order.totalPrice.toFixed(2)}</td>
                                            <td className="px-6 py-4">
                                                <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusChip(order.status)}`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

export default AdminOrdersPage;
