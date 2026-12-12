import {
  Award,
  CheckCircle2,
  MapPin,
  MessageSquarePlus,
  Quote,
  Sparkles,
  Star,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { LOCAL_AREAS } from '../data/catalog';
import type { CustomerTestimonial, ReviewTopic, ViewTab } from '../types/store';

interface TestimonialsViewProps {
  reviews: CustomerTestimonial[];
  onAddReview: (review: Omit<CustomerTestimonial, 'id' | 'visitDate'>) => void;
  onNavigate: (tab: ViewTab) => void;
}

const TOPICS: ('All' | ReviewTopic)[] = [
  'All',
  'Ice Cream & Waffles',
  'Pasta & Cold Coffee',
  'Events & Bulk Orders',
  'Cakes & Gifting',
];

function getInitials(name: string): string {
  const cleaned = name.replace(/Dr\.|Er\./gi, '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'OM';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function StarRow({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const cls = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${cls} ${i < rating ? 'text-[#C98A1A] fill-[#C98A1A]' : 'text-[#D7C2B9]'}`}
        />
      ))}
    </div>
  );
}

export function TestimonialsView({
  reviews,
  onAddReview,
  onNavigate,
}: TestimonialsViewProps) {
  const [selectedTopic, setSelectedTopic] = useState<'All' | ReviewTopic>('All');
  const [customerName, setCustomerName] = useState('');
  const [locality, setLocality] = useState<string>(LOCAL_AREAS[0]);
  const [topic, setTopic] = useState<ReviewTopic>('Ice Cream & Waffles');
  const [occasionOrOrder, setOccasionOrOrder] = useState('');
  const [rating, setRating] = useState<5 | 4>(5);
  const [quote, setQuote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const featuredReview = useMemo(
    () => reviews.find((r) => r.featured) ?? reviews[0],
    [reviews]
  );

  const filteredReviews = useMemo(() => {
    if (selectedTopic === 'All') return reviews;
    return reviews.filter((r) => r.topic === selectedTopic);
  }, [reviews, selectedTopic]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !quote.trim()) return;
    onAddReview({
      customerName: customerName.trim(),
      locality,
      topic,
      occasionOrOrder: occasionOrOrder.trim() || 'Renukoot Flagship Order',
      rating,
      quote: quote.trim(),
    });
    setCustomerName('');
    setOccasionOrOrder('');
    setQuote('');
    setSubmitted(true);
    setSelectedTopic('All');
  };

  return (
    <div className="bg-[#FFF8F0]">
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-10 flex flex-col gap-10">
        {/* Executive Header & Rating Scorecard */}
        <div className="rounded-3xl bg-white border border-[#D7C2B9]/60 shadow-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 text-[#A5374F] font-label text-xs font-semibold">
              <Award className="w-4 h-4" />
              <span>Verified Guest Reviews · Renukoot & Sonbhadra</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1D1B17] text-balance">
              Loved Across Renukoot, Pipri, Anpara & Sonbhadra
            </h1>
            <p className="font-body text-sm sm:text-base text-[#52443D] leading-relaxed max-w-2xl">
              From evening family scoops at Hindalco Shopping Mall to live gelato carts in
              Shaktinagar, Obra, Robertsganj, and Singrauli—read genuine feedback from our local
              guests.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  const formEl = document.getElementById('write-review-form');
                  formEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="px-5 py-2.5 rounded-full bg-[#411902] text-white font-label text-xs font-semibold hover:bg-[#5C2E14] transition-colors"
              >
                Write a Review
              </button>
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="px-5 py-2.5 rounded-full border border-[#D7C2B9] bg-white text-[#1D1B17] font-label text-xs font-semibold hover:bg-[#F9F3EB] transition-colors"
              >
                Explore Event Gallery
              </button>
            </div>
          </div>

          {/* Store Rating Scorecard */}
          <div className="lg:col-span-5 rounded-2xl bg-[#F9F3EB] border border-[#D7C2B9]/60 p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#D7C2B9]/50">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold text-[#411902] tabular-nums">
                    4.9
                  </span>
                  <span className="font-body text-sm text-[#85746C]">/ 5.0</span>
                </div>
                <div className="mt-1">
                  <StarRow rating={5} size="md" />
                </div>
              </div>
              <div className="text-right">
                <p className="font-title text-sm font-bold text-[#1D1B17]">520+ Local Reviews</p>
                <p className="font-body text-xs text-[#52443D]">
                  Renukoot & Sonbhadra Region
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 text-xs">
              {[
                { label: 'Fresh Taste & Quality', score: '4.9', pct: '98%' },
                { label: 'Event & Logo Balloon Setup', score: '5.0', pct: '100%' },
                { label: 'Dry-Ice Packing & Delivery', score: '4.9', pct: '96%' },
              ].map((metric) => (
                <div key={metric.label} className="flex flex-col gap-1">
                  <div className="flex justify-between font-medium text-[#1D1B17]">
                    <span>{metric.label}</span>
                    <span className="font-mono text-[#411902] tabular-nums">{metric.score}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#411902]"
                      style={{ width: metric.pct }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Spotlight Featured Testimonial */}
        {featuredReview && (
          <article className="rounded-3xl bg-[#411902] text-white p-6 sm:p-10 shadow-md relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 flex flex-col gap-4 relative z-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-[#FEB693]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Featured Celebration Feedback</span>
                </span>
                <StarRow rating={featuredReview.rating} size="md" />
              </div>

              <blockquote className="font-display text-xl sm:text-2xl leading-relaxed text-[#FFF8F0]">
                &ldquo;{featuredReview.quote}&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#FFE6D8] pt-1">
                <span className="font-title font-bold text-white text-sm">
                  {featuredReview.customerName}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#FEB693]" />
                  {featuredReview.locality}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#FEB693]">{featuredReview.occasionOrOrder}</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end relative z-10">
              <div className="rounded-2xl bg-white/10 border border-white/15 p-5 flex flex-col gap-3 max-w-xs w-full">
                <Quote className="w-6 h-6 text-[#FEB693]" />
                <p className="font-body text-xs text-[#FFE6D8] leading-relaxed">
                  Planning a birthday, office treat, or wedding dessert bar in Renukoot or nearby
                  areas?
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('offers')}
                  className="px-4 py-2.5 rounded-full bg-[#FEB693] text-[#411902] font-label text-xs font-bold hover:bg-white transition-colors w-fit"
                >
                  Book Bulk & Event Setup
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D7C2B9]/50 pb-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Review categories">
            {TOPICS.map((t) => {
              const active = selectedTopic === t;
              const count =
                t === 'All'
                  ? reviews.length
                  : reviews.filter((r) => r.topic === t).length;
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTopic(t)}
                  className={`px-4 py-2 rounded-full font-label text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#411902] text-white'
                      : 'bg-white border border-[#D7C2B9] text-[#52443D] hover:text-[#411902]'
                  }`}
                >
                  {t} ({count})
                </button>
              );
            })}
          </div>

          <span className="font-body text-xs text-[#85746C]">
            Showing {filteredReviews.length} verified guest stories
          </span>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl bg-white border border-[#D7C2B9]/55 p-6 shadow-sm flex flex-col justify-between gap-5 hover:-translate-y-0.5 transition-transform duration-150"
            >
              <div className="flex flex-col gap-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#F9F3EB] border border-[#D7C2B9]/70 flex items-center justify-center font-display text-sm font-bold text-[#411902] shrink-0">
                      {getInitials(review.customerName)}
                    </div>
                    <div>
                      <h2 className="font-title text-base font-bold text-[#1D1B17] leading-snug">
                        {review.customerName}
                      </h2>
                      <p className="font-body text-xs text-[#52443D] inline-flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#A5374F] shrink-0" />
                        <span>{review.locality}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <StarRow rating={review.rating} />
                  <span className="inline-flex items-center gap-1 font-label text-[11px] font-semibold text-[#1E6B43]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Guest · {review.visitDate}</span>
                  </span>
                </div>

                <p className="font-body text-sm text-[#1D1B17]/90 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-[#D7C2B9]/40 flex flex-col gap-0.5">
                <span className="font-label text-[11px] font-semibold text-[#A5374F]">
                  {review.topic}
                </span>
                <span className="font-body text-xs text-[#52443D]">
                  {review.occasionOrOrder}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Share Your Experience Form */}
        <div
          id="write-review-form"
          className="rounded-3xl bg-white border border-[#D7C2B9]/60 shadow-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 text-[#A5374F] font-label text-xs font-semibold">
              <MessageSquarePlus className="w-4 h-4" />
              <span>Share Your Feedback</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D1B17]">
              Visited One More Scoop Recently?
            </h2>
            <p className="font-body text-sm text-[#52443D] leading-relaxed">
              Tell neighbours across Renukoot, Pipri, Anpara, Shaktinagar, Obra, and Singrauli
              about your favourite scoop, pasta bowl, cold coffee, or celebration setup.
            </p>
          </div>

          <div className="lg:col-span-7">
            {submitted && (
              <div className="mb-4 rounded-2xl bg-[#F9F3EB] border border-[#1E6B43]/30 p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-sm text-[#1D1B17]">
                  <CheckCircle2 className="w-5 h-5 text-[#1E6B43] shrink-0" />
                  <span>
                    Thank you! Your review is now live in the guest stories grid above.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="font-label text-xs font-semibold text-[#411902] underline shrink-0"
                >
                  Dismiss
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-[#1D1B17]">Your Name</span>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Aditya Srivastava"
                    className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-[#1D1B17]">
                    Your Locality (Renukoot / Sonbhadra Area)
                  </span>
                  <select
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                  >
                    {LOCAL_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-[#1D1B17]">
                    Experience Category
                  </span>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as ReviewTopic)}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                  >
                    <option value="Ice Cream & Waffles">Ice Cream & Waffles</option>
                    <option value="Pasta & Cold Coffee">Pasta & Cold Coffee</option>
                    <option value="Events & Bulk Orders">Events & Bulk Orders</option>
                    <option value="Cakes & Gifting">Cakes & Gifting</option>
                  </select>
                </label>

                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-[#1D1B17]">Rating</span>
                  <div className="flex items-center gap-2 h-[42px]">
                    {([5, 4] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRating(r)}
                        className={`flex-1 h-full rounded-xl border font-label text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                          rating === r
                            ? 'bg-[#F9F3EB] border-[#411902] text-[#411902]'
                            : 'bg-white border-[#D7C2B9] text-[#52443D]'
                        }`}
                      >
                        <Star className="w-3.5 h-3.5 text-[#C98A1A] fill-[#C98A1A]" />
                        <span>{r}.0 Stars</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-[#1D1B17]">
                  What Did You Order or Celebrate?
                </span>
                <input
                  type="text"
                  value={occasionOrOrder}
                  onChange={(e) => setOccasionOrOrder(e.target.value)}
                  placeholder="e.g. Mango Saffron Gelato & Creamy Alfredo Pasta"
                  className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-xs font-semibold text-[#1D1B17]">
                  Your Feedback
                </span>
                <textarea
                  required
                  rows={3}
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="Share what you loved about the taste, ambience, or event balloons..."
                  className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                />
              </label>

              <button
                type="submit"
                className="self-start px-7 py-3 rounded-full bg-[#411902] text-white font-label text-sm font-semibold shadow-sm hover:bg-[#5C2E14] transition-colors"
              >
                Publish Review
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
