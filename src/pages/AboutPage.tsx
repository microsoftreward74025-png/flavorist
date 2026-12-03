import { BRAND_IMAGES } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';
import { CustomerPageId } from '../types/flavorist';

interface AboutPageProps {
  onGoPage: (page: CustomerPageId) => void;
}

export function AboutPage({ onGoPage }: AboutPageProps) {
  return (
    <div className="page-enter py-section-sm">
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 rounded-xl overflow-hidden shadow-lg bg-chocolate-dark h-96">
          <ResilientImage
            src={BRAND_IMAGES.shopFront}
            alt="Flavorist Shop Front"
            width={314}
            height={420}
            darkFallback
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-6 flex flex-col items-start gap-gutter-md">
          <span className="font-script text-script-md text-cream-gold">
            Fast, Fresh &amp; Delicious...
          </span>
          <h1 className="font-headline text-headline-xl text-on-secondary uppercase">
            Shop 09, AA Block Mkt, Canal Gardens, Lahore
          </h1>
          <p className="font-body text-body-lg text-surface-container-high">
            Born at Shop 09, AA Block Mkt, Canal Gardens, Lahore, Flavorist Fast Food serves fresh
            pizzas, burgers, shawarma, and fried items. Order Now: 0302 0207999 · 0300 2027026.
          </p>
          <button
            type="button"
            onClick={() => onGoPage('menu')}
            className="btn-proto bg-primary text-on-primary font-label text-label-lg px-gutter-xl py-3 rounded-full shadow-md hover:bg-flame-yellow"
          >
            Explore Our Menu →
          </button>
        </div>
      </div>
    </div>
  );
}
