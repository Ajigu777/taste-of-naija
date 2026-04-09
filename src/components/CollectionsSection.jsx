import React, { useState } from 'react';
import { Star, Heart, ChevronDown } from 'lucide-react';
import crudoImage from '../assets/restaurant-crudo.jpg';
import salmonImage from '../assets/restaurant-salmon.jpg';
import pexelsImage from '../assets/restaurant-pexels.jpg';
import sushiImage from '../assets/restaurant-sushi.jpg';
import greekImage from '../assets/restaurant-greek.jpg';

export default function CollectionsSection() {
  const [filters, setFilters] = useState({
    cuisine: 'All',
    distance: 'Any',
    rating: '3.5+',
    priceRange: 'All'
  });

  const restaurants = [
    {
      id: 1,
      name: "L'Oiseau Bleu",
      cuisine: "Modern French Gastronomy • Parisian Quarter",
      rating: 4.8,
      reviews: 342,
      price: "$$$$",
      time: "45-55 mins"
    },
    {
      id: 2,
      name: "Ukiyo Sushi",
      cuisine: "Authentic Japanese Omakase",
      rating: 4.7,
      reviews: 289,
      price: "$$$",
      time: "30-40 mins"
    },
    {
      id: 3,
      name: "Aetheria Greek",
      cuisine: "Aegean Soul Food",
      rating: 4.6,
      reviews: 156,
      price: "$$",
      time: "25-30 mins"
    },
    {
      id: 4,
      name: "Terra & Seed",
      cuisine: "Organic • Plant-Forward Dining",
      rating: 4.4,
      reviews: 198,
      price: "$$$",
      time: "20-25 mins"
    },
    {
      id: 5,
      name: "The Ember Hearth",
      cuisine: "Fire-Wood-Fired Greek & Mediterranean",
      rating: 4.9,
      reviews: 412,
      price: "$$$",
      time: "45-55 mins"
    },
    {
      id: 6,
      name: "Spice Route",
      cuisine: "Contemporary Indian Cuisine",
      rating: 4.5,
      reviews: 267,
      price: "$$",
      time: "35-45 mins"
    }
  ];

  const cardImages = {
    1: crudoImage,
    2: sushiImage,
    3: greekImage,
    4: salmonImage,
    5: pexelsImage,
    6: sushiImage,
  };

  const filterOptions = {
    cuisine: ['All', 'French', 'Japanese', 'Greek', 'Vegan', 'Italian'],
    distance: ['Any', 'Within 1 mile', 'Within 3 miles', 'Within 5 miles'],
    rating: ['3.5+', '4.0+', '4.5+', '4.8+'],
    priceRange: ['All', '$', '$$', '$$$', '$$$$']
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      {/* Filters Section */}
      <div className="mb-12 space-y-6">
        {/* Filter Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-gray-200">
          <div>
            <h3 className="text-brand-red text-xs font-bold tracking-widest uppercase mb-1">Filter Results</h3>
            <p className="text-gray-600 text-sm font-medium">Refine your culinary search</p>
          </div>
          <button className="text-brand-red text-xs font-bold uppercase tracking-wider hover:underline">
            Clear All Filters
          </button>
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Cuisine Filter */}
          <div className="relative group">
            <button className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-brand-text hover:border-gray-300 transition-colors">
              <span>Cuisine</span>
              <ChevronDown size={16} />
            </button>
            <div className="hidden group-hover:block absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              {filterOptions.cuisine.map(opt => (
                <button key={opt} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg">
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Distance Filter */}
          <div className="relative group">
            <button className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-brand-text hover:border-gray-300 transition-colors">
              <span>Distance</span>
              <ChevronDown size={16} />
            </button>
            <div className="hidden group-hover:block absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              {filterOptions.distance.map(opt => (
                <button key={opt} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg">
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Rating Filter */}
          <div className="relative group">
            <button className="w-full flex items-center justify-between bg-white border border-brand-red rounded-lg px-4 py-3 text-sm font-medium text-brand-red hover:bg-red-50 transition-colors">
              <span>Rating 4.5+</span>
              <ChevronDown size={16} />
            </button>
            <div className="hidden group-hover:block absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              {filterOptions.rating.map(opt => (
                <button key={opt} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg">
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="relative group">
            <button className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-brand-text hover:border-gray-300 transition-colors">
              <span>Price Range</span>
              <ChevronDown size={16} />
            </button>
            <div className="hidden group-hover:block absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              {filterOptions.priceRange.map(opt => (
                <button key={opt} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg">
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sort and Results Count */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-4">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Showing 6 of 342 restaurants
          </p>
          <div className="flex items-center gap-2 mt-3 sm:mt-0">
            <span className="text-xs font-medium text-gray-600">Sort By:</span>
            <select className="text-xs font-semibold text-brand-red bg-transparent border-b border-gray-200 hover:border-gray-300 outline-none cursor-pointer py-1">
              <option>Recommended</option>
              <option>Highest Rated</option>
              <option>Newest</option>
              <option>Distance</option>
            </select>
          </div>
        </div>
      </div>

      {/* Restaurant Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {restaurants.map((restaurant) => (
          <div key={restaurant.id} className="group cursor-pointer">
            <div className="relative rounded-xl overflow-hidden aspect-square mb-4 border-2 border-gray-300 group-hover:border-brand-red transition-colors">
              <img
                src={cardImages[restaurant.id]}
                alt={restaurant.name}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Favorite Button */}
              <button className="absolute top-3 right-3 bg-white rounded-full p-2.5 shadow-lg hover:bg-gray-50 transition-colors">
                <Heart size={18} className="text-gray-400 hover:text-brand-red" strokeWidth={2} />
              </button>

              {/* Chef's Pick Badge (for featured) */}
              {restaurant.id === 1 && (
                <div className="absolute top-3 left-3 bg-brand-red text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Chef's Pick
                </div>
              )}

              <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 pt-8 text-white">
                <p className="text-sm font-semibold uppercase tracking-[.2em] text-white/85">
                  {restaurant.cuisine.split('•')[0]}
                </p>
              </div>
            </div>

            {/* Restaurant Info */}
            <div>
              <h3 className="text-lg font-serif font-bold text-brand-dark mb-1 group-hover:text-brand-red transition-colors">
                {restaurant.name}
              </h3>
              <p className="text-xs text-gray-500 font-medium mb-3">
                {restaurant.cuisine}
              </p>

              {/* Rating and Metadata */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={i < Math.floor(restaurant.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-brand-text ml-1">
                      {restaurant.rating}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400">
                    {restaurant.reviews} reviews
                  </span>
                </div>
              </div>

              {/* Price and Time */}
              <div className="flex items-center justify-between text-xs font-medium text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="text-brand-red font-bold">{restaurant.price}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500">{restaurant.time}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="mt-16 text-center">
        <button className="bg-gray-100 hover:bg-gray-200 text-brand-dark px-12 py-3 rounded-full font-bold text-sm uppercase tracking-wider transition-colors">
          Load More Restaurants
        </button>
      </div>
    </section>
  );
}
