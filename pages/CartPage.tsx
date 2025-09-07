
import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { getCartItems } from '../lib/api';
import { useAuth } from '../contexts/AuthContext';
import { CartItem } from '../types';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/ui/Card';
import { PlusIcon, MinusIcon, Trash2Icon } from '../components/icons';

const CartPage = () => {
  const { currentUser } = useAuth();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCart = async () => {
        if (!currentUser) {
            setIsLoading(false);
            return;
        }
        setIsLoading(true);
        const items = await getCartItems(currentUser.id);
        setCartItems(items);
        setIsLoading(false);
    };
    fetchCart();
  }, [currentUser]);

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    // In a real app, this would call an API: api.updateCartItem(productId, newQuantity)
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item =>
      item.product.id === productId ? { ...item, quantity: newQuantity } : item
    ));
    alert('Cart updated!');
  };

  const handleRemoveItem = (productId: string) => {
    // In a real app, this would call an API: api.removeCartItem(productId)
    setCartItems(cartItems.filter(item => item.product.id !== productId));
    alert('Item removed from cart!');
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + tax;

  if (isLoading) {
    return <div className="text-center py-20">Loading your cart...</div>;
  }
  
  if (!currentUser) {
    return (
        <div className="text-center py-20">
            <h1 className="text-3xl font-bold mb-2">Please Log In</h1>
            <p className="text-muted-foreground mb-6">You need to be logged in to view your cart.</p>
            <NavLink to="/login">
                <Button>Login</Button>
            </NavLink>
        </div>
    );
  }

  if (cartItems.length === 0) {
    return (
        <div className="text-center py-20">
            <h1 className="text-3xl font-bold mb-2">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-6">Looks like you haven't added anything to your cart yet.</p>
            <NavLink to="/marketplace">
                <Button>Start Shopping</Button>
            </NavLink>
        </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
            <h1 className="text-3xl font-bold">Shopping Cart</h1>
            {cartItems.map(({ product, quantity }) => (
                <Card key={product.id}>
                    <CardContent className="flex items-center gap-4 p-4">
                        <img src={product.imageUrl} alt={product.name} className="w-24 h-24 rounded-md object-cover" />
                        <div className="flex-grow">
                            <h2 className="font-semibold">{product.name}</h2>
                            <p className="text-sm text-muted-foreground">₹{product.price.toFixed(2)} per kg</p>
                        </div>
                        <div className="flex items-center border rounded-md">
                            <Button variant="ghost" size="icon" onClick={() => handleQuantityChange(product.id, quantity - 1)}><MinusIcon className="h-4 w-4" /></Button>
                            <span className="w-12 text-center">{quantity}</span>
                            <Button variant="ghost" size="icon" onClick={() => handleQuantityChange(product.id, quantity + 1)}><PlusIcon className="h-4 w-4" /></Button>
                        </div>
                        <p className="font-semibold w-20 text-right">₹{(product.price * quantity).toFixed(2)}</p>
                        <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(product.id)}><Trash2Icon className="h-5 w-5 text-destructive" /></Button>
                    </CardContent>
                </Card>
            ))}
        </div>
        <div className="md:col-span-1">
            <Card className="sticky top-24">
                <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Taxes (5%)</span>
                        <span>₹{tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                        <span>Total</span>
                        <span>₹{total.toFixed(2)}</span>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" size="lg" onClick={() => alert('Proceeding to checkout!')}>Proceed to Checkout</Button>
                </CardFooter>
            </Card>
        </div>
    </div>
  );
};

export default CartPage;
