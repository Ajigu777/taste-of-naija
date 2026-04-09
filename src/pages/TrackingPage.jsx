import React, { useEffect, useMemo, useState } from 'react';
import courierImage from '../assets/courier-bike.jpg';

const routePoints = [
  { lat: 9.0765, lon: 7.3986, label: 'Preparing at Abuja kitchen hub' },
  { lat: 9.0790, lon: 7.4050, label: 'Courier is heading through Wuse' },
  { lat: 9.0855, lon: 7.4160, label: 'Almost at your Abuja destination' },
];

function buildMapUrl(lat, lon) {
  const delta = 0.015;
  const west = lon - delta;
  const south = lat - delta;
  const east = lon + delta;
  const north = lat + delta;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${west},${south},${east},${north}&layer=mapnik&marker=${lat},${lon}`;
}

export default function TrackingPage({ onPageChange }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % routePoints.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  const currentPoint = routePoints[step];
  const mapUrl = useMemo(() => buildMapUrl(currentPoint.lat, currentPoint.lon), [currentPoint]);
  const openMapLink = `https://www.openstreetmap.org/?mlat=${currentPoint.lat}&mlon=${currentPoint.lon}#map=14/${currentPoint.lat}/${currentPoint.lon}`;
  const arrivalMinutes = 18 - step * 4;

  return (
    <section className="pt-28 pb-16 min-h-screen bg-[#fbf7f2]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-brand-red text-xs font-bold tracking-widest uppercase mb-2">Order Tracking</p>
            <h1 className="text-4xl md:text-5xl font-serif font-black text-brand-dark leading-tight">
              Your Feast is <span className="text-brand-red">En Route</span>
            </h1>
            <p className="mt-3 text-gray-600 max-w-2xl">
              Track your order live as it moves through the kitchen, onto the road, and arrives at your table.
            </p>
            <p className="mt-4 text-sm uppercase tracking-[.35em] text-gray-500 font-semibold">
              ORDER ID · #EG-2024-8891
            </p>
          </div>
          <div className="rounded-3xl bg-white border border-gray-200 px-6 py-5 shadow-sm max-w-sm">
            <p className="text-xs uppercase tracking-[.3em] text-gray-500 font-semibold">Estimated Arrival</p>
            <p className="text-5xl font-black text-brand-dark mt-3">{arrivalMinutes} MIN</p>
            <span className="inline-flex items-center rounded-full border border-brand-red/10 bg-brand-red/10 px-3 py-1 text-[11px] font-semibold uppercase text-brand-red mt-4">
              Chef&apos;s Priority
            </span>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.05fr_1fr] items-start">
          <div className="space-y-6">
            <div className="rounded-3xl bg-white border border-gray-200 p-8 shadow-sm">
              <h2 className="text-lg font-semibold text-brand-dark mb-6">Journey Timeline</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="mt-1 h-4 w-4 rounded-full bg-brand-red" />
                  <div>
                    <p className="font-semibold text-brand-dark">Order Confirmed</p>
                    <p className="text-sm text-gray-500">The Gallery has accepted your curation at 7:12 PM.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 h-4 w-4 rounded-full bg-brand-red" />
                  <div>
                    <p className="font-semibold text-brand-dark">Preparing Your Masterpiece</p>
                    <p className="text-sm text-gray-500">Chef Julian is plating your selection with precision.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 h-4 w-4 rounded-full bg-brand-red ring-4 ring-brand-red/10" />
                  <div>
                    <p className="font-semibold text-brand-dark">On the Way</p>
                    <p className="text-sm text-gray-500">Your courier, Marco, is {arrivalMinutes >= 6 ? '1.2 miles' : '0.4 miles'} away on his bicycle.</p>
                  </div>
                </div>
                <div className="flex gap-4 opacity-40">
                  <div className="mt-1 h-4 w-4 rounded-full bg-gray-200" />
                  <div>
                    <p className="font-semibold text-gray-400">Delivered</p>
                    <p className="text-sm text-gray-400">Enjoy your Naija flavors experience.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-gray-200 p-6 shadow-sm">
              <img src={courierImage} alt="Abuja courier" className="mb-6 h-52 w-full rounded-3xl object-cover" />
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red text-xl font-bold">M</div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-[.3em] font-semibold">Your Courier</p>
                  <p className="text-xl font-bold text-brand-dark">Marco Rossi</p>
                  <p className="text-sm text-gray-500">Bicycle delivery specialist</p>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button className="flex-1 rounded-full border border-gray-200 bg-white py-3 text-sm font-semibold text-brand-dark hover:border-brand-red/30 transition-colors">
                  Call
                </button>
                <button className="flex-1 rounded-full bg-brand-red py-3 text-sm font-semibold text-white hover:bg-brand-red/90 transition-colors">
                  Message
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] overflow-hidden border border-gray-200 shadow-sm bg-white">
              <iframe
                title="Live order tracker"
                src={mapUrl}
                className="h-[420px] w-full border-0"
                allowFullScreen
              />
            </div>
            <div className="text-right">
              <a
                href={openMapLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full bg-brand-red px-4 py-2 text-sm font-semibold text-white hover:bg-brand-red/90 transition-colors"
              >
                View Abuja Map
              </a>
            </div>

            <div className="rounded-3xl bg-white border border-gray-200 p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="rounded-3xl bg-brand-red/10 p-3 text-brand-red">
                  <span className="text-xl">🍽️</span>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[.35em] text-gray-500 font-semibold">Current Order</p>
                  <p className="text-xl font-semibold text-brand-dark">The Truffle Degustation Set</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="rounded-3xl bg-gray-50 p-4">
                  <p className="text-xs uppercase tracking-[.3em] text-gray-500">Subtotal</p>
                  <p className="mt-2 font-semibold text-brand-dark">$124.00</p>
                </div>
                <div className="rounded-3xl bg-gray-50 p-4">
                  <p className="text-xs uppercase tracking-[.3em] text-gray-500">Arrival</p>
                  <p className="mt-2 font-semibold text-brand-dark">7:42 PM</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onPageChange('orders')}
                className="mt-6 w-full rounded-full bg-brand-red py-4 text-sm font-semibold text-white uppercase tracking-wider hover:bg-brand-red/90 transition-colors"
              >
                Order Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
