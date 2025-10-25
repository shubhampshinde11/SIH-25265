
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { Star, Tag, Thermometer } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200 group transform hover:-translate-y-1 transition-transform duration-300"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="overflow-hidden">
            <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>
        <div className="p-4">
          <p className="text-sm text-gray-500">{product.sellerName} ({product.sellerType})</p>
          <h3 className="text-lg font-semibold text-brand-brown mt-1 truncate">{product.name}</h3>
          <div className="flex items-center justify-between mt-3">
            <p className="text-xl font-bold text-brand-green-dark">₹{product.pricePerKg}<span className="text-sm font-normal text-gray-500">/kg</span></p>
            <div className="flex items-center gap-1 text-brand-yellow">
              <Star size={18} fill="currentColor" />
              <span className="font-semibold text-brand-brown">{product.rating}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
