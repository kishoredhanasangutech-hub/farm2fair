
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../../components/ui/Card';
import { getAllProducts, updateProductStatus } from '../../lib/api';
import { Product } from '../../types';
import { Button } from '../../components/ui/Button';

const AdminProductsPage = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            setIsLoading(true);
            const productsData = await getAllProducts();
            setProducts(productsData);
            setIsLoading(false);
        };
        fetchProducts();
    }, []);

    const handleStatusUpdate = async (productId: string, status: Product['status']) => {
        // Optimistic UI update
        const originalProducts = [...products];
        setProducts(prevProducts => prevProducts.map(p => p.id === productId ? { ...p, status } : p));

        try {
            await updateProductStatus(productId, status);
        } catch (error) {
            alert(`Failed to update product status. Reverting.`);
            setProducts(originalProducts); // Revert on error
        }
    };

    const getStatusChip = (status: Product['status']) => {
        switch (status) {
            case 'Active': return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
            case 'Pending Approval': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
            case 'Rejected': return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Product Management</CardTitle>
                <CardDescription>Approve, reject, or edit product listings.</CardDescription>
            </CardHeader>
            <CardContent>
                 {isLoading ? <p>Loading products...</p> : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left whitespace-nowrap">
                            <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                                <tr>
                                    <th className="px-6 py-3">Product</th>
                                    <th className="px-6 py-3">Farmer</th>
                                    <th className="px-6 py-3">Price</th>
                                    <th className="px-6 py-3">Stock (kg)</th>
                                    <th className="px-6 py-3">Status</th>
                                    <th className="px-6 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(product => {
                                    const { farmer } = product;
                                    return (
                                        <tr key={product.id} className="border-b">
                                            <td className="px-6 py-4 flex items-center gap-3">
                                                <img src={product.imageUrl} alt={product.name} className="w-12 h-12 rounded-md object-cover" />
                                                <div>
                                                    <p className="font-medium whitespace-normal">{product.name}</p>
                                                    <p className="text-xs text-muted-foreground">{product.milletType} Millet</p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">{farmer?.name || 'N/A'}</td>
                                            <td className="px-6 py-4 font-semibold">₹{product.price.toFixed(2)}</td>
                                            <td className="px-6 py-4">{product.stock}</td>
                                            <td className="px-6 py-4">
                                                <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusChip(product.status)}`}>
                                                    {product.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-2">
                                                    {product.status === 'Pending Approval' && (
                                                        <>
                                                            <Button variant="outline" size="sm" className="bg-green-50 hover:bg-green-100 text-green-700 border-green-200" onClick={() => handleStatusUpdate(product.id, 'Active')}>Approve</Button>
                                                            <Button variant="outline" size="sm" className="bg-red-50 hover:bg-red-100 text-red-700 border-red-200" onClick={() => handleStatusUpdate(product.id, 'Rejected')}>Reject</Button>
                                                        </>
                                                    )}
                                                    {product.status === 'Active' && <Button variant="outline" size="sm">Edit</Button>}
                                                </div>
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

export default AdminProductsPage;
