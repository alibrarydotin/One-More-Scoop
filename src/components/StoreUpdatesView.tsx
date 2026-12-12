import {
  Check,
  Copy,
  Download,
  FileText,
  Layers,
  Link2,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  BULK_PACKAGES,
  CATEGORIES,
  LOCAL_AREAS,
  MENU_ITEMS,
  MOST_LOVED_COMBOS,
  MOST_LOVED_PRODUCTS,
  ORGANIZED_EVENTS,
  PROMO_OFFERS,
  STORE_LOCATION,
} from '../data/catalog';
import type { CustomerTestimonial, ViewTab } from '../types/store';

interface StoreUpdatesViewProps {
  reviews: CustomerTestimonial[];
  onNavigate: (tab: ViewTab) => void;
}

const CHANGELOG_SECTIONS: {
  num: string;
  title: string;
  routeHash: string;
  tab: ViewTab;
  summary: string;
  adminNeeds: string;
}[] = [
  {
    num: '01',
    title: 'Full-Width Branded Home Showcase',
    routeHash: '#home',
    tab: 'home',
    summary:
      'Edge-to-edge full-width signature feast hero banner featuring One More Scoop branding, quick category grid, Best Sellers, Events & Top Picks cards, local Reviews preview, and Google Map.',
    adminNeeds: 'Hero banner controls, featured Best Sellers toggles, store address/hours settings.',
  },
  {
    num: '02',
    title: '50-Item Menu Across 5 Categories (10 Each)',
    routeHash: '#menu',
    tab: 'menu',
    summary:
      'Expanded menu with 10 unique items in every category: Ice Cream (10), Cold Coffee (10), Pasta (10), Cakes & Pastries (10), Waffles & Brownies (10), each with variants, add-ons, dietary tags, and gift notes.',
    adminNeeds: 'Category & Menu CRUD (50 items), price/variant/addon editor, availability & dietary flags.',
  },
  {
    num: '03',
    title: 'Top Picks (Most Loved Products) Leaderboard',
    routeHash: '#top-picks',
    tab: 'top-picks',
    summary:
      'Dedicated crowd-favourites page highlighting #1–#6 top ordered signatures, monthly order counts, repeat-order percentages, ratings, and 1-click popular combos.',
    adminNeeds: 'Manage ranked Top Picks (#1–#6), monthly order stats, reorder %, and curated Combos.',
  },
  {
    num: '04',
    title: 'Cinematic Events Organised Gallery',
    routeHash: '#events',
    tab: 'events',
    summary:
      'Dark-theater Ken Burns photo showcase of 6 One More Scoop organised events (Birthdays, Weddings, Corporate, Carnival, Anniversary, Mall Fest) with logo signage & logo-printed balloons + lightbox view.',
    adminNeeds: 'Events Gallery manager (upload event photos, venue, guest count, setup highlights).',
  },
  {
    num: '05',
    title: 'Offers & Bulk Party Order Bookings',
    routeHash: '#offers',
    tab: 'offers',
    summary:
      'Promo codes (SCOOP20, BIRTHDAY, BREW15), Scoop Club loyalty points, 3 Bulk & Party Packages, and an interactive Bulk Order Request Form with event type, guest tier, date, and menu mix.',
    adminNeeds: 'Promo code manager, Bulk Package pricing editor, and incoming Bulk Order Inquiries inbox.',
  },
  {
    num: '06',
    title: 'Customer Reviews (Testimonials) & Local Areas',
    routeHash: '#reviews',
    tab: 'reviews',
    summary:
      '4.9★ rating scorecard, category filters, featured celebration spotlight, and interactive review submission form scoped to Renukoot, Pipri, Anpara, Shaktinagar, Obra, Robertsganj & Singrauli.',
    adminNeeds: 'Customer Reviews moderation (approve/feature/reply) and local delivery/service areas list.',
  },
  {
    num: '07',
    title: 'Cart, Checkout, Live Tracking & Google Map',
    routeHash: '#tracking',
    tab: 'tracking',
    summary:
      'Dry-ice delivery & Renukoot Flagship pickup toggle, 4-stage live order tracker, and Google Maps pin at Shop No.2 Hindalco Shopping Mall, Renukoot (+91 8417990890).',
    adminNeeds: 'Live Order queue with 4-stage status updater (Confirmed → Packed → Out/Ready → Completed).',
  },
];

