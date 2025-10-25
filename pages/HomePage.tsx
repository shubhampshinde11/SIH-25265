
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Leaf, Users, ShieldCheck } from 'lucide-react';
import MotionPage from '../components/MotionPage';

const HomePage: React.FC = () => {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 4);

  return (
    <MotionPage>
      {/* Hero Section */}
      <section className="relative bg-white rounded-lg shadow-xl overflow-hidden mb-16">
        <div className="absolute inset-0">
          <img src="https://picsum.photos/seed/hero/1600/600" alt="Millet farm" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-brand-green/70"></div>
        </div>
        <div className="relative container mx-auto px-6 py-24 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">Welcome to Shree Anna</h1>
          <p className="mt-4 text-xl md:text-2xl max-w-3xl mx-auto">The National Digital Platform for the Millets Value Chain</p>
          <p className="mt-2 text-lg max-w-2xl mx-auto">Connecting Farmers, Producers, and Consumers for a Sustainable Future.</p>
          <Link to="/marketplace" className="mt-8 inline-block bg-brand-yellow text-brand-brown px-10 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-colors transform hover:scale-105">
            Explore Marketplace <ArrowRight className="inline ml-2" />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="my-16">
        <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-brand-brown">Why Choose Shree Anna?</h2>
            <p className="mt-2 text-lg text-gray-600">A trusted platform for quality, transparency, and growth.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-md border-t-4 border-brand-green">
                <Leaf className="mx-auto h-12 w-12 text-brand-green" />
                <h3 className="mt-4 text-xl font-semibold">Farm to Fork</h3>
                <p className="mt-2 text-gray-600">Directly connect with farmers and SHGs, ensuring fresh produce and fair prices.</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md border-t-4 border-brand-yellow">
                <Users className="mx-auto h-12 w-12 text-brand-yellow" />
                <h3 className="mt-4 text-xl font-semibold">Empowering Communities</h3>
                <p className="mt-2 text-gray-600">Support local economies by purchasing from Farmer Producer Organizations and Self-Help Groups.</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md border-t-4 border-brand-brown">
                <ShieldCheck className="mx-auto h-12 w-12 text-brand-brown" />
                <h3 className="mt-4 text-xl font-semibold">Quality Assured</h3>
                <p className="mt-2 text-gray-600">Verified certifications and QR-code based traceability for complete peace of mind.</p>
            </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="my-16">
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-4xl font-bold text-brand-brown">Featured Products</h2>
            <Link to="/marketplace" className="text-brand-green font-semibold hover:text-brand-green-dark flex items-center gap-1">
                View All <ArrowRight size={20} />
            </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </MotionPage>
  );
};

export default HomePage;
