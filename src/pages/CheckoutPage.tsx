import { useState } from 'react';
import { CartItem } from '../types/flavorist';

interface CheckoutPageProps {
  cart: CartItem[];
  promoApplied: boolean;
  onPlaceOrder: (payload: {
    customer: string;
    phone: string;
    mode: 'delivery' | 'pickup';
    address: string;
    area: 'Canal Gardens' | 'Other Area';
    notes: string;
    paymentMethod: string;
    total: number;
  }) => void;
}

const PAYMENT_METHODS = ['Cash on Delivery', 'Credit / Debit Card', 'Online Payment'];

export function CheckoutPage({ cart, promoApplied, onPlaceOrder }: CheckoutPageProps) {
  const [mode, setMode] = useState<'delivery' | 'pickup'>('delivery');
  const [customer, setCustomer] = useState('Usman Raza');
  const [phone, setPhone] = useState('0301 4455667');
  const [address, setAddress] = useState('House 42, Street 4, AA Block, Canal Gardens');
  const [area, setArea] = useState<'Canal Gardens' | 'Other Area'>('Canal Gardens');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [errorMsg, setErrorMsg] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const isFreeDelivery = mode === 'pickup' || area === 'Canal Gardens';

  const handleSubmit = () => {
    if (!customer.trim() || !phone.trim()) {
      setErrorMsg('Please enter your name and phone number.');
      return;
    }
    if (mode === 'delivery' && !address.trim()) {
      setErrorMsg('Please enter your delivery address.');
      return;
    }
    setErrorMsg('');
    onPlaceOrder({
      customer: customer.trim(),
      phone: phone.trim(),
      mode,
      address: mode === 'pickup' ? 'Pickup at Shop 09, AA Block Mkt, Canal Gardens' : address.trim(),
      area: mode === 'pickup' ? 'Canal Gardens' : area,
      notes: notes.trim(),
      paymentMethod,
      total,
    });
  };

  return (
    <div className="page-enter py-section-sm">
      <div className="max-w-6xl mx-auto px-gutter-md sm:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-7 bg-surface text-on-surface rounded-xl p-gutter-lg sm:p-gutter-xl shadow-lg flex flex-col gap-gutter-md">
          <h1 className="font-headline text-headline-xl text-secondary uppercase">Checkout</h1>

          {/* Delivery / Pickup Toggle */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-surface-container">
            <button
              type="button"
              onClick={() => setMode('delivery')}
              className={`py-2 rounded-full font-label text-label-lg transition-colors ${
                mode === 'delivery'
                  ? 'bg-primary text-on-primary'
                  : 'text-secondary hover:bg-surface'
              }`}
            >
              Delivery
            </button>
            <button
              type="button"
              onClick={() => setMode('pickup')}
              className={`py-2 rounded-full font-label text-label-lg transition-colors ${
                mode === 'pickup'
                  ? 'bg-primary text-on-primary'
                  : 'text-secondary hover:bg-surface'
              }`}
            >
              Pickup (Shop 09)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            <input
              type="text"
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              placeholder="Full Name"
              className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2.5 text-on-surface focus:outline-none focus:border-primary"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone / WhatsApp"
              className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2.5 text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          {mode === 'delivery' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-sm">
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Address"
                className="md:col-span-2 rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2.5 text-on-surface focus:outline-none focus:border-primary"
              />
              <select
                value={area}
                onChange={(e) => setArea(e.target.value as 'Canal Gardens' | 'Other Area')}
                aria-label="Area"
                className="rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2.5 text-on-surface focus:outline-none focus:border-primary"
              >
                <option value="Canal Gardens">Canal Gardens</option>
                <option value="Other Area">Other Area (Lahore)</option>
              </select>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Delivery Notes"
                className="md:col-span-3 rounded-lg border border-outline-subtle bg-surface-container/50 px-3 py-2.5 text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          )}

          <div className="flex flex-col gap-2 pt-2">
            <span className="font-label text-label-sm text-secondary uppercase">
              Payment Method
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              {PAYMENT_METHODS.map((method) => {
                const selected = paymentMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`p-3 rounded-xl font-label text-label-sm text-secondary transition-colors ${
                      selected
                        ? 'border-2 border-primary bg-surface-container'
                        : 'border border-outline-subtle bg-surface hover:bg-surface-container/40'
                    }`}
                  >
                    {method}
                  </button>
                );
              })}
            </div>
          </div>

          {errorMsg && <p className="font-label text-label-sm text-error">{errorMsg}</p>}
        </div>

        <aside className="lg:col-span-5 bg-surface text-on-surface rounded-xl p-gutter-lg sm:p-gutter-xl shadow-lg border-2 border-primary flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg text-secondary uppercase">
            Order Summary
          </h2>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between font-body text-body-md">
              <span className="text-outline">Delivery Fee</span>
              <strong className={`font-label ${isFreeDelivery ? 'text-success' : 'text-secondary'}`}>
                {mode === 'pickup'
                  ? 'PICKUP (FREE)'
                  : isFreeDelivery
                    ? 'FREE'
                    : 'Charges apply (confirmed at order)'}
              </strong>
            </div>
            <p className="font-body text-body-md text-secondary">
              Free Home Delivery in Canal Gardens
            </p>
            <p className="font-body text-label-sm text-outline">
              Delivery charges apply for other areas.
            </p>
          </div>

          <p className="font-body text-body-md text-outline border-t border-outline-subtle pt-2">
            Total Payable:{' '}
            <strong className="text-secondary tabular-nums">Rs. {total}</strong>
          </p>

          <button
            type="button"
            onClick={handleSubmit}
            className="btn-proto w-full bg-primary text-on-primary font-label text-label-lg py-3.5 rounded-full shadow-md hover:bg-flame-yellow"
          >
            Place Order →
          </button>
        </aside>
      </div>
    </div>
  );
}
