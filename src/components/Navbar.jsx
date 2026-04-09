import React from 'react';
import { ShoppingCart, MapPin, User } from 'lucide-react';

const navItems = [
  { key: 'discover', label: 'Discover' },
  { key: 'orders', label: 'Orders' },
  { key: 'favorites', label: 'Favorites' },
  { key: 'tracking', label: 'Track' },
];

export default function Navbar({ currentPage, onPageChange }) {
  return (
    <nav className="fixed w-full top-0 z-50 bg-brand-bg/95 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0 cursor-pointer" onClick={() => onPageChange('discover')}>
          <h1 className="text-xl font-serif font-bold text-brand-dark">
            <span className="text-brand-red">Taste of</span> <span className="text-brand-dark">Naija</span>
          </h1>
        </div>

        {/* Center Links */}
        <div className="hidden md:flex space-x-8 items-center text-sm font-semibold text-brand-text/70 uppercase tracking-wider">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => onPageChange(item.key)}
              className={`transition-colors ${
                currentPage === item.key
                  ? 'text-brand-red border-b-2 border-brand-red pb-1'
                  : 'hover:text-brand-red'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-6">
          <div className="hidden lg:flex items-center space-x-1 text-xs font-semibold text-brand-text bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200 hover:border-gray-300 transition-colors cursor-pointer">
            <MapPin size={14} className="text-brand-red" />
            <span>Abuja, NG</span>
          </div>
          
          <div className="relative cursor-pointer hover:text-brand-red transition-colors group">
            <ShoppingCart size={20} className="text-brand-text" />
            <span className="absolute -top-2 -right-2 bg-brand-red text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">2</span>
            <div className="absolute hidden group-hover:block right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg p-3 z-50">
              <p className="text-xs text-gray-500 font-medium">2 items in cart</p>
            </div>
          </div>

          <button className="w-9 h-9 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors text-gray-600">
            <User size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
}
