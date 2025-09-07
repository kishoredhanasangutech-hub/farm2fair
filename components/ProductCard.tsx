

import React from 'react';
import { Product } from '../types';
import { Button } from './ui/Button';
import { Card, CardContent, CardFooter } from './ui/Card';
import { MapPinIcon, StarIcon, PackageIcon, ShoppingCartIcon, MessageSquareIcon, UsersIcon } from './icons';

interface ProductCardProps {
  product: Product;
}

const Tags = ({ tags }: { tags: Product['tags'] }) => {
    if (!tags || tags.length === 0) return null;
    const tagColors: { [key: string]: string } = {
        Organic: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        Natural: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
        Processed: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300',
        Featured: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
    }
    return (
        <div className="absolute top-2 right-2 flex flex-col items-end gap-1.5">
            {tags.slice(0, 2).map(tag => (
                <span key={tag} className={`text-xs font-semibold px-2 py-0.5 rounded-md ${tagColors[tag] || 'bg-gray-200'}`}>
                    {tag}
                </span>
            ))}
        </div>
    )
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { farmer } = product;
  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl border rounded-xl group">
      <div className="relative overflow-hidden">
        <img src={product.imageUrl || 'https://placehold.co/400x300?text=Millet'} alt={product.name} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" />
        <Tags tags={product.tags} />
      </div>

      <CardContent className="flex-grow p-4 space-y-3">
        <div className="flex justify-between items-start gap-2">
            <h3 className="font-bold text-base leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
            {product.rating > 0 && (
                <div className="flex items-center gap-1 text-sm font-bold text-amber-500 shrink-0">
                    <StarIcon className="w-4 h-4" />
                    <span>{product.rating.toFixed(1)}</span>
                </div>
            )}
        </div>
        
        <div className="space-y-1.5 text-xs text-muted-foreground">
            {farmer && (
                <div className="flex items-center gap-2">
                    <UsersIcon className="w-4 h-4 shrink-0" />
                    <span>{farmer.name}</span>
                </div>
            )}
            <div className="flex items-center gap-2">
                <MapPinIcon className="w-4 h-4 shrink-0" />
                <span>{product.location}</span>
            </div>
            <div className="flex items-center gap-2">
                <PackageIcon className="w-4 h-4 shrink-0" />
                <span>{product.stock} kg available</span>
            </div>
        </div>

        <div className="flex items-end gap-2 pt-2">
            <p className="text-2xl font-extrabold text-foreground">₹{product.price}</p>
            <p className="text-sm text-muted-foreground self-end mb-0.5">per kg</p>
            {product.originalPrice && discount > 0 && (
                 <div className="flex items-baseline gap-1.5 ml-auto">
                    <p className="text-sm text-muted-foreground line-through">₹{product.originalPrice}</p>
                    <p className="text-sm font-bold text-destructive">{discount}% off</p>
                 </div>
            )}
        </div>

      </CardContent>

      <CardFooter className="p-4 pt-0 grid grid-cols-2 gap-3">
        <Button variant="outline" className="w-full" onClick={() => alert(`Contacting ${farmer?.name}...`)}>
            <MessageSquareIcon className="w-4 h-4 mr-2" />
            Contact
        </Button>
        <Button className="w-full" onClick={() => alert(`${product.name} added to cart!`)}>
            <ShoppingCartIcon className="w-4 h-4 mr-2"/>
            Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
