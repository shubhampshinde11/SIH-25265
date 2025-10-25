
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react';
import MotionPage from '../components/MotionPage';

const CartPage: React.FC = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();
  const navigate = useNavigate();

  return (
    <MotionPage>
      <h1 className="text-4xl font-bold text-brand-brown mb-8">Your Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-lg shadow">
          <ShoppingCart size={64} className="mx-auto text-gray-300" />
          <p className="mt-4 text-xl text-gray-600">Your cart is empty.</p>
          <Link to="/marketplace" className="mt-6 inline-block bg-brand-green text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-green-dark transition-colors">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow space-y-4">
            {cartItems.map(({ product, quantity }) => (
              <div key={product.id} className="flex flex-col sm:flex-row items-center gap-4 border-b pb-4 last:border-b-0">
                <img src={product.imageUrl} alt={product.name} className="w-24 h-24 object-cover rounded-md" />
                <div className="flex-grow">
                  <Link to={`/product/${product.id}`} className="font-semibold text-lg text-brand-brown hover:text-brand-green">{product.name}</Link>
                  <p className="text-gray-500 text-sm">₹{product.pricePerKg} / kg</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-300 rounded-full">
                    <button onClick={() => updateQuantity(product.id, quantity - 1)} className="p-2 text-gray-600"><Minus size={16}/></button>
                    <span className="px-3 font-semibold">{quantity}</span>
                    <button onClick={() => updateQuantity(product.id, quantity + 1)} className="p-2 text-gray-600"><Plus size={16}/></button>
                  </div>
                  <p className="font-bold w-20 text-right">₹{(product.pricePerKg * quantity).toFixed(2)}</p>
                  <button onClick={() => removeFromCart(product.id)} className="text-red-500 hover:text-red-700"><Trash2 size={20}/></button>
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow sticky top-24">
              <h2 className="text-2xl font-semibold border-b pb-4">Order Summary</h2>
              <div className="flex justify-between items-center mt-4">
                <p className="text-gray-600">Subtotal ({cartCount} items)</p>
                <p className="font-semibold">₹{cartTotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between items-center mt-2">
                <p className="text-gray-600">Shipping</p>
                <p className="font-semibold text-brand-green">FREE</p>
              </div>
              <div className="border-t my-4"></div>
              <div className="flex justify-between items-center font-bold text-xl">
                <p>Total</p>
                <p>₹{cartTotal.toFixed(2)}</p>
              </div>
              <button onClick={() => navigate('/checkout')} className="w-full mt-6 bg-brand-green text-white py-3 rounded-full font-semibold hover:bg-brand-green-dark transition-colors text-lg">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </MotionPage>
  );
};

export default CartPage;
