import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white pt-20 pb-10 px-6 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <h2 className="text-lg font-serif font-bold text-brand-dark mb-4">
              <span className="text-brand-red">Taste of</span><br/>Naija
            </h2>
            <p className="text-xs text-gray-500 font-medium leading-loose tracking-wider">
              Defining the future of dining through editorial curation and culinary excellence.
            </p>
          </div>

          {/* Explore Column */}
          <div>
            <h4 className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mb-6 font-sans">Explore</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-xs font-medium text-gray-600 hover:text-brand-red uppercase tracking-wider transition-colors">Discover</a></li>
              <li><a href="#" className="text-xs font-medium text-gray-600 hover:text-brand-red uppercase tracking-wider transition-colors">Our Chefs</a></li>
              <li><a href="#" className="text-xs font-medium text-gray-600 hover:text-brand-red uppercase tracking-wider transition-colors">Culinary Journal</a></li>
              <li><a href="#" className="text-xs font-medium text-gray-600 hover:text-brand-red uppercase tracking-wider transition-colors">Sustainability</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mb-6 font-sans">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-xs font-medium text-gray-600 hover:text-brand-red uppercase tracking-wider transition-colors">About Us</a></li>
              <li><a href="#" className="text-xs font-medium text-gray-600 hover:text-brand-red uppercase tracking-wider transition-colors">Careers</a></li>
              <li><a href="#" className="text-xs font-medium text-gray-600 hover:text-brand-red uppercase tracking-wider transition-colors">Press Kit</a></li>
              <li><a href="#" className="text-xs font-medium text-gray-600 hover:text-brand-red uppercase tracking-wider transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-[11px] font-bold text-gray-400 tracking-widest uppercase mb-6 font-sans">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-xs font-medium text-gray-600 hover:text-brand-red uppercase tracking-wider transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-xs font-medium text-gray-600 hover:text-brand-red uppercase tracking-wider transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-xs font-medium text-gray-600 hover:text-brand-red uppercase tracking-wider transition-colors">Cookies</a></li>
              <li><a href="#" className="text-xs font-medium text-gray-600 hover:text-brand-red uppercase tracking-wider transition-colors">Disclaimer</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 pt-8">
          <p className="text-[10px] text-gray-400 tracking-widest font-semibold uppercase text-center">
            &copy; {currentYear} Taste of Naija. All Culinary Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
