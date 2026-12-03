import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { CartItem, CustomerPageId } from '../types/flavorist';
import { ResilientImage } from '../components/ResilientImage';

interface CartPageProps {
  cart: CartItem[];
  promoApplied: boolean;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onApplyPromo: (code: string) => boolean;
  onGoPage: (page: CustomerPageId) => void;
}

export function CartPage({
  cart,
  promoApplied,
  onUpdateQty,
  onRemoveItem,
  onApplyPromo,
  onGoPage,
}: CartPageProps) {
  const [promoCode, setPromoCode] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{
    text: string;
    valid: boolean;
  } | null>(
    promoApplied ? { text: 'Promo FLAVOR10 applied (10% off)!', valid: true } : null
  );

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const handlePromoSubmit = () => {
    const cleaned = promoCode.trim().toUpperCase();
    if (!cleaned) {
      setPromoFeedback({ text: 'Please enter a promo code (try FLAVOR10).', valid: false });
      return;
    }
    const ok = onApplyPromo(cleaned);
    if (ok) {
      setPromoFeedback({ text: 'Promo FLAVOR10 applied (10% off)!', valid: true });
    } else {
      setPromoFeedback({
        text: 'Invalid code. Try FLAVOR10 for 10% off.',
        valid: false,
      });
    }
  };

  return (
    <div className="page-enter py-section-sm">
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-8 bg-surface text-on-surface rounded-xl p-gutter-lg sm:p-gutter-xl shadow-lg flex flex-col gap-gutter-md">
          <h1 className="font-headline text-headline-xl text-secondary uppercase">Your Cart</h1>

          {cart.length === 0 ? (
            <div className="py-10 text-center flex flex-col items-center gap-gutter-md">
              <div className="w-16 h-16 rounded-full bg-surface-container text-secondary flex items-center justify-center">
                <ShoppingBag className="w-8 h-8" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-title text-title-lg text-secondary">Your cart is empty</p>
                <p className="font-body text-body-md text-outline">
                  Add pizzas, zinger deals, shawarma, or fries to get started.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onGoPage('menu')}
                className="btn-proto bg-primary text-on-primary font-label text-label-lg px-gutter-xl py-3 rounded-full shadow-md hover:bg-flame-yellow"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              <div className="divide-y divide-outline-subtle">
                {cart.map((item, idx) => {
                  const sizeLabel = item.size ? ` (${item.size})` : '';
                  return (
                    <div
                      key={item.id}
                      className="py-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                          <ResilientImage
                            src={item.img}
                            alt={item.name}
                            width={64}
                            height={64}
                            wrapperClassName="w-full h-full"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-title text-title-md text-secondary">
                            {item.name}
                            {sizeLabel}
                          </p>
                          <p className="font-body text-body-md text-outline">
                            {item.extras.length ? item.extras.join(', ') : 'Standard'} · Rs.{' '}
                            {item.price}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 ml-auto">
                        <div className="inline-flex items-center gap-2 bg-surface-container rounded-full px-2 py-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, -1)}
                            aria-label={`Decrease quantity for ${item.name}`}
                            className="w-7 h-7 rounded-full bg-surface text-secondary font-title hover:bg-cream-gold transition-colors"
                          >
                            -
                          </button>
                          <span className="font-title tabular-nums min-w-[1.25rem] text-center">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, 1)}
                            aria-label={`Increase quantity for ${item.name}`}
                            className="w-7 h-7 rounded-full bg-surface text-secondary font-title hover:bg-cream-gold transition-colors"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(idx)}
                          className="text-fire-red font-label text-label-sm hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-gutter-sm pt-gutter-sm">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handlePromoSubmit();
                  }}
                  placeholder="Promo code (try FLAVOR10)"
                  className="flex-1 rounded-full border border-outline-subtle bg-surface-container/60 text-on-surface px-4 py-2.5 font-body text-body-md focus:outline-none focus:border-primary"
                />
                <button
                  type="button"
                  onClick={handlePromoSubmit}
                  className="btn-proto bg-secondary text-on-secondary font-label text-label-lg px-6 py-2.5 rounded-full whitespace-nowrap"
                >
                  Apply
                </button>
              </div>
              {promoFeedback && (
                <p
                  className={`font-label text-label-sm ${
                    promoFeedback.valid ? 'text-success' : 'text-error'
                  }`}
                >
                  {promoFeedback.text}
                </p>
              )}
            </>
          )}
        </div>

        <aside className="lg:col-span-4 bg-surface text-on-surface rounded-xl p-gutter-lg sm:p-gutter-xl shadow-lg border-2 border-primary flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg text-secondary uppercase">
            Order Summary
          </h2>
          <div className="flex flex-col gap-2 font-body text-body-md">
            <div className="flex justify-between">
              <span className="text-outline">Subtotal</span>
              <span className="tabular-nums">Rs. {subtotal}</span>
            </div>
            <div className="flex justify-between items-start gap-2">
              <div className="flex flex-col">
                <span className="text-outline">Free Home Delivery in Canal Gardens</span>
                <span className="text-outline text-label-sm">
                  Delivery charges apply for other areas.
                </span>
              </div>
              <span className="text-success font-label shrink-0">FREE</span>
            </div>
            {promoApplied && (
              <div className="flex justify-between text-success">
                <span>Promo (10%)</span>
                <span className="tabular-nums">-Rs. {discount}</span>
              </div>
            )}
            <div className="flex justify-between border-t border-outline-subtle pt-2 font-title text-title-lg text-secondary">
              <span>Total</span>
              <span className="tabular-nums">Rs. {total}</span>
            </div>
          </div>

          <button
            type="button"
            disabled={cart.length === 0}
            onClick={() => onGoPage('checkout')}
            className="btn-proto w-full bg-primary text-on-primary font-label text-label-lg py-3.5 rounded-full shadow-md hover:bg-flame-yellow disabled:opacity-50 disabled:pointer-events-none"
          >
            Proceed to Checkout →
          </button>
        </aside>
      </div>
    </div>
  );
}
