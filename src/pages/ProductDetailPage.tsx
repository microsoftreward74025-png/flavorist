import { useEffect, useState } from 'react';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { PIZZA_GALLERY_THUMBS } from '../data/catalog';
import { MenuItem, SizeKey } from '../types/flavorist';
import { ResilientImage } from '../components/ResilientImage';

interface ProductDetailPageProps {
  product: MenuItem;
  onBackToMenu: () => void;
  onAddToCart: (item: {
    name: string;
    size: string;
    extras: string[];
    price: number;
    qty: number;
    img: string;
  }) => void;
}

export function ProductDetailPage({
  product,
  onBackToMenu,
  onAddToCart,
}: ProductDetailPageProps) {
  const hasSizes = product.prices.base === undefined;
  const availableSizes: SizeKey[] = (['S', 'M', 'L'] as SizeKey[]).filter(
    (k) => product.prices[k] !== undefined
  );

  const [mainImg, setMainImg] = useState(product.img);
  const [selectedSize, setSelectedSize] = useState<SizeKey>(availableSizes[0] ?? 'M');
  const [addDip, setAddDip] = useState(false);
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setMainImg(product.img);
    const nextSizes = (['S', 'M', 'L'] as SizeKey[]).filter(
      (k) => product.prices[k] !== undefined
    );
    setSelectedSize(nextSizes[0] ?? 'M');
    setAddDip(false);
    setQty(1);
    setAddedFeedback(false);
  }, [product]);

  const isPizza = product.cat === 'pizza';
  const isDeal = Boolean(product.isDeal);
  const hideExtras = isDeal || product.name === 'Garlic Mayo / Thousand Dip';

  const basePrice = hasSizes
    ? (product.prices[selectedSize] ?? product.prices.M ?? product.prices.S ?? 0)
    : (product.prices.base ?? 0);
  const extraPrice = !hideExtras && addDip ? 50 : 0;
  const unitPrice = basePrice + extraPrice;
  const totalPrice = unitPrice * qty;

  const sizeLabelMap: Record<SizeKey, string> = {
    S: 'Small',
    M: 'Medium',
    L: 'Large',
  };

  const handleAdd = () => {
    const extras = !hideExtras && addDip ? ['Garlic Mayo / Thousand Dip'] : [];
    const sizeText = hasSizes ? sizeLabelMap[selectedSize] : '';
    onAddToCart({
      name: product.name,
      size: sizeText,
      extras,
      price: unitPrice,
      qty,
      img: product.img,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1100);
  };

  return (
    <div className="page-enter py-section-sm">
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-gutter-xl">
        <button
          type="button"
          onClick={onBackToMenu}
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-cream-gold hover:text-primary mb-gutter-md transition-colors"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          <span>Back to Menu</span>
        </button>

        <div className="bg-surface text-on-surface rounded-xl p-gutter-lg sm:p-gutter-xl shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Left: Gallery + Thumbnails */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container">
              <ResilientImage
                src={mainImg}
                alt={product.name}
                width={640}
                height={478}
                eager
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>

            {isPizza && (
              <div className="grid grid-cols-4 gap-gutter-sm">
                {PIZZA_GALLERY_THUMBS.map((thumb) => {
                  const isActive = mainImg === thumb.src;
                  return (
                    <button
                      key={thumb.alt}
                      type="button"
                      onClick={() => setMainImg(thumb.src)}
                      className={`rounded-lg overflow-hidden aspect-[4/3] border-2 transition-colors ${
                        isActive ? 'border-primary' : 'border-outline-subtle hover:border-primary/50'
                      }`}
                    >
                      <ResilientImage
                        src={thumb.src}
                        alt={thumb.alt}
                        width={160}
                        height={120}
                        wrapperClassName="w-full h-full"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Options & Add to Cart */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-2">
              <h1 className="font-headline text-headline-xl text-secondary uppercase">
                {product.name}
              </h1>
              <span className="font-title text-title-lg text-secondary tabular-nums shrink-0 pt-1">
                Rs. {unitPrice}
              </span>
            </div>

            <p className="font-body text-body-md text-outline">{product.desc}</p>

            {/* What's Included for Deals */}
            {isDeal && product.included && product.included.length > 0 && (
              <div className="flex flex-col gap-gutter-xs rounded-xl bg-surface-container p-gutter-md">
                <span className="font-label text-label-sm text-secondary uppercase">
                  What’s Included
                </span>
                <ul className="list-disc list-inside font-body text-body-md text-secondary flex flex-col gap-1">
                  {product.included.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Segmented S / M / L Selector */}
            {hasSizes && (
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-secondary uppercase">
                  Select Size
                </span>
                <div
                  className="grid gap-gutter-xs p-1 rounded-full bg-surface-container"
                  style={{
                    gridTemplateColumns: `repeat(${availableSizes.length}, minmax(0, 1fr))`,
                  }}
                >
                  {availableSizes.map((sizeKey) => {
                    const active = selectedSize === sizeKey;
                    return (
                      <button
                        key={sizeKey}
                        type="button"
                        onClick={() => setSelectedSize(sizeKey)}
                        className={`py-2 rounded-full font-label text-label-sm transition-colors duration-200 ${
                          active
                            ? 'bg-primary text-on-primary'
                            : 'text-secondary hover:bg-surface'
                        }`}
                      >
                        {sizeLabelMap[sizeKey]}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Optional Add-On */}
            {!hideExtras && (
              <div className="flex flex-col gap-gutter-xs border-t border-outline-subtle pt-gutter-sm">
                <span className="font-label text-label-sm text-secondary uppercase">Add-On</span>
                <label className="flex items-center gap-2 font-body text-body-md cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={addDip}
                    onChange={(e) => setAddDip(e.target.checked)}
                    className="rounded text-primary focus:ring-primary w-4 h-4 accent-primary"
                  />
                  <span>Garlic Mayo / Thousand Dip (+Rs. 50)</span>
                </label>
              </div>
            )}

            {/* Qty & Add to Cart */}
            <div className="flex items-center gap-gutter-md pt-gutter-sm">
              <div className="inline-flex items-center gap-3 bg-surface-container rounded-full px-3 py-1.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-full bg-surface text-secondary font-title hover:bg-cream-gold transition-colors"
                >
                  -
                </button>
                <span className="font-title text-title-md text-secondary tabular-nums min-w-[1.25rem] text-center">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-full bg-surface text-secondary font-title hover:bg-cream-gold transition-colors"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="btn-proto flex-1 inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label text-label-lg py-3.5 rounded-full shadow-md hover:bg-flame-yellow whitespace-nowrap"
              >
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                <span>
                  {addedFeedback ? '✓ Added to Cart!' : `Add to Cart · Rs. ${totalPrice}`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
