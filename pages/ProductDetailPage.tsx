
import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById, getReviewsByProductId, createReview } from '../lib/api';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/Button';
import { QrCodeIcon, LeafIcon, CheckCircleIcon } from '../components/icons';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import NotFoundPage from './NotFoundPage';
import StarRating from '../components/StarRating';
import { Textarea } from '../components/ui/Textarea';
import { Review, Product } from '../types';

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { currentUser } = useAuth();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [quantity, setQuantity] = useState(1);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');

  const fetchProductData = useCallback(async () => {
    if (!id) return;
    try {
      setIsLoading(true);
      const [productData, reviewsData] = await Promise.all([
        getProductById(id),
        getReviewsByProductId(id)
      ]);

      if (productData) {
        setProduct(productData);
        setReviews(reviewsData);
      } else {
        setError('Product not found.');
      }
    } catch (err) {
      setError('Failed to fetch product details.');
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProductData();
  }, [fetchProductData]);

  const handleAddToCart = () => {
    alert(`${quantity} of ${product!.name} added to cart!`);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
        alert('You must be logged in to leave a review.');
        return;
    }
    if (newComment.trim() === '' || !product) {
        return;
    }
    try {
        const newReview = await createReview(product.id, currentUser.id, newRating, newComment);
        setReviews(prev => [newReview, ...prev]);
        setNewRating(5);
        setNewComment('');
        alert('Thank you for your review!');
    } catch (err) {
        alert('Failed to submit review. Please try again.');
    }
  };

  if (isLoading) return <div className="text-center py-20">Loading product...</div>;
  if (error) return <div className="text-center py-20 text-destructive">{error}</div>;
  if (!product) return <NotFoundPage />;

  const { farmer } = product;
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0 ? reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews : 0;

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* Product Image */}
        <div>
          <img src={product.imageUrl} alt={product.name} className="w-full rounded-lg shadow-lg aspect-square object-cover" />
        </div>

        {/* Product Details */}
        <div className="flex flex-col">
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight mb-2">{product.name}</h1>
          {product.tags.includes('Organic') && <div className="flex items-center text-primary text-sm font-semibold mb-4">
              <LeafIcon className="w-4 h-4 mr-1"/> Certified Organic
          </div>}
          <div className="flex items-center flex-wrap gap-x-4 gap-y-2 mb-4">
              <StarRating rating={averageRating} />
              <span className="text-muted-foreground text-sm">{averageRating.toFixed(1)} out of 5</span>
              <span className="text-muted-foreground text-sm">({totalReviews} reviews)</span>
          </div>
          <p className="text-3xl font-bold mb-4">₹{product.price.toFixed(2)} / kg</p>
          <p className="text-muted-foreground mb-6">{product.description}</p>
          
          <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border rounded-md">
                  <Button variant="ghost" size="icon" onClick={() => setQuantity(q => Math.max(1, q-1))}>-</Button>
                  <span className="w-12 text-center">{quantity}</span>
                  <Button variant="ghost" size="icon" onClick={() => setQuantity(q => q+1)}>+</Button>
              </div>
              <Button size="lg" className="flex-1" onClick={handleAddToCart}>Add to Cart</Button>
          </div>
          
          <div className="space-y-6 mt-auto">
              {farmer && (
                  <Card>
                      <CardHeader>
                          <CardTitle className="text-lg">Sold by</CardTitle>
                      </CardHeader>
                      <CardContent className="flex items-center gap-4">
                          <img src={farmer.avatarUrl} alt={farmer.name} className="w-16 h-16 rounded-full" />
                          <div>
                              <p className="font-bold">{farmer.name}</p>
                              <p className="text-sm text-muted-foreground">{farmer.farmName}, {farmer.location}</p>
                              {farmer.certifications.map(cert => (
                                  <p key={cert} className="text-xs text-primary flex items-center mt-1"><CheckCircleIcon className="w-3 h-3 mr-1"/> {cert}</p>
                              ))}
                          </div>
                      </CardContent>
                  </Card>
              )}
              <Card>
                  <CardHeader>
                      <CardTitle className="text-lg">Product Traceability</CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center gap-4">
                      <QrCodeIcon className="w-16 h-16 text-muted-foreground" />
                      <div>
                          <p className="font-semibold">Trace ID: {product.traceabilityId}</p>
                          <p className="text-sm text-muted-foreground">Scan the code to learn about this product's journey from farm to your table.</p>
                      </div>
                  </CardContent>
              </Card>
          </div>
        </div>
      </div>
      
      {/* Reviews Section */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight mb-6">Customer Reviews</h2>
        <Card className="mb-8">
            <CardHeader>
                <CardTitle>Leave a Review</CardTitle>
                <CardDescription>Share your thoughts with other customers</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div>
                        <label className="font-medium text-sm mb-2 block">Your Rating</label>
                        <StarRating rating={newRating} setRating={setNewRating} />
                    </div>
                    <div>
                        <label htmlFor="comment" className="font-medium text-sm mb-2 block">Your Comment</label>
                        <Textarea
                            id="comment"
                            placeholder="What did you like or dislike?"
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            rows={4}
                        />
                    </div>
                    <Button type="submit">Submit Review</Button>
                </form>
            </CardContent>
        </Card>

        <div className="space-y-6">
            {reviews.length > 0 ? (
                reviews.map(review => {
                    const { user } = review;
                    return (
                        <div key={review.id} className="flex gap-4 border-b pb-6 last:border-b-0 last:pb-0">
                            <img src={user?.avatarUrl} alt={user?.name} className="w-12 h-12 rounded-full" />
                            <div className="flex-1">
                                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                                    <div>
                                        <p className="font-semibold">{user?.name}</p>
                                        <p className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString()}</p>
                                    </div>
                                    <StarRating rating={review.rating} className="mt-2 sm:mt-0" />
                                </div>
                                <p className="text-sm mt-2 text-muted-foreground">{review.comment}</p>
                            </div>
                        </div>
                    );
                })
            ) : (
                <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
            )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
