import { useState } from 'react';
import { ShoppingCart, MapPin, User, Menu, X } from 'lucide-react';

const navItems = [
  { key: 'discover', label: 'Discover' },
  { key: 'orders', label: 'Orders' },
  { key: 'favorites', label: 'Favorites' },
  { key: 'tracking', label: 'Tracking' },
];

export default function Navbar({ currentPage, onPageChange }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavigation = (page) => {
    onPageChange(page);
    setMobileOpen(false);
  };

  return (
    <nav className="fixed w-full top-0 z-50 bg-brand-bg/95 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavigation('discover')}
          className="flex-shrink-0 text-left"
          aria-label="Go to home"
        >
          <h1 className="text-xl font-serif font-bold text-brand-dark">
            <span className="text-brand-red">Taste of</span> <span className="text-brand-dark">Naija</span>
          </h1>
        </button>

        <div className="hidden md:flex space-x-8 items-center text-sm font-semibold text-brand-text/70 uppercase tracking-wider">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => handleNavigation(item.key)}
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

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center space-x-1 text-xs font-semibold text-brand-text bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200 hover:border-gray-300 transition-colors">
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

          <button
            type="button"
            className="w-9 h-9 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors text-gray-600"
            aria-label="Open user menu"
          >
            <User size={18} />
          </button>

          <button
            type="button"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-gray-200 text-brand-dark hover:bg-gray-50"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 bg-brand-bg/95 px-6 pb-4">
          <div className="space-y-3 py-4">
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavigation(item.key)}
                className={`block w-full text-left rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                  currentPage === item.key ? 'bg-brand-red/10 text-brand-red' : 'text-brand-dark hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