export function StoreUpdatesView({ reviews, onNavigate }: StoreUpdatesViewProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return '/#updates';
    return `${window.location.origin}/#updates`;
  }, []);

  const adminBriefText = useMemo(() => {
    const categoryLines = CATEGORIES.map((cat) => {
      const count = MENU_ITEMS.filter((i) => i.category === cat.id).length;
      return `- ${cat.title} (${cat.id}): ${count} items`;
    }).join('\n');

    const promoLines = PROMO_OFFERS.map(
      (p) => `- ${p.code}: ${p.title} (Min Rs ${p.minSubtotal})`
    ).join('\n');

    const bulkLines = BULK_PACKAGES.map(
      (b) => `- ${b.title} (${b.audience}, starts at Rs ${b.startingPrice}, ${b.savingsBadge})`
    ).join('\n');

    return [
      'ONE MORE SCOOP — LANDING PAGE UPDATES & ADMIN PANEL SYNC BRIEF',
      '================================================================',
      `Store Name: ${STORE_LOCATION.name}`,
      `Address: ${STORE_LOCATION.address}`,
      `Hours: ${STORE_LOCATION.hours} | Mobile: ${STORE_LOCATION.phone}`,
      `Map Coordinates: ${STORE_LOCATION.coordinates.lat}, ${STORE_LOCATION.coordinates.lng}`,
      `Local Service Areas: ${LOCAL_AREAS.join(', ')}`,
      '',
      'PAGES & ROUTES ADDED / UPDATED:',
      '- Home (#home): Full-width branded signature feast banner + Categories + Best Sellers + Events & Top Picks cards + Local Reviews strip + Google Map',
      '- Menu (#menu): 50 items total (10 per category) with variants, add-ons, dietary filters, favourites, and gift notes',
      '- Top Picks (#top-picks): #1-#6 Most Loved Products leaderboard, monthly order counts, reorder %, and 3 Guest Combos',
      '- Events (#events): Cinematic Ken Burns photo reel & lightbox of 6 organised events with One More Scoop logo & branded balloons',
      '- Offers (#offers): Promo codes + 3 Bulk/Party packages + interactive Bulk Order Booking Form',
      '- Reviews (#reviews): 4.9/5 guest scorecard, topic filters, featured spotlight, and interactive Submit Review form',
      '- About (#about), Contact (#contact), Live Order Tracking (#tracking)',
      '',
      'MENU CATEGORIES (50 ITEMS TOTAL):',
      categoryLines,
      '',
      'PROMO CODES:',
      promoLines,
      '',
      'BULK & PARTY PACKAGES:',
      bulkLines,
      '',
      `ORGANISED EVENTS GALLERY: ${ORGANIZED_EVENTS.length} events`,
      `MOST LOVED RANKS: ${MOST_LOVED_PRODUCTS.length} ranked dishes + ${MOST_LOVED_COMBOS.length} combos`,
      `CUSTOMER TESTIMONIALS: ${reviews.length} local reviews`,
      '',
      'ADMIN PANEL FEATURES NEEDED TO MANAGE THIS WEBSITE:',
      '1. Live Orders Dashboard (status steps 1-4: Confirmed, Scooped & Packed, Out/Ready, Delivered/Picked Up)',
      '2. Menu & Category Manager (5 categories x 10 items = 50 items, prices, variants, add-ons, bestSeller flag)',
      '3. Bulk & Event Bookings Inbox (event type, guest tier, menu mix, date, venue, phone, notes)',
      '4. Events Gallery & Promo Code Manager (SCOOP20, BIRTHDAY, BREW15 + Bulk Packages)',
      '5. Top Picks Leaderboard & Customer Reviews Moderation (feature/approve local reviews)',
    ].join('\n');
  }, [reviews.length]);

  const copyTextWithFallback = async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
      } catch {
        return false;
      }
    }
  };

  const handleCopyLink = async () => {
    if (await copyTextWithFallback(shareUrl)) {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    }
  };

  const handleCopyBrief = async () => {
    if (await copyTextWithFallback(adminBriefText)) {
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2000);
    }
  };

  const handleDownloadJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      store: STORE_LOCATION,
      localServiceAreas: LOCAL_AREAS,
      pages: CHANGELOG_SECTIONS.map((s) => ({
        title: s.title,
        route: s.routeHash,
        summary: s.summary,
        adminCapabilitiesNeeded: s.adminNeeds,
      })),
      categories: CATEGORIES.map((c) => ({
        id: c.id,
        title: c.title,
        itemCount: MENU_ITEMS.filter((m) => m.category === c.id).length,
      })),
      menuItemsSummary: MENU_ITEMS.map((m) => ({
        id: m.id,
        name: m.name,
        category: m.category,
        priceINR: m.price,
        bestSeller: Boolean(m.bestSeller),
        dietary: m.dietary,
      })),
      promoOffers: PROMO_OFFERS,
      bulkPackages: BULK_PACKAGES,
      organizedEvents: ORGANIZED_EVENTS.map((e) => ({
        id: e.id,
        title: e.title,
        venue: e.venue,
        guestCount: e.guestCount,
        categoryTag: e.categoryTag,
      })),
      mostLovedProducts: MOST_LOVED_PRODUCTS,
      mostLovedCombos: MOST_LOVED_COMBOS,
      testimonialsCount: reviews.length,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'one-more-scoop-storefront-updates.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#FFF8F0]">
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-10 flex flex-col gap-8">
        {/* Top Handoff & Share Link Card */}
        <div className="rounded-3xl bg-[#1C140F] text-white p-6 sm:p-10 shadow-lg flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 text-[#FEB693] font-label text-xs font-semibold">
                <Layers className="w-4 h-4" />
                <span>Storefront Changelog & Admin Panel Sync Link</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
                One More Scoop · What&apos;s New & Admin Sync Brief
              </h1>
              <p className="font-body text-sm text-[#FFE6D8]/90 leading-relaxed">
                Share this page link or copy the complete Admin Sync Brief below to connect your
                Admin Panel with every new page, 50 menu items, bulk order form, events gallery, and
                local review system.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={handleCopyBrief}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-label text-xs font-bold transition-colors whitespace-nowrap ${
                  copiedBrief
                    ? 'bg-[#1E6B43] text-white'
                    : 'bg-[#FEB693] text-[#411902] hover:bg-white'
                }`}
              >
                {copiedBrief ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedBrief ? 'Admin Brief Copied!' : 'Copy Full Admin Brief'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 bg-white/10 text-white font-label text-xs font-semibold hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Download JSON Spec</span>
              </button>
            </div>
          </div>

          {/* Direct Shareable URL Bar */}
          <div className="rounded-2xl bg-white/8 border border-white/15 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Link2 className="w-4 h-4 text-[#FEB693] shrink-0" />
              <span className="font-mono text-xs sm:text-sm text-[#FFE6D8] truncate">
                {shareUrl}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#411902] font-label text-xs font-bold hover:bg-[#FEB693] transition-colors whitespace-nowrap shrink-0"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Link Copied' : 'Copy Share Link'}</span>
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Menu Items', value: `${MENU_ITEMS.length} (10×5)` },
            { label: 'Organised Events', value: `${ORGANIZED_EVENTS.length} Reels` },
            { label: 'Bulk & Promo Offers', value: `${PROMO_OFFERS.length + BULK_PACKAGES.length}` },
            { label: 'Local Reviews', value: `${reviews.length} Verified` },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white border border-[#D7C2B9]/55 p-4 shadow-sm"
            >
              <span className="font-body text-xs text-[#85746C] block">{stat.label}</span>
              <span className="font-display text-xl sm:text-2xl font-bold text-[#411902] tabular-nums mt-0.5 block">
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* Visual Changelog Cards */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#A5374F]" />
            <h2 className="font-headline text-2xl font-bold text-[#1D1B17]">
              Complete List of New Storefront Features
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {CHANGELOG_SECTIONS.map((item) => (
              <article
                key={item.num}
                className="rounded-2xl bg-white border border-[#D7C2B9]/55 p-6 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#A5374F]">
                      UPDATE {item.num} · {item.routeHash}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.tab)}
                      className="font-label text-xs font-semibold text-[#411902] hover:underline"
                    >
                      Open Page →
                    </button>
                  </div>
                  <h3 className="font-title text-lg font-bold text-[#1D1B17]">{item.title}</h3>
                  <p className="font-body text-sm text-[#52443D] leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F9F3EB] border border-[#D7C2B9]/40 p-3.5 text-xs text-[#411902]">
                  <span className="font-semibold block text-[#A5374F] mb-0.5">
                    Admin Panel Module Required:
                  </span>
                  <span>{item.adminNeeds}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Copyable Plain-Text Brief Preview */}
        <div className="rounded-3xl bg-white border border-[#D7C2B9]/60 p-6 sm:p-8 shadow-sm flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#411902]" />
              <h2 className="font-headline text-xl font-bold text-[#1D1B17]">
                Ready-to-Paste Admin Panel Specification
              </h2>
            </div>
            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#411902] text-white font-label text-xs font-semibold hover:bg-[#5C2E14] transition-colors"
            >
              {copiedBrief ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedBrief ? 'Copied!' : 'Copy Text Brief'}</span>
            </button>
          </div>

          <pre className="rounded-2xl bg-[#FFFDF9] border border-[#D7C2B9]/60 p-4 sm:p-5 font-mono text-xs text-[#1D1B17] overflow-x-auto leading-relaxed whitespace-pre-wrap">
            {adminBriefText}
          </pre>

          <div className="flex items-center gap-2 text-xs text-[#52443D]">
            <MapPin className="w-3.5 h-3.5 text-[#A5374F] shrink-0" />
            <span>
              Flagship Storefront: {STORE_LOCATION.address} · {STORE_LOCATION.phone}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
