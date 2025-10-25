
import React, { useState, useMemo } from 'react';
import { MOCK_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Search, ListFilter } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import MotionPage from '../components/MotionPage';

const MarketplacePage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sellerTypeFilter, setSellerTypeFilter] = useState('All');

  const sellerTypes = ['All', 'Farmer', 'FPO', 'SHG', 'Startup', 'Processor'];

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            product.variety.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSellerType = sellerTypeFilter === 'All' || product.sellerType === sellerTypeFilter;
      return matchesSearch && matchesSellerType;
    });
  }, [searchTerm, sellerTypeFilter]);

  return (
    <MotionPage className="min-h-screen">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-brand-brown">Millet Marketplace</h1>
        <p className="mt-2 text-lg text-gray-600">Discover the best millet products from across the nation.</p>
      </div>

      {/* Filters and Search */}
      <div className="sticky top-20 bg-brand-cream/80 backdrop-blur-md z-40 py-4 mb-8 rounded-lg shadow">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-grow w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search for millets, flour, snacks..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-brand-green focus:border-transparent transition"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <ListFilter className="text-gray-600" />
            <select
              className="w-full md:w-auto px-4 py-3 border border-gray-300 rounded-full bg-white focus:ring-2 focus:ring-brand-green focus:border-transparent transition"
              value={sellerTypeFilter}
              onChange={(e) => setSellerTypeFilter(e.target.value)}
            >
              {sellerTypes.map(type => (
                <option key={type} value={type}>{type === 'All' ? 'All Seller Types' : type}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <AnimatePresence>
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full text-center py-16">
              <p className="text-xl text-gray-600">No products found. Try adjusting your search or filters.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </MotionPage>
  );
};

export default MarketplacePage;
