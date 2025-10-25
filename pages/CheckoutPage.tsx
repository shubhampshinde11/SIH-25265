
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import MotionPage from '../components/MotionPage';
import { CheckCircle } from 'lucide-react';

const CheckoutPage: React.FC = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would involve payment gateway integration.
    setIsOrderPlaced(true);
    setTimeout(() => {
        clearCart();
        navigate('/dashboard');
    }, 3000);
  };

  if (isOrderPlaced) {
    return (
        <MotionPage className="text-center py-20 bg-white rounded-lg shadow-xl">
            <CheckCircle size={80} className="mx-auto text-brand-green animate-pulse" />
            <h1 className="mt-6 text-4xl font-bold text-brand-brown">Thank You!</h1>
            <p className="mt-2 text-xl text-gray-600">Your order has been placed successfully.</p>
            <p className="mt-1 text-gray-500">You will be redirected to your dashboard shortly.</p>
        </MotionPage>
    )
  }

  return (
    <MotionPage>
      <h1 className="text-4xl font-bold text-brand-brown mb-8">Checkout</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-6">Shipping & Payment</h2>
          <form onSubmit={handlePlaceOrder}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-medium mb-1">Full Name</label>
                <input type="text" className="w-full p-2 border border-gray-300 rounded" required />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Email Address</label>
                <input type="email" className="w-full p-2 border border-gray-300 rounded" required />
              </div>
              <div className="col-span-full">
                <label className="block text-gray-700 font-medium mb-1">Shipping Address</label>
                <input type="text" className="w-full p-2 border border-gray-300 rounded" required />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">City</label>
                <input type="text" className="w-full p-2 border border-gray-300 rounded" required />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Pincode</label>
                <input type="text" className="w-full p-2 border border-gray-300 rounded" required />
              </div>
            </div>
            <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Payment Method (Mock)</h3>
                <div className="space-y-3">
                    <label className="flex items-center p-4 border rounded-lg cursor-pointer has-[:checked]:bg-brand-green/10 has-[:checked]:border-brand-green">
                        <input type="radio" name="payment" className="form-radio text-brand-green" defaultChecked />
                        <span className="ml-3 font-medium">UPI / QR Code</span>
                    </label>
                    <label className="flex items-center p-4 border rounded-lg cursor-pointer has-[:checked]:bg-brand-green/10 has-[:checked]:border-brand-green">
                        <input type="radio" name="payment" className="form-radio text-brand-green" />
                        <span className="ml-3 font-medium">Credit/Debit Card</span>
                    </label>
                </div>
            </div>
            <button type="submit" className="w-full mt-8 bg-brand-green text-white py-3 rounded-full font-semibold hover:bg-brand-green-dark transition-colors text-lg">
                Place Order
            </button>
          </form>
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow sticky top-24">
            <h2 className="text-2xl font-semibold border-b pb-4">Your Order</h2>
            <div className="space-y-4 mt-4 max-h-64 overflow-y-auto">
              {cartItems.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-4">
                  <img src={product.imageUrl} alt={product.name} className="w-16 h-16 object-cover rounded" />
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-sm text-gray-500">Qty: {quantity}</p>
                  </div>
                  <p className="ml-auto font-medium">₹{(product.pricePerKg * quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="border-t my-4"></div>
            <div className="flex justify-between items-center font-bold text-xl">
              <p>Total</p>
              <p>₹{cartTotal.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>
    </MotionPage>
  );
};

export default CheckoutPage;
