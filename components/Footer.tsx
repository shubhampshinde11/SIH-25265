
import React from 'react';
import { Link } from 'react-router-dom';
import { Wheat } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-brown text-brand-cream/90">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-white">
              <Wheat size={32} />
              <span>Shree Anna</span>
            </Link>
            <p className="mt-4 text-sm">Connecting the millet value chain for a healthier India.</p>
            <p className="mt-2 text-xs">&copy; {new Date().getFullYear()} Ministry of Agriculture & Farmers Welfare</p>
          </div>
          <div>
            <h3 className="font-semibold text-white tracking-wider">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/marketplace" className="hover:text-brand-yellow">Marketplace</Link></li>
              <li><Link to="/schemes" className="hover:text-brand-yellow">Government Schemes</Link></li>
              <li><Link to="/recipes" className="hover:text-brand-yellow">Recipes & Blogs</Link></li>
              <li><Link to="/dashboard" className="hover:text-brand-yellow">My Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white tracking-wider">Support</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="hover:text-brand-yellow">Contact Us</a></li>
              <li><a href="#" className="hover:text-brand-yellow">FAQ</a></li>
              <li><a href="#" className="hover:text-brand-yellow">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-yellow">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white tracking-wider">Get in Touch</h3>
            <p className="mt-4">Department of Agriculture & Farmers Welfare, Krishi Bhavan, New Delhi</p>
            <p>Email: contact@moafw.gov.in</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
