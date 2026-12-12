import { Check, Heart, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATEGORIES, MENU_ITEMS, formatINR } from '../data/catalog';
import type { CategoryId, DietaryTag, MenuItem } from '../types/store';
import { MenuMedia } from './MenuArtwork';

interface MenuViewProps {
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (category: CategoryId | 'all') => void;
  onQuickAdd: (item: MenuItem) => void;
  onInspectItem: (item: MenuItem) => void;
  favorites: string[];
  onToggleFavorite: (itemId: string) => void;
}

const DIETARY_OPTIONS: ('All' | DietaryTag)[] = ['All', 'Pure Veg', 'Eggless', 'Nut-Free', 'Vegan'];

export function MenuView({
  selectedCategory,
  onSelectCategory,
  onQuickAdd,
  onInspectItem,
  favorites,
  onToggleFavorite,
}: MenuViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<'All' | DietaryTag>('All');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (dietaryFilter !== 'All' && !item.dietary.includes(dietaryFilter)) return false;
      if (q && !item.name.toLowerCase().includes(q) && !item.description.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    }).sort((a, b) => (b.image ? 1 : 0) - (a.image ? 1 : 0));
  }, [selectedCategory, dietaryFilter, searchQuery]);

  const handleQuickAdd = (item: MenuItem) => {
    onQuickAdd(item);
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
    }, 900);
  };

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-6 py-10 flex flex-col gap-8">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1D1B17]">
            Flagship Café & Dessert Menu
          </h1>
          <p className="font-body text-sm text-[#52443D] mt-1">
            Click any item to customise scoops, pasta bowls, toppings, or add a personal gift note.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#85746C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search scoops, pasta, cakes, coffees..."
            aria-label="Search menu items"
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#D7C2B9] text-sm text-[#1D1B17] placeholder:text-[#85746C] focus:outline-none focus:ring-2 focus:ring-[#411902]"
          />
        </div>
      </div>

      {/* Category & Dietary Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#D7C2B9]/50">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Menu categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`px-4 py-2 rounded-full font-label text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-[#411902] text-white'
                : 'bg-white border border-[#D7C2B9] text-[#52443D] hover:text-[#411902]'
            }`}
          >
            All Items ({MENU_ITEMS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-4 py-2 rounded-full font-label text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-[#411902] text-white'
                  : 'bg-white border border-[#D7C2B9] text-[#52443D] hover:text-[#411902]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52443D] mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Dietary:</span>
          </span>
          <div className="inline-flex items-center gap-1 p-1 bg-[#F3EDE5] rounded-full">
            {DIETARY_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setDietaryFilter(opt)}
                className={`px-3 py-1 rounded-full font-label text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  dietaryFilter === opt
                    ? 'bg-white text-[#411902] shadow-sm'
                    : 'text-[#52443D] hover:text-[#1D1B17]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#D7C2B9]/50 p-12 text-center flex flex-col items-center gap-3">
          <p className="font-headline text-xl font-bold text-[#1D1B17]">
            No desserts match those filters
          </p>
          <p className="font-body text-sm text-[#52443D]">
            Try clearing your search or switching back to All Desserts.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setDietaryFilter('All');
              onSelectCategory('all');
            }}
            className="mt-2 px-5 py-2.5 rounded-full bg-[#411902] text-white font-label text-xs font-semibold hover:bg-[#5C2E14] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredItems.map((item) => {
            const isAdded = recentlyAddedId === item.id;
            const isFav = favorites.includes(item.id);

            return (
              <article
                key={item.id}
                className="rounded-2xl bg-white p-5 border border-[#D7C2B9]/50 shadow-sm flex flex-col justify-between gap-4 h-full hover:-translate-y-0.5 transition-transform duration-150"
              >
                <div className="flex flex-col gap-3">
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F9F3EB]">
                    <button
                      type="button"
                      onClick={() => onInspectItem(item)}
                      className="w-full h-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#411902]"
                    >
                      <MenuMedia
                        item={item}
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-200"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(item.id)}
                      aria-label={isFav ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-[#D7C2B9]/60 flex items-center justify-center text-[#A5374F] shadow-sm hover:scale-105 transition-transform"
                    >
                      <Heart
                        className="w-4 h-4"
                        fill={isFav ? '#A5374F' : 'none'}
                        strokeWidth={1.9}
                      />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#85746C] font-medium">
                    <span className="text-[#A5374F] font-semibold">{item.categoryLabel}</span>
                    {item.dietary.length > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{item.dietary.join(' · ')}</span>
                      </>
                    )}
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => onInspectItem(item)}
                      className="text-left font-title text-lg font-bold text-[#1D1B17] hover:text-[#411902] transition-colors"
                    >
                      {item.name}
                    </button>
                    <p className="font-body text-sm text-[#52443D] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <footer className="flex items-center justify-between gap-2 pt-3 border-t border-[#D7C2B9]/40">
                  <div className="flex flex-col">
                    <span className="font-title text-base font-bold text-[#411902] tabular-nums">
                      {formatINR(item.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onInspectItem(item)}
                      className="text-left font-label text-xs font-semibold text-[#85746C] hover:text-[#411902]"
                    >
                      Customise options
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleQuickAdd(item)}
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
      )}
    </section>
  );
}
