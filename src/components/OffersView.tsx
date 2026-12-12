import {
  Calendar,
  Check,
  CheckCircle2,
  Gift,
  Package,
  Phone,
  Sparkles,
  Tag,
  Users,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { BULK_PACKAGES, PROMO_OFFERS, STORE_LOCATION, formatINR } from '../data/catalog';
import type { BulkPackage, ViewTab } from '../types/store';

export interface BulkInquiryPreset {
  type: string;
  guests: string;
  packageTitle?: string;
}

interface OffersViewProps {
  appliedPromoCode: string | null;
  onApplyPromo: (code: string) => void;
  rewardsPoints: number;
  onNavigate: (tab: ViewTab) => void;
  bulkPreset?: BulkInquiryPreset | null;
  onClearBulkPreset?: () => void;
}

const EVENT_TYPES = [
  'Birthday Party',
  'Wedding / Reception',
  'Office & Corporate',
  'Carnival & School Fest',
  'Anniversary Soirée',
  'Family Gathering',
];

const GUEST_TIERS = [
  { label: '15–25 Guests', discount: '15% Bulk Savings', balloons: 'Tabletop Logo Balloons' },
  { label: '25–50 Guests', discount: '20% Bulk Savings', balloons: 'Complimentary Logo Balloon Bunch' },
  { label: '30–75 Guests', discount: '18% Corporate Discount', balloons: 'Logo Balloon Pillars Included' },
  { label: '75–150 Guests', discount: '25% Event Tier + Setup', balloons: 'Full Branded Balloon Arch' },
  { label: '150+ Guests', discount: 'Custom Live Cart Quote', balloons: 'Full Branded Cart + Balloon Arch' },
];

const BULK_MENU_MIX = [
  'Ice Cream Tubs',
  'Cold Coffee Bottles',
  'Hot Pasta Bowls',
  'Celebration Cakes',
  'Waffles & Brownies',
  'Logo Balloon Setup',
];

export function OffersView({
  appliedPromoCode,
  onApplyPromo,
  rewardsPoints,
  onNavigate,
  bulkPreset,
  onClearBulkPreset,
}: OffersViewProps) {
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);
  const [eventType, setEventType] = useState<string>('Birthday Party');
  const [guestTier, setGuestTier] = useState<string>('25–50 Guests');
  const [selectedMix, setSelectedMix] = useState<string[]>([
    'Ice Cream Tubs',
    'Celebration Cakes',
    'Logo Balloon Setup',
  ]);
  const [eventDate, setEventDate] = useState<string>('');
  const [venue, setVenue] = useState<string>('');
  const [contactName, setContactName] = useState<string>('');
  const [contactPhone, setContactPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [submittedRef, setSubmittedRef] = useState<{
    refId: string;
    eventType: string;
    guestTier: string;
    date: string;
    mix: string[];
  } | null>(null);

  useEffect(() => {
    if (!bulkPreset) return;
    setEventType(bulkPreset.type);
    setGuestTier(bulkPreset.guests);
    setSubmittedRef(null);
    if (bulkPreset.packageTitle) {
      setNotes(`Interested in setup inspired by: ${bulkPreset.packageTitle}`);
    }
    const timer = window.setTimeout(() => {
      const el = document.getElementById('bulk-order-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 90);
    onClearBulkPreset?.();
    return () => window.clearTimeout(timer);
  }, [bulkPreset, onClearBulkPreset]);

  const activeTierInfo =
    GUEST_TIERS.find((t) => t.label === guestTier) ?? GUEST_TIERS[1];

  const handleSelectPackage = (pkg: BulkPackage) => {
    setSelectedPackageId(pkg.id);
    setEventType(pkg.defaultType);
    setGuestTier(pkg.defaultGuests);
    setSubmittedRef(null);
    if (pkg.id === 'office-pasta-coffee-box') {
      setSelectedMix(['Hot Pasta Bowls', 'Cold Coffee Bottles', 'Waffles & Brownies']);
    } else if (pkg.id === 'grand-live-gelato-cart') {
      setSelectedMix(['Ice Cream Tubs', 'Waffles & Brownies', 'Logo Balloon Setup']);
    } else {
      setSelectedMix(['Ice Cream Tubs', 'Celebration Cakes', 'Logo Balloon Setup']);
    }
    const formEl = document.getElementById('bulk-order-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleMixItem = (label: string) => {
    setSelectedMix((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleBulkSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) return;
    const refId = `BLK-${Math.floor(2100 + Math.random() * 7800)}`;
    setSubmittedRef({
      refId,
      eventType,
      guestTier,
      date: eventDate || 'Flexible / To be confirmed',
      mix: selectedMix.length > 0 ? selectedMix : ['Custom Assortment'],
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-6 py-10 flex flex-col gap-10">
      {/* Scoop Club Hero Banner */}
      <div className="rounded-3xl bg-white border border-[#D7C2B9]/50 p-6 sm:p-10 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-xl">
          <div className="inline-flex items-center gap-2 text-[#A5374F] font-label text-xs font-semibold">
            <Gift className="w-4 h-4" />
            <span>Scoop Club & Flagship Offers</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1D1B17]">
            Sweet Perks, Bulk Boxes & Event Savings
          </h1>
          <p className="font-body text-sm sm:text-base text-[#52443D] leading-relaxed">
            Apply any active Renukoot flagship code straight to your bag, or book discounted bulk
            orders with One More Scoop branded setups for parties and corporate events.
          </p>
        </div>

        <div className="rounded-2xl bg-[#F9F3EB] border border-[#D7C2B9]/50 p-5 min-w-[240px] flex flex-col gap-1">
          <span className="font-label text-xs font-semibold text-[#52443D]">
            Your Scoop Club Balance
          </span>
          <span className="font-display text-3xl font-bold text-[#411902] tabular-nums">
            {rewardsPoints} pts
          </span>
          <span className="font-body text-xs text-[#85746C]">
            100 pts = ₹50 off any sundae, pasta, or cake
          </span>
        </div>
      </div>

      {/* Promo Code Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {PROMO_OFFERS.map((offer) => {
          const isApplied = appliedPromoCode === offer.code;
          return (
            <article
              key={offer.code}
              className="rounded-2xl bg-white border border-[#D7C2B9]/50 p-6 shadow-sm flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#411902] bg-[#F9F3EB] px-3 py-1 rounded-md border border-[#D7C2B9]/60">
                    <Tag className="w-3.5 h-3.5 text-[#A5374F]" />
                    {offer.code}
                  </span>
                  <span className="font-body text-xs text-[#85746C] tabular-nums">
                    Min {formatINR(offer.minSubtotal)}
                  </span>
                </div>

                <h2 className="font-headline text-xl font-bold text-[#1D1B17]">{offer.title}</h2>
                <p className="font-body text-sm text-[#52443D] leading-relaxed">
                  {offer.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D7C2B9]/40 flex items-center justify-between gap-3">
                <span className="font-body text-xs text-[#85746C]">{offer.validUntil}</span>
                <button
                  type="button"
                  onClick={() => onApplyPromo(offer.code)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isApplied
                      ? 'bg-[#1E6B43] text-white'
                      : 'bg-[#411902] text-white hover:bg-[#5C2E14]'
                  }`}
                >
                  {isApplied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Applied</span>
                    </>
                  ) : (
                    <span>Apply Code</span>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bulk & Party Orders Section */}
      <div className="flex flex-col gap-6 pt-4 border-t border-[#D7C2B9]/50">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="font-label text-xs font-semibold text-[#A5374F]">
              Bulk Orders & Event Catering · Up to 25% Off
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D1B17] mt-1">
              Bulk & Party Order Packages
            </h2>
            <p className="font-body text-sm text-[#52443D] mt-1">
              From birthday party tubs and corporate pasta-coffee spreads to live gelato carts with
              One More Scoop logo balloons across Renukoot & Sonbhadra.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('events')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D7C2B9] bg-white text-[#411902] font-label text-xs font-semibold hover:bg-[#F9F3EB] transition-colors whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#A5374F]" />
            <span>See Event Gallery</span>
          </button>
        </div>

        {/* 3 Curated Bulk Packages */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {BULK_PACKAGES.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;
            return (
              <article
                key={pkg.id}
                className={`rounded-2xl bg-white p-6 border shadow-sm flex flex-col justify-between gap-5 transition-colors ${
                  isSelected
                    ? 'border-[#411902] ring-1 ring-[#411902]/25'
                    : 'border-[#D7C2B9]/50'
                }`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-xs font-semibold text-[#1E6B43]">
                      {pkg.savingsBadge}
                    </span>
                    <span className="font-title text-base font-bold text-[#411902] tabular-nums">
                      From {formatINR(pkg.startingPrice)}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-headline text-xl font-bold text-[#1D1B17]">{pkg.title}</h3>
                    <p className="font-body text-xs text-[#85746C] mt-0.5">{pkg.audience}</p>
                  </div>

                  <ul className="flex flex-col gap-2 pt-2 border-t border-[#D7C2B9]/40">
                    {pkg.includes.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2 font-body text-xs text-[#52443D] leading-relaxed"
                      >
                        <Check className="w-3.5 h-3.5 text-[#1E6B43] shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPackage(pkg)}
                  className={`w-full py-2.5 px-4 rounded-full font-label text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-[#1E6B43] text-white'
                      : 'bg-[#411902] text-white hover:bg-[#5C2E14]'
                  }`}
                >
                  {isSelected ? 'Selected in Form Below' : 'Select Package & Book'}
                </button>
              </article>
            );
          })}
        </div>

        {/* Interactive Bulk Order Booking Form */}
        <div
          id="bulk-order-form"
          className="rounded-3xl bg-white border border-[#D7C2B9]/60 shadow-sm p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 text-[#A5374F] font-label text-xs font-semibold">
              <Package className="w-4 h-4" />
              <span>Direct Bulk & Party Booking</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1D1B17]">
              Request a Custom Bulk Order
            </h3>
            <p className="font-body text-sm text-[#52443D] leading-relaxed">
              Planning a birthday, office treat, wedding dessert counter, or college fest? Choose
              your guest tier and menu mix—our Renukoot kitchen confirms availability within 30
              minutes.
            </p>

            <div className="rounded-2xl bg-[#F9F3EB] border border-[#D7C2B9]/50 p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-xs font-semibold text-[#52443D]">
                  Active Tier Advantage
                </span>
                <span className="font-title text-xs font-bold text-[#1E6B43]">
                  {activeTierInfo.discount}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#411902] font-medium">
                <Users className="w-4 h-4 text-[#A5374F] shrink-0" />
                <span>{guestTier}</span>
                <span aria-hidden="true">·</span>
                <span>{activeTierInfo.balloons}</span>
              </div>
              <div className="pt-2 border-t border-[#D7C2B9]/50 flex items-center gap-2 text-xs text-[#52443D]">
                <Phone className="w-3.5 h-3.5 text-[#411902] shrink-0" />
                <span>
                  Urgent event today? Call{' '}
                  <a
                    href={`tel:${STORE_LOCATION.phone.replace(/\s+/g, '')}`}
                    className="font-mono font-semibold text-[#411902] underline tabular-nums"
                  >
                    {STORE_LOCATION.phone}
                  </a>
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submittedRef ? (
              <div className="rounded-2xl bg-[#F9F3EB] border border-[#1E6B43]/30 p-6 sm:p-8 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#1E6B43] text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#1E6B43]">
                      BULK INQUIRY #{submittedRef.refId}
                    </p>
                    <h4 className="font-display text-2xl font-bold text-[#1D1B17]">
                      Bulk Order Request Received!
                    </h4>
                  </div>
                </div>

                <p className="font-body text-sm text-[#52443D] leading-relaxed">
                  Thank you, <strong className="text-[#1D1B17]">{contactName}</strong>. Our
                  Renukoot catering coordinator will reach out on{' '}
                  <span className="font-mono text-[#411902]">{contactPhone}</span> with your custom
                  bulk invoice and balloon setup plan.
                </p>

                <div className="rounded-xl bg-white border border-[#D7C2B9]/50 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[#85746C] block">Event & Guest Tier</span>
                    <span className="font-semibold text-[#1D1B17]">
                      {submittedRef.eventType} · {submittedRef.guestTier}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#85746C] block">Preferred Date</span>
                    <span className="font-semibold text-[#1D1B17]">{submittedRef.date}</span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-[#85746C] block">Menu & Setup Selection</span>
                    <span className="font-semibold text-[#411902]">
                      {submittedRef.mix.join(' · ')}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-5 py-2.5 rounded-full bg-[#411902] text-white font-label text-xs font-semibold hover:bg-[#5C2E14] transition-colors"
                  >
                    Submit Another Bulk Order
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('events')}
                    className="px-5 py-2.5 rounded-full border border-[#D7C2B9] bg-white text-[#1D1B17] font-label text-xs font-semibold hover:bg-[#FFF8F0] transition-colors"
                  >
                    View Event Photos
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBulkSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-[#1D1B17]">
                      Occasion / Order Type
                    </span>
                    <select
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-[#1D1B17]">
                      Guest Count / Box Tier
                    </span>
                    <select
                      value={guestTier}
                      onChange={(e) => setGuestTier(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                    >
                      {GUEST_TIERS.map((tier) => (
                        <option key={tier.label} value={tier.label}>
                          {tier.label} ({tier.discount})
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-label text-xs font-semibold text-[#1D1B17]">
                    Select Menu & Setup Categories
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {BULK_MENU_MIX.map((item) => {
                      const active = selectedMix.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleMixItem(item)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border font-label text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-[#411902] border-[#411902] text-white'
                              : 'bg-white border-[#D7C2B9] text-[#52443D] hover:border-[#411902]/60'
                          }`}
                        >
                          {active && <Check className="w-3 h-3" />}
                          <span>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-[#1D1B17] inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#A5374F]" />
                      <span>Event / Delivery Date</span>
                    </span>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-[#1D1B17]">
                      Venue / Delivery Area
                    </span>
                    <input
                      type="text"
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      placeholder="e.g. Hindalco Colony, Renukoot"
                      className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] placeholder:text-[#85746C] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-[#1D1B17]">
                      Your Name
                    </span>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full Name"
                      className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs font-semibold text-[#1D1B17]">
                      Mobile Number
                    </span>
                    <input
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#411902]"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-[#1D1B17]">
                    Flavour Preferences & Balloon Setup Notes (Optional)
                  </span>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Need 3kg Berry Ganache cake, 40 pasta bowls, and logo balloon arch"
                    className="px-3.5 py-2.5 rounded-xl border border-[#D7C2B9] bg-[#FFFDF9] text-sm text-[#1D1B17] placeholder:text-[#85746C] focus:outline-none focus:ring-2 focus:ring-[#411902]"
                  />
                </label>

                <button
                  type="submit"
                  className="mt-1 w-full sm:w-fit px-8 py-3 rounded-full bg-[#411902] text-white font-label text-sm font-semibold shadow-sm hover:bg-[#5C2E14] transition-colors"
                >
                  Confirm Bulk Order Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="px-6 py-3 rounded-full border border-[#D7C2B9] bg-white text-[#1D1B17] font-label text-sm font-semibold hover:bg-[#F9F3EB] transition-colors"
        >
          Browse Menu to Use Your Offer
        </button>
      </div>
    </section>
  );
}
