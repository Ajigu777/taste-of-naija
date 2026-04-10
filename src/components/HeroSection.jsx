import heroImage from '../assets/hero-abuja.jpg';

export default function HeroSection() {
  return (
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={heroImage} alt="Abuja dining scene" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-black/5 to-transparent" />
      </div>

      <div className="relative z-10 px-4 md:px-6 max-w-7xl w-full mx-auto">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] items-start">
          <div className="max-w-2xl bg-white/90 rounded-[2rem] border border-white shadow-2xl p-10 backdrop-blur-md">
            <p className="text-brand-red text-xs font-bold tracking-widest uppercase mb-4">
              Curated Collections
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-black text-brand-dark mb-4 leading-tight">
              A modern dining gallery for bold Nigerian flavors.
            </h1>
            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
              Explore premium dishes, live tracking, and restaurant experiences designed to delight your senses from plate to palate.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-start gap-4">
              <a
                href="#collections"
                className="inline-flex items-center justify-center rounded-full bg-brand-red px-8 py-4 text-sm font-semibold text-white uppercase tracking-wider hover:bg-brand-red/90 transition-colors"
              >
                Explore Menu
              </a>
              <a
                href="#promotion"
                className="inline-flex items-center justify-center rounded-full border border-brand-red bg-white px-8 py-4 text-sm font-semibold text-brand-red uppercase tracking-wider hover:bg-red-50 transition-colors"
              >
                Join the Club
              </a>
            </div>
          </div>

          <div className="relative rounded-[2rem] overflow-hidden border-2 border-white shadow-2xl bg-white/80">
            <img src={heroImage} alt="Signature dining" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 rounded-3xl bg-white/90 px-5 py-4 shadow-xl backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[.35em] text-gray-500 font-semibold mb-2">Featured Experience</p>
              <p className="text-xl font-semibold text-brand-dark">Abuja Night Market Tasting</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
