import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  Pause,
  Play,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { ORGANIZED_EVENTS } from '../data/catalog';
import type { OrganizedEvent, ViewTab } from '../types/store';
import type { BulkInquiryPreset } from './OffersView';

interface EventsViewProps {
  onNavigate: (tab: ViewTab) => void;
  onBookEvent: (preset: BulkInquiryPreset) => void;
}

const KEN_BURNS_PATHS = [
  { scale: [1, 1.08], x: ['0%', '-2%'], y: ['0%', '-1.5%'] },
  { scale: [1.07, 1], x: ['-1.8%', '1.5%'], y: ['-1%', '1%'] },
  { scale: [1, 1.075], x: ['1.2%', '-1.5%'], y: ['0.8%', '-1.2%'] },
  { scale: [1.06, 1.01], x: ['0%', '1.8%'], y: ['-1.5%', '0.5%'] },
  { scale: [1, 1.08], x: ['-1%', '1.5%'], y: ['1%', '-1%'] },
  { scale: [1.07, 1], x: ['1.5%', '-1.2%'], y: ['0%', '1.2%'] },
];

function mapEventToPreset(event: OrganizedEvent): BulkInquiryPreset {
  if (event.id === 'evt-wedding') {
    return {
      type: 'Wedding / Reception',
      guests: '150+ Guests',
      packageTitle: event.title,
    };
  }
  if (event.id === 'evt-corporate') {
    return {
      type: 'Office & Corporate',
      guests: '30–75 Guests',
      packageTitle: event.title,
    };
  }
  if (event.id === 'evt-carnival') {
    return {
      type: 'Carnival & School Fest',
      guests: '150+ Guests',
      packageTitle: event.title,
    };
  }
  if (event.id === 'evt-anniversary') {
    return {
      type: 'Anniversary Soirée',
      guests: '25–50 Guests',
      packageTitle: event.title,
    };
  }
  if (event.id === 'evt-mall-fest') {
    return {
      type: 'Carnival & School Fest',
      guests: '150+ Guests',
      packageTitle: event.title,
    };
  }
  return {
    type: 'Birthday Party',
    guests: '75–150 Guests',
    packageTitle: event.title,
  };
}

function EventLogoEmblem({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`inline-flex items-center gap-2 rounded-xl bg-white/95 backdrop-blur-sm border border-[#D7C2B9]/70 shadow-md ${
        compact ? 'px-2 py-1' : 'px-3 py-1.5'
      }`}
    >
      <img
        src="/assets/aistudio/One_More_Scoop_58ed9884.png"
        alt="One More Scoop"
        className={compact ? 'h-5 w-auto object-contain' : 'h-7 w-auto object-contain'}
      />
      {!compact && (
        <span className="font-display text-[11px] font-bold tracking-wide text-[#411902] pr-0.5 hidden sm:inline">
          EVENTS
        </span>
      )}
    </div>
  );
}

