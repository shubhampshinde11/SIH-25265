
import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User as UserIcon, LogOut, LayoutDashboard, Wheat } from 'lucide-react';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-lg font-medium transition-colors ${isActive ? 'text-brand-green-dark' : 'text-brand-brown hover:text-brand-green'}`;

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-brand-green-dark">
            <Wheat size={32} />
            <span>Shree Anna</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/marketplace" className={navLinkClass}>Marketplace</NavLink>
            <NavLink to="/schemes" className={navLinkClass}>Schemes</NavLink>
            <NavLink to="/recipes" className={navLinkClass}>Recipes</NavLink>
          </nav>
          <div className="flex items-center gap-6">
            <Link to="/cart" className="relative text-brand-brown hover:text-brand-green transition-colors">
              <ShoppingCart size={28} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-yellow text-brand-brown text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            {user ? (
              <div className="relative group">
                <button className="flex items-center gap-2 text-brand-brown hover:text-brand-green transition-colors">
                  <UserIcon size={28} />
                  <span className="hidden lg:inline">{user.name}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 invisible group-hover:visible">
                  <Link to={user.role === 'Admin' ? "/admin" : "/dashboard"} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2">
                    <LayoutDashboard size={16} /> Dashboard
                  </Link>
                  <button onClick={logout} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2">
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="bg-brand-green text-white px-6 py-2 rounded-full font-semibold hover:bg-brand-green-dark transition-colors text-lg">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
