import React from 'react';
import salmonImage from '../assets/restaurant-salmon.jpg';
import crudoImage from '../assets/restaurant-crudo.jpg';

const favorites = [
  {
    id: 1,
    name: 'Wild King Salmon',
    notes: 'Crispy skin salmon, spring pea risotto, mint oil, shaved radish salad.',
    image: salmonImage,
  },
  {
    id: 2,
    name: 'Diver Scallops',
    notes: 'Hokkaido scallops, cauliflower purée, raisin-caper emulsion, toasted hazelnuts.',
    image: crudoImage,
  },
];

export default function FavoritesPage() {
  return (
    <section className="pt-28 pb-16 min-h-screen bg-[#fbf7f2]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10">
          <p className="text-brand-red text-xs font-bold tracking-widest uppercase mb-2">Favorites</p>
          <h1 className="text-4xl md:text-5xl font-serif font-black text-brand-dark">
            Dishes you saved for later
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl">
            Visit your curated list of favorites and add them to your order when you are ready.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {favorites.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <div className="h-64 w-full overflow-hidden">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h2 className="text-2xl font-serif font-bold text-brand-dark mb-3">{item.name}</h2>
                <p className="text-gray-600 flex-1">{item.notes}</p>
                <button className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-red px-6 py-3 text-sm font-semibold text-white uppercase tracking-wider hover:bg-brand-red/90 transition-colors">
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