export function EventsView({ onNavigate, onBookEvent }: EventsViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const total = ORGANIZED_EVENTS.length;
  const activeEvent = ORGANIZED_EVENTS[activeIndex];

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!isPlaying || lightboxIndex !== null || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [isPlaying, lightboxIndex, prefersReducedMotion, total]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % total));
      if (e.key === 'ArrowLeft')
        setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, total]);

  const activeMotion = KEN_BURNS_PATHS[activeIndex % KEN_BURNS_PATHS.length];
  const lightboxEvent = lightboxIndex !== null ? ORGANIZED_EVENTS[lightboxIndex] : null;
  const lightboxMotion =
    lightboxIndex !== null ? KEN_BURNS_PATHS[lightboxIndex % KEN_BURNS_PATHS.length] : activeMotion;

  return (
    <div className="bg-[#FFF8F0]">
      {/* Cinematic Reel Stage */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 pt-8 pb-10 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[#A5374F] font-label text-xs font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>One More Scoop · Events Organised Showcase</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1D1B17] mt-1">
              Celebrations Crafted with Scoops & Signature Balloons
            </h1>
            <p className="font-body text-sm sm:text-base text-[#52443D] mt-1 max-w-2xl">
              Birthdays, weddings, corporate cafés, and mall festivals featuring One More Scoop
              branded gelato counters, custom cakes, and logo-printed balloon arches.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#D7C2B9] bg-white text-[#1D1B17] font-label text-xs font-semibold hover:bg-[#F9F3EB] transition-colors whitespace-nowrap"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause Reel' : 'Play Reel'}</span>
            </button>
            <button
              type="button"
              onClick={() => onBookEvent(mapEventToPreset(activeEvent))}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#411902] text-white font-label text-xs font-semibold shadow-sm hover:bg-[#5C2E14] transition-colors whitespace-nowrap"
            >
              <span>Book Event Setup</span>
            </button>
          </div>
        </div>

        {/* Theater Cinema Frame */}
        <div className="rounded-3xl bg-[#15130F] p-2 sm:p-3 shadow-xl border border-[#411902]/30 flex flex-col gap-3">
          <div className="relative aspect-[16/9] min-h-[300px] sm:min-h-[460px] w-full rounded-2xl overflow-hidden bg-[#15130F]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEvent.id}
                initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <motion.img
                  src={activeEvent.image}
                  alt={activeEvent.title}
                  className="w-full h-full object-cover"
                  animate={
                    isPlaying && !prefersReducedMotion
                      ? {
                          scale: activeMotion.scale,
                          x: activeMotion.x,
                          y: activeMotion.y,
                        }
                      : { scale: 1.02, x: '0%', y: '0%' }
                  }
                  transition={{
                    duration: 6.4,
                    ease: 'linear',
                  }}
                />
              </motion.div>
            </AnimatePresence>

            {/* Cinema Vignette Gradient */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15130F] via-[#15130F]/25 to-[#15130F]/30" />

            {/* Top Brand Logo & Cinema Controls */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3 z-10">
              <EventLogoEmblem />

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#15130F]/75 backdrop-blur-sm border border-white/15 font-mono text-xs text-white tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(activeIndex)}
                  aria-label="Open event photo in full screen"
                  className="w-9 h-9 rounded-full bg-[#15130F]/75 backdrop-blur-sm border border-white/20 text-white flex items-center justify-center hover:bg-[#411902] transition-colors"
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom Caption Overlay */}
            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <motion.div
                key={`caption-${activeEvent.id}`}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="max-w-2xl"
              >
                <p className="font-label text-xs font-semibold text-[#FEB693]">
                  {activeEvent.categoryTag} · {activeEvent.guestCount}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1 leading-tight">
                  {activeEvent.title}
                </h2>
                <p className="font-body text-xs sm:text-sm text-[#FFE6D8] mt-1.5 leading-relaxed">
                  {activeEvent.subtitle}
                </p>
                <p className="font-body text-xs text-white/80 mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#FEB693]" />
                    {activeEvent.venue}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeEvent.setupHighlights}</span>
                </p>
              </motion.div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous event photo"
                  className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center hover:bg-white/25 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next event photo"
                  className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center hover:bg-white/25 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Filmstrip */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 px-1 pb-1">
            {ORGANIZED_EVENTS.map((evt, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={evt.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative rounded-xl overflow-hidden aspect-[16/10] transition-all text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEB693] ${
                    active
                      ? 'ring-2 ring-[#FEB693] opacity-100'
                      : 'opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={evt.image}
                    alt={evt.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-1.5 left-2 right-2 font-label text-[10px] font-semibold text-white truncate">
                    {evt.categoryTag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6-Card Event Showcase Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 pb-12 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-headline text-2xl sm:text-[28px] font-bold text-[#1D1B17]">
              Featured Event Setups & Branded Decor
            </h2>
            <p className="font-body text-sm text-[#52443D] mt-1">
              Click any showcase frame for a cinematic full-screen view, or request a similar setup
              for your upcoming celebration.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {ORGANIZED_EVENTS.map((evt, idx) => (
            <article
              key={evt.id}
              className="group rounded-2xl bg-white border border-[#D7C2B9]/50 shadow-sm overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-200"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#15130F]">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="w-full h-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#411902]"
                  >
                    <img
                      src={evt.image}
                      alt={evt.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </button>

                  <div className="pointer-events-none absolute top-3 left-3">
                    <EventLogoEmblem compact />
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${evt.title}`}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#15130F]/70 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 hover:bg-[#411902] transition-colors"
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-5 flex flex-col gap-2">
                  <div className="flex items-center gap-2 font-label text-xs font-semibold text-[#A5374F]">
                    <span>{evt.categoryTag}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-[#52443D]">
                      <Users className="w-3.5 h-3.5" />
                      {evt.guestCount}
                    </span>
                  </div>

                  <h3 className="font-title text-lg font-bold text-[#1D1B17] leading-snug">
                    {evt.title}
                  </h3>
                  <p className="font-body text-xs text-[#52443D] leading-relaxed">
                    {evt.subtitle}
                  </p>
                  <p className="font-body text-xs text-[#85746C] pt-1">
                    {evt.setupHighlights}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#D7C2B9]/40 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="font-label text-xs font-semibold text-[#411902] hover:underline"
                >
                  Cinema View
                </button>
                <button
                  type="button"
                  onClick={() => onBookEvent(mapEventToPreset(evt))}
                  className="px-4 py-2 rounded-full bg-[#411902] text-white font-label text-xs font-semibold hover:bg-[#5C2E14] transition-colors whitespace-nowrap"
                >
                  Book Setup
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="rounded-3xl bg-white border border-[#D7C2B9]/60 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#1D1B17]">
              Hosting a Party, Office Treat, or Wedding in Renukoot?
            </h3>
            <p className="font-body text-sm text-[#52443D] mt-1">
              Every bulk event order over 25 guests qualifies for special pricing plus complimentary
              One More Scoop branded balloons.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('offers')}
              className="px-5 py-2.5 rounded-full bg-[#411902] text-white font-label text-xs font-semibold hover:bg-[#5C2E14] transition-colors"
            >
              Book Bulk & Event Order
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="px-5 py-2.5 rounded-full border border-[#D7C2B9] bg-white text-[#1D1B17] font-label text-xs font-semibold hover:bg-[#F9F3EB] transition-colors"
            >
              About One More Scoop
            </button>
          </div>
        </div>
      </section>

      {/* Cinematic Lightbox Modal */}
      <AnimatePresence>
        {lightboxEvent && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxEvent.title}
            className="fixed inset-0 z-50 bg-[#15130F]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-3xl bg-[#1E1A15] border border-white/15 overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="relative aspect-[16/9] max-h-[68vh] w-full overflow-hidden bg-[#15130F]">
                <motion.img
                  key={`lb-${lightboxEvent.id}`}
                  src={lightboxEvent.image}
                  alt={lightboxEvent.title}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0.4, scale: 1 }}
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1, scale: 1 }
                      : {
                          opacity: 1,
                          scale: lightboxMotion.scale,
                          x: lightboxMotion.x,
                          y: lightboxMotion.y,
                        }
                  }
                  transition={{ duration: 7, ease: 'linear', opacity: { duration: 0.45 } }}
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1A15] via-transparent to-black/30" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <EventLogoEmblem />
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close cinema view"
                    className="w-10 h-10 rounded-full bg-[#15130F]/80 border border-white/20 text-white flex items-center justify-center hover:bg-[#411902] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex - 1 + total) % total)}
                  aria-label="Previous event"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#15130F]/75 border border-white/20 text-white flex items-center justify-center hover:bg-[#411902] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % total)}
                  aria-label="Next event"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#15130F]/75 border border-white/20 text-white flex items-center justify-center hover:bg-[#411902] transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 text-white">
                <div className="flex flex-col gap-1">
                  <p className="font-label text-xs font-semibold text-[#FEB693]">
                    {lightboxEvent.categoryTag} · {lightboxEvent.venue} · {lightboxEvent.guestCount}
                  </p>
                  <h3 className="font-display text-2xl font-bold">{lightboxEvent.title}</h3>
                  <p className="font-body text-xs sm:text-sm text-[#FFE6D8]">
                    {lightboxEvent.setupHighlights}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const preset = mapEventToPreset(lightboxEvent);
                    setLightboxIndex(null);
                    onBookEvent(preset);
                  }}
                  className="px-6 py-3 rounded-full bg-[#FEB693] text-[#411902] font-label text-xs font-bold hover:bg-white transition-colors whitespace-nowrap shrink-0"
                >
                  Book This Event Setup
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
