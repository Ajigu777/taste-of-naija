import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function PromotionSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email) {
      return;
    }
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section id="promotion" className="py-24 px-6 mt-12 relative overflow-hidden bg-brand-bg">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-dark mb-6 leading-tight">
            Join The Connoisseurs Club
          </h2>
          <p className="text-gray-600 text-lg md:text-xl font-medium max-w-2xl mx-auto mb-8">
            Receive weekly invitations to private chef events and exclusive menu launches from the world's most talented kitchens.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-2xl p-10 shadow-lg border border-gray-100">
          <form className="flex flex-col sm:flex-row gap-4" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="subscribe-email">
              Email address
            </label>
            <input
              id="subscribe-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Your email address"
              className="flex-1 px-6 py-4 bg-gray-50 rounded-lg border border-gray-200 text-sm font-medium placeholder:text-gray-400 focus:outline-none focus:border-brand-red focus:bg-white transition-colors"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-brand-red text-white rounded-lg font-bold text-sm uppercase tracking-wider hover:bg-brand-red/90 transition-colors flex items-center justify-center gap-2 flex-shrink-0"
            >
              Subscribe
              <ArrowRight size={16} />
            </button>
          </form>
          <p className="text-[10px] text-gray-500 font-medium mt-4 text-center">
            {submitted ? 'Thank you! You are subscribed.' : 'We respect your privacy. Unsubscribe at any time.'}
          </p>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl -z-10"></div>
    </section>
  );
}
