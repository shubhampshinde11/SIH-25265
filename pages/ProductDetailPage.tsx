
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '../constants';
import { Star, Minus, Plus, ShoppingCart, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import MotionPage from '../components/MotionPage';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const reviews = MOCK_REVIEWS.filter(r => r.productId === id);

  if (!product) {
    return <MotionPage className="text-center py-20 text-xl">Product not found.</MotionPage>;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <MotionPage>
      <div className="bg-white p-8 rounded-lg shadow-xl">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div>
            <img src={product.imageUrl} alt={product.name} className="w-full h-auto object-cover rounded-lg shadow-md" />
          </div>

          {/* Product Details */}
          <div>
            <p className="text-gray-500 font-medium">{product.sellerName} ({product.sellerType})</p>
            <h1 className="text-4xl font-bold text-brand-brown mt-2">{product.name}</h1>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-1 text-brand-yellow">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill={i < Math.round(product.rating) ? 'currentColor' : 'none'} stroke="currentColor" />
                ))}
              </div>
              <span className="text-gray-600">({product.reviewsCount} reviews)</span>
            </div>
            
            <p className="text-lg text-gray-700 mt-6">{product.description}</p>
            
            <div className="mt-6">
              <h3 className="font-semibold text-brand-brown">Certifications:</h3>
              <div className="flex flex-wrap gap-3 mt-2">
                {product.certifications.length > 0 ? product.certifications.map(cert => (
                  <span key={cert} className="flex items-center gap-1 bg-brand-green/10 text-brand-green-dark px-3 py-1 rounded-full text-sm font-medium">
                    <ShieldCheck size={16} /> {cert}
                  </span>
                )) : <span className="text-gray-500">None</span>}
              </div>
            </div>

            <div className="my-8 border-t border-gray-200"></div>

            <p className="text-4xl font-bold text-brand-green-dark">₹{product.pricePerKg}<span className="text-lg font-normal text-gray-500">/kg</span></p>
            
            <div className="flex items-center gap-4 mt-6">
              <div className="flex items-center border border-gray-300 rounded-full">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-3 text-gray-600 hover:text-brand-green"><Minus size={16}/></button>
                <span className="px-4 font-semibold text-lg">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="p-3 text-gray-600 hover:text-brand-green"><Plus size={16}/></button>
              </div>
              <button onClick={handleAddToCart} className="flex-grow flex items-center justify-center gap-2 bg-brand-green text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-green-dark transition-colors text-lg">
                <ShoppingCart size={20}/> Add to Cart
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16 border-t pt-8">
            <h2 className="text-3xl font-bold text-brand-brown mb-6">Customer Reviews</h2>
            <div className="space-y-6">
                {reviews.length > 0 ? reviews.map(review => (
                    <div key={review.id} className="border-b pb-4">
                        <div className="flex items-center mb-1">
                            <div className="flex items-center gap-1 text-brand-yellow">
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < review.rating ? 'currentColor' : 'none'} stroke="currentColor"/>)}
                            </div>
                            <p className="ml-3 font-semibold">{review.userName}</p>
                        </div>
                        <p className="text-gray-600">{review.comment}</p>
                        <p className="text-xs text-gray-400 mt-2">{review.date}</p>
                    </div>
                )) : <p className="text-gray-600">No reviews yet for this product.</p>}
            </div>
        </div>
      </div>
    </MotionPage>
  );
};

export default ProductDetailPage;
