import {
  ArrowRight,
  Check,
  Clock,
  Crown,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Sparkles,
  Star,
  Store,
} from 'lucide-react';
import { useState } from 'react';
import {
  CATEGORIES,
  EVENT_IMAGES,
  MENU_ITEMS,
  STORE_IMAGES,
  STORE_LOCATION,
  formatINR,
} from '../data/catalog';
import type { CategoryId, CustomerTestimonial, MenuItem, ViewTab } from '../types/store';
import { SafeImage } from './BrandMark';
import { MenuMedia } from './MenuArtwork';
import { StoreMap } from './StoreMap';

interface HomeViewProps {
  onNavigate: (tab: ViewTab) => void;
  onSelectCategory: (category: CategoryId) => void;
  onQuickAdd: (item: MenuItem) => void;
  onInspectItem: (item: MenuItem) => void;
  reviews: CustomerTestimonial[];
}

export function HomeView({
  onNavigate,
  onSelectCategory,
  onQuickAdd,
  onInspectItem,
  reviews,
}: HomeViewProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const bestSellers = MENU_ITEMS.filter((item) => item.bestSeller).slice(0, 4);

  const handleQuickAdd = (item: MenuItem) => {
    onQuickAdd(item);
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
    }, 950);
  };

  return (
    <div>
      {/* Full-Width Mouth-Watering Branded Hero Showcase */}
      <section className="relative w-full min-h-[470px] sm:min-h-[540px] lg:min-h-[600px] overflow-hidden bg-[#1D140E] flex items-center">
        <SafeImage
          src={STORE_IMAGES.signatureFeast}
          alt="One More Scoop signature Belgian chocolate gelato waffle with pouring hot fudge, caramel cold coffee, pasta bowls, and One More Scoop table branding"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Editorial Readability Gradient Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A110B]/90 via-[#1A110B]/55 to-[#1A110B]/15" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1A110B]/70 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-6 py-12 sm:py-16 flex flex-col justify-between gap-8">
          <div className="max-w-xl flex flex-col gap-4">
            {/* Branded Logo Badge on Hero */}
            <div className="inline-flex items-center gap-3 w-fit rounded-2xl bg-white/95 backdrop-blur-sm px-3.5 py-2 shadow-lg border border-[#D7C2B9]/60">
              <img
                src="/assets/aistudio/One_More_Scoop_58ed9884.png"
                alt="One More Scoop Logo"
                className="h-8 w-auto object-contain"
              />
              <div className="h-6 w-px bg-[#D7C2B9]" aria-hidden="true" />
              <div className="flex items-center gap-1.5 text-[#411902] font-label text-xs font-semibold pr-1">
                <Store className="w-3.5 h-3.5 text-[#A5374F] shrink-0" />
                <span>Renukoot Flagship · Shop No.2</span>
              </div>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.1] tracking-tight font-bold text-white text-balance drop-shadow-sm">
              A Little More Happiness in Every Scoop.
            </h1>

            <p className="font-body text-sm sm:text-base leading-relaxed text-[#FFE6D8] max-w-lg">
              Small-batch Belgian chocolate gelato, warm sizzling waffles, slow-steeped cold
              coffees, creamy Italian pastas, and custom celebration cakes crafted fresh daily at
              Hindalco Shopping Mall.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FEB693] text-[#411902] font-label text-sm font-bold shadow-md hover:bg-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Order Online</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('top-picks')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/35 bg-[#1D140E]/60 backdrop-blur-sm text-white font-label text-sm font-semibold hover:bg-white/15 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Crown className="w-4 h-4 text-[#FEB693]" />
                <span>Most Loved Picks</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Dessert Categories */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-10 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-headline text-[28px] leading-[34px] font-bold text-[#1D1B17]">
              Curated Café & Dessert Categories
            </h2>
            <p className="font-body text-sm text-[#52443D] mt-1">
              10 handcrafted items in every category—customise scoops, pastas, toppings, and gift
              notes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="font-label text-sm font-semibold text-[#A5374F] hover:underline whitespace-nowrap shrink-0"
          >
            View Full Menu (50 Items) →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-stretch">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              className="group text-left rounded-2xl bg-white p-4 border border-[#D7C2B9]/50 shadow-sm hover:border-[#411902]/40 hover:-translate-y-0.5 transition-all duration-150 flex flex-col gap-3 h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#411902]"
            >
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F9F3EB]">
                <SafeImage
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                />
              </div>
              <div>
                <h3 className="font-title text-lg font-bold text-[#1D1B17]">{category.title}</h3>
                <p className="font-body text-xs font-medium text-[#52443D]">{category.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Signature Best Sellers */}
      <section className="bg-[#F9F3EB] py-10 border-y border-[#D7C2B9]/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-headline text-[28px] leading-[34px] font-bold text-[#1D1B17]">
                Signature Best Sellers
              </h2>
              <p className="font-body text-sm text-[#52443D] mt-1">
                Most ordered treats across our app and Renukoot flagship café.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('top-picks')}
              className="font-label text-sm font-semibold text-[#A5374F] hover:underline whitespace-nowrap shrink-0"
            >
              See #1 Crowd Favourites →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {bestSellers.map((item) => {
              const isAdded = recentlyAddedId === item.id;
              return (
                <article
                  key={item.id}
                  className="rounded-2xl bg-white p-4 shadow-sm border border-[#D7C2B9]/50 flex flex-col justify-between gap-3 h-full hover:-translate-y-0.5 transition-transform duration-150"
                >
                  <div className="flex flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => onInspectItem(item)}
                      className="aspect-square w-full rounded-xl overflow-hidden bg-[#F9F3EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#411902]"
                    >
                      <MenuMedia
                        item={item}
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-200"
                      />
                    </button>
                    <header>
                      <button
                        type="button"
                        onClick={() => onInspectItem(item)}
                        className="text-left font-title text-lg font-bold text-[#1D1B17] hover:text-[#411902] transition-colors"
                      >
                        {item.name}
                      </button>
                      <p className="font-body text-xs font-medium text-[#52443D] mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </header>
                  </div>

                  <footer className="flex items-center justify-between pt-3 border-t border-[#D7C2B9]/40">
                    <span className="font-title text-base font-semibold text-[#411902] tabular-nums">
                      {formatINR(item.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(item)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#411902] ${
                        isAdded
                          ? 'bg-[#1E6B43] text-white'
                          : 'bg-[#411902] text-white hover:bg-[#5C2E14]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <span>Add to Cart</span>
                      )}
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rich Visual Feature Cards: Events & Most Loved Showcase */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 pt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <article className="group relative rounded-3xl overflow-hidden min-h-[300px] bg-[#15130F] shadow-sm flex items-end">
          <SafeImage
            src={EVENT_IMAGES.birthday}
            alt="One More Scoop organised birthday event with logo-branded balloons and gelato counter"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15130F] via-[#15130F]/40 to-transparent" />
          <div className="relative z-10 p-6 sm:p-8 flex flex-col gap-2 text-white">
            <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-[#FEB693]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Branded Balloons & Live Carts</span>
            </span>
            <h2 className="font-display text-2xl font-bold">One More Scoop Event Gallery</h2>
            <p className="font-body text-xs sm:text-sm text-[#FFE6D8] max-w-md">
              Explore our cinematic showcase of birthdays, weddings, and corporate dessert bars
              styled with One More Scoop logo balloons.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="px-5 py-2.5 rounded-full bg-[#FEB693] text-[#411902] font-label text-xs font-bold hover:bg-white transition-colors"
              >
                Watch Cinematic Event Reel
              </button>
            </div>
          </div>
        </article>

        <article className="group relative rounded-3xl overflow-hidden min-h-[300px] bg-[#1D140E] shadow-sm flex items-end">
          <SafeImage
            src={STORE_IMAGES.hero}
            alt="Artisanal dessert spread with chocolate ice cream, cold coffee, and strawberry cake"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D140E] via-[#1D140E]/45 to-transparent" />
          <div className="relative z-10 p-6 sm:p-8 flex flex-col gap-2 text-white">
            <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-[#FEB693]">
              <Crown className="w-3.5 h-3.5" />
              <span>98% Repeat Order Rating</span>
            </span>
            <h2 className="font-display text-2xl font-bold">Discover Most Loved Products</h2>
            <p className="font-body text-xs sm:text-sm text-[#FFE6D8] max-w-md">
              See which flavours, pasta bowls, cakes, and guest combos customers across Renukoot and
              Sonbhadra love ordering most.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('top-picks')}
                className="px-5 py-2.5 rounded-full bg-white text-[#411902] font-label text-xs font-bold hover:bg-[#FEB693] transition-colors"
              >
                Explore Crowd Favourites
              </button>
            </div>
          </div>
        </article>
      </section>

      {/* Customer Testimonials Highlight */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 pt-10 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="font-label text-xs font-semibold text-[#A5374F]">
              4.9 ★ Rated · Verified Local Guests
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] font-bold text-[#1D1B17] mt-1">
              Loved Across Renukoot, Pipri & Sonbhadra
            </h2>
            <p className="font-body text-sm text-[#52443D] mt-1">
              Real words from families, teams, and event hosts around Hindalco Colony, Anpara,
              Shaktinagar, Obra, and Singrauli.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('reviews')}
            className="font-label text-sm font-semibold text-[#A5374F] hover:underline whitespace-nowrap shrink-0"
          >
            Read All Reviews →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {reviews.slice(0, 3).map((review) => (
            <article
              key={review.id}
              className="rounded-2xl bg-white border border-[#D7C2B9]/55 p-6 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="inline-flex items-center gap-0.5" aria-label={`${review.rating} stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < review.rating ? 'text-[#C98A1A] fill-[#C98A1A]' : 'text-[#D7C2B9]'
                      }`}
                    />
                  ))}
                </div>
                <p className="font-body text-sm text-[#1D1B17]/90 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-[#D7C2B9]/40">
                <p className="font-title text-sm font-bold text-[#1D1B17]">{review.customerName}</p>
                <p className="font-body text-xs text-[#52443D] flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#A5374F] shrink-0" />
                  <span>{review.locality}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Visit Our Store & Interactive Map */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-10">
        <div className="rounded-3xl bg-white border border-[#D7C2B9]/50 shadow-sm p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div>
              <span className="font-label text-xs font-semibold text-[#A5374F]">
                Visit Our Store · Easy Navigation
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] font-bold text-[#1D1B17] mt-1">
                Find Us in Renukoot
              </h2>
              <p className="font-body text-sm text-[#52443D] mt-2 leading-relaxed">
                Drop by Hindalco Shopping Mall for freshly churned scoops, chilled Arabica coffees,
                creamy pastas, and warm Belgian waffles—or tap directions to navigate right to our
                storefront.
              </p>
            </div>

            <div className="flex flex-col gap-3.5 pt-2 border-t border-[#D7C2B9]/40">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#411902] shrink-0 mt-1" />
                <span className="font-body text-sm text-[#1D1B17]">{STORE_LOCATION.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#411902] shrink-0" />
                <span className="font-body text-sm text-[#52443D]">{STORE_LOCATION.hours}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#411902] shrink-0" />
                <a
                  href={`tel:${STORE_LOCATION.phone.replace(/\s+/g, '')}`}
                  className="font-mono text-sm text-[#411902] hover:underline tabular-nums"
                >
                  {STORE_LOCATION.phone}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={STORE_LOCATION.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#411902] text-white font-label text-xs font-semibold shadow-sm hover:bg-[#5C2E14] transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
              <a
                href={STORE_LOCATION.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full border border-[#D7C2B9] bg-white text-[#1D1B17] font-label text-xs font-semibold hover:bg-[#F9F3EB] transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Google Maps</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <StoreMap heightClassName="h-[340px] sm:h-[380px]" />
          </div>
        </div>
      </section>
    </div>
  );
}
