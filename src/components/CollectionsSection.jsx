import { useMemo, useState } from 'react';
import { Star, Heart, ChevronDown } from 'lucide-react';
import crudoImage from '../assets/restaurant-crudo.jpg';
import salmonImage from '../assets/restaurant-salmon.jpg';
import pexelsImage from '../assets/restaurant-pexels.jpg';
import sushiImage from '../assets/restaurant-sushi.jpg';
import greekImage from '../assets/restaurant-greek.jpg';

const restaurants = [
  {
    id: 1,
    name: "L'Oiseau Bleu",
    cuisine: "Modern French Gastronomy",
    rating: 4.8,
    reviews: 342,
    price: "$$$$",
    time: "45-55 mins",
    distance: 1.2
  },
  {
    id: 2,
    name: "Ukiyo Sushi",
    cuisine: "Authentic Japanese Omakase",
    rating: 4.7,
    reviews: 289,
    price: "$$$",
    time: "30-40 mins",
    distance: 2.8
  },
  {
    id: 3,
    name: "Aetheria Greek",
    cuisine: "Aegean Soul Food",
    rating: 4.6,
    reviews: 156,
    price: "$$",
    time: "25-30 mins",
    distance: 0.9
  },
  {
    id: 4,
    name: "Terra & Seed",
    cuisine: "Organic Plant-Forward Dining",
    rating: 4.4,
    reviews: 198,
    price: "$$$",
    time: "20-25 mins",
    distance: 4.1
  },
  {
    id: 5,
    name: "The Ember Hearth",
    cuisine: "Fire-Wood-Fired Mediterranean",
    rating: 4.9,
    reviews: 412,
    price: "$$$$",
    time: "45-55 mins",
    distance: 3.6
  },
  {
    id: 6,
    name: "Spice Route",
    cuisine: "Contemporary Indian Cuisine",
    rating: 4.5,
    reviews: 267,
    price: "$$",
    time: "35-45 mins",
    distance: 2.2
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
  cuisine: ['All', 'French', 'Japanese', 'Greek', 'Vegan', 'Mediterranean'],
  distance: ['Any', 'Within 1 mile', 'Within 3 miles', 'Within 5 miles'],
  rating: ['All', '3.5+', '4.0+', '4.5+', '4.8+'],
  priceRange: ['All', '$', '$$', '$$$', '$$$$']
};

const ratingValue = (rating) => parseFloat(rating.replace('+', ''));
const priceTier = (price) => price.length;

export default function CollectionsSection() {
  const [filters, setFilters] = useState({
    cuisine: 'All',
    distance: 'Any',
    rating: 'All',
    priceRange: 'All'
  });
  const [openFilter, setOpenFilter] = useState(null);
  const [sortBy, setSortBy] = useState('Recommended');

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesCuisine = filters.cuisine === 'All' || restaurant.cuisine.toLowerCase().includes(filters.cuisine.toLowerCase());
      const matchesRating = filters.rating === 'All' || restaurant.rating >= ratingValue(filters.rating);
      const matchesPrice = filters.priceRange === 'All' || priceTier(restaurant.price) === priceTier(filters.priceRange);
      const matchesDistance =
        filters.distance === 'Any' ||
        (filters.distance === 'Within 1 mile' && restaurant.distance <= 1) ||
        (filters.distance === 'Within 3 miles' && restaurant.distance <= 3) ||
        (filters.distance === 'Within 5 miles' && restaurant.distance <= 5);
      return matchesCuisine && matchesRating && matchesPrice && matchesDistance;
    });
  }, [filters]);

  const sortedRestaurants = useMemo(() => {
    if (sortBy === 'Highest Rated') {
      return [...filteredRestaurants].sort((a, b) => b.rating - a.rating);
    }

    if (sortBy === 'Newest') {
      return [...filteredRestaurants].sort((a, b) => b.id - a.id);
    }

    if (sortBy === 'Distance') {
      return [...filteredRestaurants].sort((a, b) => a.distance - b.distance);
    }

    return filteredRestaurants;
  }, [filteredRestaurants, sortBy]);

  const handleSelectFilter = (group, value) => {
    setFilters((prev) => ({ ...prev, [group]: value }));
    setOpenFilter(null);
  };

  const clearFilters = () => {
    setFilters({
      cuisine: 'All',
      distance: 'Any',
      rating: 'All',
      priceRange: 'All'
    });
    setOpenFilter(null);
  };

  return (
    <section id="collections" className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-gray-200">
          <div>
            <h3 className="text-brand-red text-xs font-bold tracking-widest uppercase mb-1">Filter Results</h3>
            <p className="text-gray-600 text-sm font-medium">Refine your culinary search with precision.</p>
          </div>
          <button
            type="button"
            onClick={clearFilters}
            className="text-brand-red text-xs font-bold uppercase tracking-wider hover:underline"
          >
            Clear All Filters
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(filterOptions).map(([group, options]) => (
            <div key={group} className="relative">
              <button
                type="button"
                onClick={() => setOpenFilter((current) => (current === group ? null : group))}
                className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-brand-text hover:border-gray-300 transition-colors"
                aria-expanded={openFilter === group}
              >
                <span>
                  {group === 'rating'
                    ? `Rating: ${filters[group]}`
                    : group === 'priceRange'
                    ? `Price: ${filters[group]}`
                    : `${group.charAt(0).toUpperCase() + group.slice(1)}: ${filters[group]}`}
                </span>
                <ChevronDown size={16} />
              </button>

              {openFilter === group && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  {options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleSelectFilter(group, option)}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-4 gap-3">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Showing {sortedRestaurants.length} restaurant{sortedRestaurants.length === 1 ? '' : 's'}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-600">Sort By:</span>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="text-xs font-semibold text-brand-red bg-transparent border-b border-gray-200 hover:border-gray-300 outline-none cursor-pointer py-1"
            >
              <option>Recommended</option>
              <option>Highest Rated</option>
              <option>Newest</option>
              <option>Distance</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedRestaurants.length > 0 ? (
          sortedRestaurants.map((restaurant) => (
            <div key={restaurant.id} className="group cursor-pointer">
              <div className="relative rounded-xl overflow-hidden aspect-square mb-4 border-2 border-gray-300 group-hover:border-brand-red transition-colors">
                <img
                  src={cardImages[restaurant.id]}
                  alt={restaurant.name}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <button className="absolute top-3 right-3 bg-white rounded-full p-2.5 shadow-lg hover:bg-gray-50 transition-colors" type="button">
                  <Heart size={18} className="text-gray-400 hover:text-brand-red" strokeWidth={2} />
                </button>

                {restaurant.id === 1 && (
                  <div className="absolute top-3 left-3 bg-brand-red text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Chef's Pick
                  </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 pt-8 text-white">
                  <p className="text-sm font-semibold uppercase tracking-[.2em] text-white/85">
                    {restaurant.cuisine}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-serif font-bold text-brand-dark mb-1 group-hover:text-brand-red transition-colors">
                  {restaurant.name}
                </h3>
                <p className="text-xs text-gray-500 font-medium mb-3">
                  {restaurant.cuisine}
                </p>

                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, index) => (
                          <Star
                            key={index}
                            size={14}
                            className={index < Math.floor(restaurant.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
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

                <div className="flex items-center justify-between text-xs font-medium text-gray-600">
                  <div className="flex items-center gap-2">
                    <span className="text-brand-red font-bold">{restaurant.price}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500">{restaurant.time}</span>
                  </div>
                  <span className="text-xs uppercase tracking-[.2em] text-gray-400">
                    {restaurant.distance.toFixed(1)} mi
                  </span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="lg:col-span-3 rounded-3xl bg-white border border-gray-200 p-10 text-center text-gray-600 shadow-sm">
            No restaurants match the selected filters. Try a broader search or reset the filters.
          </div>
        )}
      </div>
    </section>
  );
}
