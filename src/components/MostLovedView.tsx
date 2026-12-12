import {
  Award,
  Check,
  Crown,
  Flame,
  Heart,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import {
  MENU_ITEMS,
  MOST_LOVED_COMBOS,
  MOST_LOVED_PRODUCTS,
  formatINR,
} from '../data/catalog';
import type { MenuItem, ViewTab } from '../types/store';
import { MenuMedia } from './MenuArtwork';

interface MostLovedViewProps {
  onQuickAdd: (item: MenuItem) => void;
  onInspectItem: (item: MenuItem) => void;
  favorites: string[];
  onToggleFavorite: (itemId: string) => void;
  onNavigate: (tab: ViewTab) => void;
}

export function MostLovedView({
  onQuickAdd,
  onInspectItem,
  favorites,
  onToggleFavorite,
  onNavigate,
}: MostLovedViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [spotlightRank, setSpotlightRank] = useState(0);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [addedComboId, setAddedComboId] = useState<string | null>(null);

  const rankedEntries = MOST_LOVED_PRODUCTS.map((entry) => ({
    ...entry,
    item: MENU_ITEMS.find((m) => m.id === entry.itemId) ?? MENU_ITEMS[0],
  }));

  const spotlight = rankedEntries[spotlightRank] ?? rankedEntries[0];

  const handleQuickAdd = (item: MenuItem, tagId?: string) => {
    onQuickAdd(item);
    const key = tagId ?? item.id;
    setRecentlyAddedId(key);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === key ? null : prev));
    }, 950);
  };

  const handleAddCombo = (comboId: string, items: MenuItem[]) => {
    items.forEach((item) => onQuickAdd(item));
    setAddedComboId(comboId);
    window.setTimeout(() => {
      setAddedComboId((prev) => (prev === comboId ? null : prev));
    }, 1100);
  };

  return (
    <div className="bg-[#FFF8F0]">
      {/* Dark Chocolate Hall-of-Fame Hero Spotlight */}
      <section className="bg-[#1C140F] text-white relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-32 right-0 w-[460px] h-[460px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #FEB693 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-32 -left-16 w-[380px] h-[380px] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #A5374F 0%, transparent 70%)' }}
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-10 sm:py-14 relative z-10 flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[#FEB693] font-label text-xs font-semibold tracking-wide">
                <Crown className="w-4 h-4" />
                <span>Most Loved by Renukoot & Sonbhadra</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] font-bold text-white mt-2">
                Our Crowd Favourites & Top-Ordered Signatures
              </h1>
              <p className="font-body text-sm sm:text-base text-[#FFE6D8]/90 mt-2.5 leading-relaxed">
                New to One More Scoop? Explore the exact scoops, cold coffees, pasta bowls, cakes,
                and waffles guests order again and again across Hindalco Colony, Pipri, Anpara,
                Shaktinagar, and Obra.
              </p>
            </div>

            {/* Interactive Spotlight Rank Selector */}
            <div className="flex flex-wrap gap-2">
              {rankedEntries.slice(0, 5).map((entry, idx) => {
                const active = idx === spotlightRank;
                return (
                  <button
                    key={entry.item.id}
                    type="button"
                    onClick={() => setSpotlightRank(idx)}
                    className={`px-3.5 py-2 rounded-full font-label text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#FEB693] text-[#411902]'
                        : 'bg-white/10 text-[#FFE6D8] border border-white/15 hover:bg-white/20'
                    }`}
                  >
                    <span className="font-mono mr-1.5">#{entry.rank}</span>
                    <span>{entry.item.categoryLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Spotlight Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={spotlight.item.id}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl bg-[#271C15] border border-white/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl"
            >
              <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[380px] bg-[#15100D]">
                <MenuMedia item={spotlight.item} className="w-full h-full object-cover" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#271C15]/70 via-transparent to-black/25" />

                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FEB693] text-[#411902] font-label text-xs font-bold shadow-md">
                  <Crown className="w-3.5 h-3.5" />
                  <span>{spotlight.crownTitle}</span>
                </div>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-xs font-semibold text-[#FEB693]">
                      {spotlight.item.categoryLabel} · {spotlight.popularityTag}
                    </span>
                    <span className="font-title text-xl font-bold text-white tabular-nums">
                      {formatINR(spotlight.item.price)}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {spotlight.item.name}
                    </h2>
                    <p className="font-body text-sm text-[#FFE6D8]/90 mt-2 leading-relaxed">
                      {spotlight.whyCustomersLoveIt}
                    </p>
                  </div>

                  {/* 3 Popularity Stats */}
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="rounded-2xl bg-white/8 border border-white/10 p-3.5">
                      <span className="font-mono text-lg sm:text-xl font-bold text-[#FEB693] tabular-nums block">
                        {spotlight.ordersThisMonth.toLocaleString('en-IN')}+
                      </span>
                      <span className="font-body text-[11px] text-[#FFE6D8]/80">
                        Monthly Orders
                      </span>
                    </div>
                    <div className="rounded-2xl bg-white/8 border border-white/10 p-3.5">
                      <span className="font-mono text-lg sm:text-xl font-bold text-white tabular-nums block">
                        {spotlight.reorderRate}
                      </span>
                      <span className="font-body text-[11px] text-[#FFE6D8]/80">
                        Reorder Rate
                      </span>
                    </div>
                    <div className="rounded-2xl bg-white/8 border border-white/10 p-3.5">
                      <span className="font-mono text-lg sm:text-xl font-bold text-[#FEB693] tabular-nums inline-flex items-center gap-1">
                        {spotlight.rating}
                        <Star className="w-3.5 h-3.5 fill-[#FEB693] text-[#FEB693]" />
                      </span>
                      <span className="font-body text-[11px] text-[#FFE6D8]/80 block">
                        Guest Rating
                      </span>
                    </div>
                  </div>

                  <p className="font-body text-xs text-[#FFE6D8]/80 italic">
                    Chef & Guest Tip: {spotlight.bestPairNote}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(spotlight.item, `spot-${spotlight.item.id}`)}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-label text-xs font-bold transition-colors whitespace-nowrap ${
                      recentlyAddedId === `spot-${spotlight.item.id}`
                        ? 'bg-[#1E6B43] text-white'
                        : 'bg-[#FEB693] text-[#411902] hover:bg-white'
                    }`}
                  >
                    {recentlyAddedId === `spot-${spotlight.item.id}` ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <span>Add to Bag · {formatINR(spotlight.item.price)}</span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onInspectItem(spotlight.item)}
                    className="px-5 py-3 rounded-full border border-white/25 text-white font-label text-xs font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
                  >
                    Customise Options
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleFavorite(spotlight.item.id)}
                    aria-label="Save to favourites"
                    className="w-11 h-11 rounded-full border border-white/20 bg-white/10 flex items-center justify-center text-[#FEB693] hover:bg-white/20 transition-colors"
                  >
                    <Heart
                      className="w-4 h-4"
                      fill={favorites.includes(spotlight.item.id) ? '#FEB693' : 'none'}
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Category Champions & Popularity Leaderboard */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-12 flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[#A5374F] font-label text-xs font-semibold">
              <TrendingUp className="w-4 h-4" />
              <span>Category-Wise Crowd Leaders</span>
            </div>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-[#1D1B17] mt-1">
              Most-Ordered Favourites Across Every Category
            </h2>
            <p className="font-body text-sm text-[#52443D] mt-1">
              Ranked by monthly orders, customer repeat rate, and verified guest ratings at our
              Hindalco Shopping Mall café.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="font-label text-sm font-semibold text-[#A5374F] hover:underline whitespace-nowrap shrink-0"
          >
            Explore All 50 Items →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {rankedEntries.map((entry) => {
            const isAdded = recentlyAddedId === entry.item.id;
            const isFav = favorites.includes(entry.item.id);
            const numericRate = Number.parseInt(entry.reorderRate, 10) || 95;

            return (
              <article
                key={entry.item.id}
                className="rounded-2xl bg-white border border-[#D7C2B9]/55 shadow-sm overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-150"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F9F3EB]">
                    <button
                      type="button"
                      onClick={() => onInspectItem(entry.item)}
                      className="w-full h-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#411902]"
                    >
                      <MenuMedia
                        item={entry.item}
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                      />
                    </button>

                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#411902]/95 text-white font-mono text-xs font-semibold shadow-sm">
                      <Award className="w-3.5 h-3.5 text-[#FEB693]" />
                      <span>#0{entry.rank}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleFavorite(entry.item.id)}
                      aria-label={isFav ? 'Remove from favourites' : 'Save to favourites'}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-[#D7C2B9]/60 flex items-center justify-center text-[#A5374F] shadow-sm hover:scale-105 transition-transform"
                    >
                      <Heart className="w-4 h-4" fill={isFav ? '#A5374F' : 'none'} />
                    </button>
                  </div>

                  <div className="p-5 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-label font-semibold text-[#A5374F]">
                        {entry.crownTitle}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#411902]">
                        <Star className="w-3.5 h-3.5 fill-[#C98A1A] text-[#C98A1A]" />
                        {entry.rating}
                      </span>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => onInspectItem(entry.item)}
                        className="text-left font-title text-lg font-bold text-[#1D1B17] hover:text-[#411902] transition-colors"
                      >
                        {entry.item.name}
                      </button>
                      <p className="font-body text-xs text-[#52443D] mt-1 leading-relaxed">
                        {entry.whyCustomersLoveIt}
                      </p>
                    </div>

                    {/* Love / Reorder Rate Bar */}
                    <div className="rounded-xl bg-[#F9F3EB] p-3 flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-[#411902]">
                        <span>{entry.ordersThisMonth.toLocaleString('en-IN')}+ orders/month</span>
                        <span className="font-mono text-[#1E6B43]">
                          {entry.reorderRate} Love & Reorder
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#411902]"
                          style={{ width: `${numericRate}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <footer className="px-5 pb-5 pt-3 border-t border-[#D7C2B9]/40 flex items-center justify-between gap-2">
                  <div className="flex flex-col">
                    <span className="font-title text-base font-bold text-[#411902] tabular-nums">
                      {formatINR(entry.item.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onInspectItem(entry.item)}
                      className="text-left font-label text-xs font-semibold text-[#85746C] hover:text-[#411902]"
                    >
                      Customise
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleQuickAdd(entry.item)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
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

        {/* Most-Ordered Guest Combos */}
        <div className="pt-6 border-t border-[#D7C2B9]/50 flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 text-[#A5374F] font-label text-xs font-semibold">
                <Flame className="w-4 h-4" />
                <span>Ordered Together Most Often</span>
              </div>
              <h2 className="font-headline text-2xl sm:text-[28px] font-bold text-[#1D1B17] mt-1">
                Guest-Favourite Pairings & Combos
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {MOST_LOVED_COMBOS.map((combo) => {
              const comboItems = combo.itemIds
                .map((id) => MENU_ITEMS.find((m) => m.id === id))
                .filter((m): m is MenuItem => Boolean(m));
              const comboPrice = comboItems.reduce((s, m) => s + m.price, 0);
              const isComboAdded = addedComboId === combo.id;

              return (
                <article
                  key={combo.id}
                  className="rounded-2xl bg-white border border-[#D7C2B9]/60 p-5 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-2.5">
                      {comboItems.map((ci) => (
                        <div
                          key={ci.id}
                          className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F9F3EB]"
                        >
                          <MenuMedia item={ci} className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5 font-label text-[11px] font-semibold text-[#1E6B43]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{combo.comboTag}</span>
                    </div>

                    <div>
                      <h3 className="font-title text-lg font-bold text-[#1D1B17]">
                        {combo.title}
                      </h3>
                      <p className="font-body text-xs text-[#52443D] mt-0.5">
                        {combo.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#D7C2B9]/40 flex items-center justify-between gap-2">
                    <span className="font-title text-base font-bold text-[#411902] tabular-nums">
                      {formatINR(comboPrice)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAddCombo(combo.id, comboItems)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isComboAdded
                          ? 'bg-[#1E6B43] text-white'
                          : 'bg-[#411902] text-white hover:bg-[#5C2E14]'
                      }`}
                    >
                      {isComboAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Combo Added</span>
                        </>
                      ) : (
                        <span>Add Both to Cart</span>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
