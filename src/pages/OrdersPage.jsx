import React from 'react';
import crudoImage from '../assets/restaurant-crudo.jpg';
import salmonImage from '../assets/restaurant-salmon.jpg';

const orders = [
  {
    id: 1,
    title: 'Garden Crudo',
    description: 'Heirloom tomatoes, compressed cucumber, citrus vinaigrette, basil oil pearls.',
    price: '$24',
    quantity: 1,
    image: crudoImage,
  },
  {
    id: 2,
    title: 'Black Truffle Fillet',
    description: 'Grass-fed beef tenderloin, Perigord truffle butter, bone marrow jus, smoked salt.',
    price: '$58',
    quantity: 1,
    image: salmonImage,
  },
];

export default function OrdersPage({ onPageChange }) {
  return (
    <section className="pt-28 pb-16 min-h-screen bg-[#fbf7f2]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10">
          <p className="text-brand-red text-xs font-bold tracking-widest uppercase mb-2">My Orders</p>
          <h1 className="text-4xl md:text-5xl font-serif font-black text-brand-dark">
            Your current order summary
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl">
            Review your selected dishes, update quantities, or continue browsing the menu.
          </p>
        </div>

        <div className="grid gap-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="flex flex-col md:flex-row items-stretch">
                <div className="md:w-48 h-48 md:h-auto flex-shrink-0 overflow-hidden">
                  <img src={order.image} alt={order.title} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 p-6 flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <h2 className="text-2xl font-serif font-bold text-brand-dark">{order.title}</h2>
                    <p className="text-sm text-gray-500 mt-2">{order.description}</p>
                  </div>
                  <div className="text-right mt-4 md:mt-0 md:ml-6 flex-shrink-0">
                    <p className="text-brand-red text-xl font-bold">{order.price}</p>
                    <p className="text-sm text-gray-500">Qty {order.quantity}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-white rounded-3xl border border-gray-200 p-6 shadow-sm max-w-md">
          <div className="flex items-center justify-between text-sm font-medium text-gray-600 mb-4">
            <span>Subtotal</span>
            <span>$82.00</span>
          </div>
          <div className="flex items-center justify-between text-sm font-medium text-gray-600 mb-4">
            <span>Delivery Fee</span>
            <span>$5.00</span>
          </div>
          <div className="flex items-center justify-between text-lg font-bold text-brand-dark border-t border-gray-200 pt-4">
            <span>Total</span>
            <span>$87.00</span>
          </div>
          <div className="space-y-4">
            <button className="w-full rounded-full bg-brand-red text-white py-4 text-sm font-semibold uppercase tracking-wider hover:bg-brand-red/90 transition-colors">
              Checkout Now
            </button>
            <button
              type="button"
              onClick={() => onPageChange('tracking')}
              className="w-full rounded-full border border-brand-red bg-white py-4 text-sm font-semibold uppercase tracking-wider text-brand-red hover:bg-brand-red/5 transition-colors"
            >
              Track Delivery
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
