import React from 'react';
import heroImage from '../assets/hero-abuja.jpg';

export default function HeroSection() {
  return (
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Abuja dining scene" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-black/5 to-transparent" />
      </div>

      <div className="relative z-10 px-4 md:px-6 max-w-7xl w-full mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-2xl bg-white/85 rounded-[2rem] border border-white shadow-2xl p-10 backdrop-blur-md">
            <p className="text-brand-red text-xs font-bold tracking-widest uppercase mb-4">Curated Collections</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-black text-brand-dark mb-2 leading-tight">
              A Journey for
            </h1>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif italic text-brand-red leading-tight">
              The Discerning Palate
            </h2>
            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
              Discover premium seasonal plates and live order experiences that bring the finest Abuja flavors right to your table.
            </p>
          </div>

          <div className="w-full md:w-1/2 rounded-[2rem] overflow-hidden border-2 border-white shadow-2xl backdrop-blur-sm">
            <img src={heroImage} alt="Signature dining" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
