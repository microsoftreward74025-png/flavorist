import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Flame, Truck } from 'lucide-react';
import { HERO_SLIDES, POPULAR_ITEM_NAMES, REVIEWS, getDisplayPrice } from '../data/catalog';
import { CategoryId, CustomerPageId, DealOffer, MenuItem } from '../types/flavorist';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  catalog: MenuItem[];
  offers: DealOffer[];
  onGoPage: (page: CustomerPageId, subcat?: CategoryId | 'all') => void;
  onOpenProduct: (name: string) => void;
}

export function HomePage({ catalog, offers, onGoPage, onOpenProduct }: HomePageProps) {
  const [heroIdx, setHeroIdx] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);
  const popularSliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heroTimer = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => window.clearInterval(heroTimer);
  }, []);

  useEffect(() => {
    const revTimer = window.setInterval(() => {
      setReviewIdx((prev) => (prev + 1) % REVIEWS.length);
    }, 4500);
    return () => window.clearInterval(revTimer);
  }, []);

  const popularItems = POPULAR_ITEM_NAMES.map((name) =>
    catalog.find((item) => item.name === name && item.available)
  ).filter((x): x is MenuItem => Boolean(x));

  const activeDeals = offers.filter((offer) => offer.active);

  const scrollPopular = (px: number) => {
    popularSliderRef.current?.scrollBy({ left: px, behavior: 'smooth' });
  };

  return (
    <div className="page-enter">
      {/* Hero Banner with Auto-Playing Slider (4s) */}
      <section className="relative bg-secondary text-on-secondary overflow-hidden py-section">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
            <div className="flex flex-col items-start gap-1">
              <span className="inline-flex items-center gap-gutter-xs px-4 py-1.5 rounded-full bg-fire-red text-on-fire-red font-label text-label-sm uppercase shadow-md">
                <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Free Home Delivery in Canal Gardens</span>
              </span>
              <span className="font-body text-label-sm text-surface-container-high pl-1">
                Delivery charges apply for other areas.
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-script text-5xl sm:text-script-lg text-cream-gold text-balance">
                Savor the Taste
              </h1>
              <p className="font-headline text-3xl sm:text-headline-lg text-on-secondary uppercase">
                Fast, Fresh &amp; Delicious...
              </p>
            </div>

            <p className="font-body text-body-lg text-surface-container-high max-w-prose">
              Order Now: 0302 0207999 · 0300 2027026 · Shop 09, AA Block Mkt, Canal Gardens, Lahore.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => onGoPage('menu', 'all')}
                className="btn-proto inline-flex items-center gap-gutter-sm bg-primary text-on-primary font-label text-label-lg px-gutter-xl py-3.5 rounded-full shadow-md hover:bg-flame-yellow whitespace-nowrap"
              >
                <Flame className="w-5 h-5 fill-current" aria-hidden="true" />
                <span>Order Now</span>
              </button>
              <button
                type="button"
                onClick={() => onGoPage('menu', 'all')}
                className="btn-proto inline-flex items-center gap-gutter-sm bg-surface text-on-surface font-label text-label-lg px-gutter-xl py-3.5 rounded-full shadow-md hover:bg-cream-gold whitespace-nowrap"
              >
                <span>View Menu</span>
              </button>
            </div>
          </div>

          {/* Hero Slider */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-xl overflow-hidden shadow-lg border-2 border-primary/40 bg-chocolate-dark aspect-[4/3]">
              <div
                className="flex h-full transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${heroIdx * 100}%)` }}
              >
                {HERO_SLIDES.map((slide, idx) => (
                  <div key={slide.alt} className="w-full h-full shrink-0">
                    <ResilientImage
                      src={slide.src}
                      alt={slide.alt}
                      width={640}
                      height={478}
                      eager={idx === 0}
                      darkFallback
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setHeroIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label="Previous slide"
                className="btn-proto absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-chocolate-dark/85 text-cream-gold flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next slide"
                className="btn-proto absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-chocolate-dark/85 text-cream-gold flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.alt}
                    type="button"
                    onClick={() => setHeroIdx(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      idx === heroIdx ? 'bg-primary' : 'bg-surface/60 hover:bg-surface'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deals Horizontal Carousel (Orange Band) */}
      <section className="bg-primary text-on-primary py-section">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-script text-script-md text-secondary">Hot Combo</span>
              <h2 className="font-headline text-headline-xl text-on-primary uppercase">
                Special Deal
              </h2>
            </div>
          </div>

          <div className="flex gap-gutter-lg overflow-x-auto pb-2 scroll-smooth">
            {activeDeals.map((deal) => {
              const matchedItem = catalog.find((x) => x.name === deal.productName);
              const imgSrc = matchedItem?.img ?? HERO_SLIDES[2].src;
              return (
                <article
                  key={deal.id}
                  onClick={() => onOpenProduct(deal.productName)}
                  className="card-proto cursor-pointer max-w-md w-full shrink-0 bg-surface text-on-surface rounded-xl overflow-hidden shadow-lg ring-4 ring-flame-yellow"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <ResilientImage
                      src={imgSrc}
                      alt={deal.title}
                      width={480}
                      height={358}
                      wrapperClassName="w-full h-full"
                      className="card-zoom w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-2">
                    <h3 className="font-headline text-headline-md text-secondary uppercase">
                      {deal.title}
                    </h3>
                    <p className="font-body text-body-md text-outline">{deal.subtitle}</p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="font-title text-title-lg text-secondary tabular-nums">
                        Rs. {deal.price}
                      </span>
                      <span className="bg-primary text-on-primary font-label text-label-sm px-4 py-1.5 rounded-full whitespace-nowrap">
                        View Deal →
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Items Horizontal Slider (Chocolate Band) */}
      <section className="bg-secondary text-on-secondary py-section">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="font-script text-script-md text-cream-gold">Crowd Favorites</span>
              <h2 className="font-headline text-headline-xl text-on-secondary uppercase">
                Popular Items
              </h2>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollPopular(-360)}
                aria-label="Scroll popular left"
                className="btn-proto w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollPopular(360)}
                aria-label="Scroll popular right"
                className="btn-proto w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={popularSliderRef}
            className="flex gap-gutter-lg overflow-x-auto pb-2 scroll-smooth"
          >
            {popularItems.map((item) => (
              <article
                key={item.id}
                onClick={() => onOpenProduct(item.name)}
                className="card-proto cursor-pointer min-w-[300px] max-w-[320px] shrink-0 bg-surface text-on-surface rounded-xl overflow-hidden shadow-lg"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={item.img}
                    alt={item.name}
                    width={480}
                    height={358}
                    wrapperClassName="w-full h-full"
                    className="card-zoom w-full h-full object-cover"
                  />
                </div>
                <div className="p-gutter-md flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-headline text-headline-md text-secondary uppercase truncate">
                      {item.name}
                    </h3>
                    <span className="font-title text-title-md text-outline tabular-nums">
                      {getDisplayPrice(item)}
                    </span>
                  </div>
                  <span className="bg-primary text-on-primary font-label text-label-sm px-3 py-1.5 rounded-full whitespace-nowrap shrink-0">
                    Select
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Auto-Sliding Customer Reviews Carousel (Orange Band) */}
      <section className="bg-primary text-on-primary py-section">
        <div className="max-w-4xl mx-auto px-gutter-md sm:px-gutter-xl text-center flex flex-col items-center gap-gutter-lg">
          <div>
            <span className="font-script text-script-md text-secondary">Local Love</span>
            <h2 className="font-headline text-headline-xl text-on-primary uppercase">
              What Lahore Says
            </h2>
          </div>

          <div className="w-full bg-surface text-on-surface rounded-xl p-gutter-xl shadow-lg min-h-[160px] flex flex-col justify-center gap-gutter-sm">
            <p className="font-body text-body-lg text-on-surface">{REVIEWS[reviewIdx].quote}</p>
            <p className="font-label text-label-sm text-outline uppercase">
              {REVIEWS[reviewIdx].author}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {REVIEWS.map((review, idx) => (
              <button
                key={review.author}
                type="button"
                onClick={() => setReviewIdx(idx)}
                aria-label={`Review ${idx + 1}`}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  idx === reviewIdx ? 'bg-secondary' : 'bg-secondary/35 hover:bg-secondary/70'
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
