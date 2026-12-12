import { CheckCircle2, Clock, Coffee, ExternalLink, MapPin, Navigation, Phone, Sparkles } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { STORE_IMAGES, STORE_LOCATION } from '../data/catalog';
import type { ViewTab } from '../types/store';
import { SafeImage } from './BrandMark';
import { StoreMap } from './StoreMap';

interface AboutViewProps {
  onNavigate: (tab: ViewTab) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-6 py-10 flex flex-col gap-10">
      <div className="rounded-3xl bg-white border border-[#D7C2B9]/50 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center gap-4">
          <span className="font-label text-xs font-semibold text-[#A5374F]">
            Our Craft · Renukoot, Sonbhadra
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1D1B17] text-balance">
            Small-Batch Churning, Real Ingredients, Zero Shortcuts.
          </h1>
          <p className="font-body text-base text-[#52443D] leading-relaxed">
            Every morning at our Renukoot kitchen, we pasteurise grass-fed A2 dairy,
            roast Iranian pistachios in copper pans, and slow-steeps single-estate Chikmagalur
            Arabica beans for 18 hours.
          </p>
          <p className="font-body text-sm text-[#52443D] leading-relaxed">
            We never use synthetic stabilisers, artificial flavourings, or palm oils—only Belgian
            70% couverture cocoa, fresh Mahabaleshwar strawberries, and whole Madagascar vanilla
            pods.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="px-6 py-3 rounded-full bg-[#411902] text-white font-label text-sm font-semibold hover:bg-[#5C2E14] transition-colors"
            >
              Explore Today&apos;s Menu
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-full border border-[#D7C2B9] bg-white text-[#1D1B17] font-label text-sm font-semibold hover:bg-[#F9F3EB] transition-colors"
            >
              Visit Flagship Café
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 min-h-[320px]">
          <SafeImage
            src={STORE_IMAGES.pistachio}
            alt="Artisanal pistachio and rose ice cream scoops crafted at One More Scoop"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-white border border-[#D7C2B9]/50 p-6 flex flex-col gap-2">
          <Sparkles className="w-5 h-5 text-[#A5374F]" />
          <h2 className="font-title text-lg font-bold text-[#1D1B17]">Churned Fresh Daily</h2>
          <p className="font-body text-sm text-[#52443D] leading-relaxed">
            18 rotating seasonal flavours made in 4-litre batches so every scoop stays velvety and
            dense.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-[#D7C2B9]/50 p-6 flex flex-col gap-2">
          <Coffee className="w-5 h-5 text-[#5C2E14]" />
          <h2 className="font-title text-lg font-bold text-[#1D1B17]">Chikmagalur Arabica</h2>
          <p className="font-body text-sm text-[#52443D] leading-relaxed">
            Medium-dark roast estate beans cold-steeped overnight for low acidity and natural cocoa
            notes.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-[#D7C2B9]/50 p-6 flex flex-col gap-2">
          <Clock className="w-5 h-5 text-[#411902]" />
          <h2 className="font-title text-lg font-bold text-[#1D1B17]">Same-Day Celebrations</h2>
          <p className="font-body text-sm text-[#52443D] leading-relaxed">
            Order bespoke chocolate ganache cakes with handwritten plaques up to 3 hours before
            pickup.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Custom Celebration Cake');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div>
          <span className="font-label text-xs font-semibold text-[#A5374F]">
            Renukoot Flagship Café
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1D1B17] mt-1">
            Visit Us or Plan a Celebration
          </h1>
          <p className="font-body text-sm text-[#52443D] mt-2 leading-relaxed">
            Drop by for late-night waffle sundaes, or write to us for custom wedding gelato bars,
            corporate dessert boxes, and tiered celebration cakes.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-[#D7C2B9]/50 p-6 flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#411902] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-title text-sm font-bold text-[#1D1B17]">Address</h2>
              <p className="font-body text-sm text-[#52443D]">
                Shop No.2 Hindalco Shoping Mall Renukoot Sonbhadra Uttar Pradesh 231217
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-[#411902] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-title text-sm font-bold text-[#1D1B17]">Opening Hours</h2>
              <p className="font-body text-sm text-[#52443D]">Daily: 10:30 AM – 10:30 PM</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-[#411902] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-title text-sm font-bold text-[#1D1B17]">Mobile</h2>
              <p className="font-mono text-sm text-[#52443D] tabular-nums">{STORE_LOCATION.phone}</p>
            </div>
          </div>

          <div className="pt-2 border-t border-[#D7C2B9]/40 flex flex-wrap gap-2.5">
            <a
              href={STORE_LOCATION.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#411902] text-white font-label text-xs font-semibold hover:bg-[#5C2E14] transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Get Directions</span>
            </a>
            <a
              href={STORE_LOCATION.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#D7C2B9] text-[#1D1B17] font-label text-xs font-semibold hover:bg-[#F9F3EB] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>

        <StoreMap heightClassName="h-[280px]" />
      </div>

      <div className="lg:col-span-7 rounded-2xl bg-white border border-[#D7C2B9]/50 p-6 sm:p-8 shadow-sm">
        {submitted ? (
          <div className="py-10 text-center flex flex-col items-center gap-3">
            <CheckCircle2 className="w-10 h-10 text-[#1E6B43]" />
            <h2 className="font-headline text-2xl font-bold text-[#1D1B17]">
              Inquiry Received
            </h2>
            <p className="font-body text-sm text-[#52443D] max-w-md">
              Thank you for reaching out to our Renukoot café team. Our pastry chef or outlet
              manager will reply within 2 hours.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-2 px-5 py-2.5 rounded-full bg-[#411902] text-white font-label text-xs font-semibold hover:bg-[#5C2E14] transition-colors"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <h2 className="font-headline text-2xl font-bold text-[#1D1B17]">
              Send an Inquiry
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-[#1D1B17]">Your Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ankit Mishra"
                  className="px-3.5 py-2.5 rounded-lg border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-[#1D1B17]">
                  Email Address
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ankit@example.com"
                  className="px-3.5 py-2.5 rounded-lg border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-[#1D1B17]">Inquiry Type</span>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="px-3.5 py-2.5 rounded-lg border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
              >
                <option>Custom Celebration Cake</option>
                <option>Event & Catering Gelato Cart</option>
                <option>Table Reservation (Renukoot)</option>
                <option>Order Support & Feedback</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-[#1D1B17]">
                Details (Date, Flavours, Guests)
              </span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your event, cake weight, or feedback..."
                className="px-3.5 py-2.5 rounded-lg border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
              />
            </label>

            <button
              type="submit"
              className="self-start px-6 py-3 rounded-full bg-[#411902] text-white font-label text-sm font-semibold hover:bg-[#5C2E14] transition-colors"
            >
              Submit Inquiry
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
