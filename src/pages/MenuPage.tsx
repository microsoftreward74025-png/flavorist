import { getDisplayPrice } from '../data/catalog';
import { CategoryId, MenuItem } from '../types/flavorist';
import { ResilientImage } from '../components/ResilientImage';

interface MenuPageProps {
  catalog: MenuItem[];
  activeCategory: CategoryId | 'all';
  onSelectCategory: (cat: CategoryId | 'all') => void;
  onOpenProduct: (name: string) => void;
}

const CATEGORIES: { id: CategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'shawarma', label: 'Shawarma' },
  { id: 'fried', label: 'Fried Items' },
];

export function MenuPage({
  catalog,
  activeCategory,
  onSelectCategory,
  onOpenProduct,
}: MenuPageProps) {
  const availableItems = catalog.filter((item) => item.available);
  const filtered =
    activeCategory === 'all'
      ? availableItems
      : availableItems.filter((item) => item.cat === activeCategory);

  return (
    <div className="page-enter py-section-sm">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <span className="font-script text-script-md text-cream-gold">Explore</span>
            <h1 className="font-headline text-headline-xl text-on-secondary uppercase">
              Full Menu
            </h1>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Menu Categories">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-4 py-2 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'bg-chocolate-dark text-on-secondary hover:bg-primary/20'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-surface text-on-surface rounded-xl p-gutter-xl text-center">
            <p className="font-title text-title-lg text-secondary">
              No items currently available in this category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {filtered.map((item) => {
              const priceLabel = getDisplayPrice(item);
              const hasSizes = item.prices.base === undefined;
              const ctaLabel = item.isDeal
                ? 'View Deal →'
                : hasSizes
                  ? 'Select Size →'
                  : 'Select →';

              return (
                <article
                  key={item.id}
                  onClick={() => onOpenProduct(item.name)}
                  className="card-proto cursor-pointer bg-surface text-on-surface rounded-xl overflow-hidden shadow-lg flex flex-col justify-between"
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
                  <div className="p-gutter-md flex flex-col gap-2 flex-1 justify-between">
                    <div>
                      <h2 className="font-headline text-headline-md text-secondary uppercase">
                        {item.name}
                      </h2>
                      <p className="font-body text-body-md text-outline mt-1">{item.desc}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="font-title text-title-lg text-secondary tabular-nums">
                        {priceLabel}
                      </span>
                      <span className="bg-primary text-on-primary font-label text-label-sm px-4 py-1.5 rounded-full whitespace-nowrap">
                        {ctaLabel}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
