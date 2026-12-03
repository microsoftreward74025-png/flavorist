import { useCallback, useEffect, useState } from 'react';
import {
  INITIAL_CART,
  INITIAL_CATALOG,
  INITIAL_CUSTOMERS,
  INITIAL_OFFERS,
  INITIAL_ORDERS,
} from './data/catalog';
import {
  CartItem,
  CategoryId,
  CustomerPageId,
  CustomerRecord,
  DealOffer,
  MenuItem,
  OrderRecord,
  OrderStatus,
} from './types/flavorist';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { LoginPage } from './pages/LoginPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminShell } from './pages/AdminShell';

const STATUS_CYCLE: OrderStatus[] = [
  'New',
  'Preparing',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

export default function App() {
  const [mode, setMode] = useState<'customer' | 'admin'>('customer');
  const [page, setPage] = useState<CustomerPageId>('home');
  const [menuCategory, setMenuCategory] = useState<CategoryId | 'all'>('all');

  const [catalog, setCatalog] = useState<MenuItem[]>(INITIAL_CATALOG);
  const [activeProductName, setActiveProductName] = useState<string>('Malai Boti');
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [promoApplied, setPromoApplied] = useState(false);

  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [customers, setCustomers] = useState<CustomerRecord[]>(INITIAL_CUSTOMERS);
  const [offers, setOffers] = useState<DealOffer[]>(INITIAL_OFFERS);
  const [latestOrder, setLatestOrder] = useState<OrderRecord | null>(null);
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);

  const [isConfirmingOrder, setIsConfirmingOrder] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 2400);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  const goPage = useCallback((nextPage: CustomerPageId, subcat?: CategoryId | 'all') => {
    setMode('customer');
    setPage(nextPage);
    if (nextPage === 'menu') {
      setMenuCategory(subcat ?? 'all');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openProduct = useCallback((name: string) => {
    setActiveProductName(name);
    setMode('customer');
    setPage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAddToCart = useCallback(
    (incoming: {
      name: string;
      size: string;
      extras: string[];
      price: number;
      qty: number;
      img: string;
    }) => {
      setCart((prev) => {
        const extraKey = incoming.extras.slice().sort().join('|');
        const matchIdx = prev.findIndex(
          (item) =>
            item.name === incoming.name &&
            item.size === incoming.size &&
            item.extras.slice().sort().join('|') === extraKey
        );
        if (matchIdx >= 0) {
          return prev.map((item, idx) =>
            idx === matchIdx ? { ...item, qty: item.qty + incoming.qty } : item
          );
        }
        return [
          ...prev,
          {
            id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            ...incoming,
          },
        ];
      });
    },
    []
  );

  const handleUpdateCartQty = useCallback((index: number, delta: number) => {
    setCart((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  }, []);

  const handleRemoveCartItem = useCallback((index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  }, []);

  const handleApplyPromo = useCallback((code: string) => {
    if (code === 'FLAVOR10') {
      setPromoApplied(true);
      return true;
    }
    return false;
  }, []);

  const handlePlaceOrder = useCallback(
    (payload: {
      customer: string;
      phone: string;
      mode: 'delivery' | 'pickup';
      address: string;
      area: 'Canal Gardens' | 'Other Area';
      notes: string;
      paymentMethod: string;
      total: number;
    }) => {
      setIsConfirmingOrder(true);
      const nextNum = 1049 + Math.max(0, orders.length - 2);
      const summary = cart
        .map((c) => `${c.name}${c.size ? ` (${c.size})` : ''} x${c.qty}`)
        .join(', ');

      const created: OrderRecord = {
        id: `#FLV-${nextNum}`,
        customer: payload.customer,
        phone: payload.phone,
        mode: payload.mode,
        address: payload.address,
        area: payload.area,
        notes: payload.notes,
        paymentMethod: payload.paymentMethod,
        itemsSummary: summary || 'Flavorist Order',
        total: payload.total,
        status: 'Preparing',
        createdAt: 'Just now',
      };

      window.setTimeout(() => {
        setOrders((prev) => [created, ...prev]);
        setCustomers((prev) => {
          const existingIdx = prev.findIndex((c) => c.phone === payload.phone);
          if (existingIdx >= 0) {
            return prev.map((c, idx) =>
              idx === existingIdx ? { ...c, ordersCount: c.ordersCount + 1 } : c
            );
          }
          return [
            {
              id: `cust-${Date.now()}`,
              name: payload.customer,
              phone: payload.phone,
              ordersCount: 1,
              area: payload.area,
            },
            ...prev,
          ];
        });
        setLatestOrder(created);
        setCart([]);
        setPromoApplied(false);
        setIsConfirmingOrder(false);
        goPage('confirmation');
      }, 900);
    },
    [cart, goPage, orders.length]
  );

  const handleCycleOrderStatus = useCallback((orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        const idx = STATUS_CYCLE.indexOf(o.status);
        const nextStatus = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
        return { ...o, status: nextStatus };
      })
    );
  }, []);

  const handleSaveMenuItem = useCallback((item: MenuItem, isNew: boolean) => {
    setCatalog((prev) => {
      if (isNew) return [item, ...prev];
      return prev.map((existing) => (existing.id === item.id ? item : existing));
    });
  }, []);

  const handleDeleteMenuItem = useCallback((itemId: string) => {
    setCatalog((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  const handleToggleOffer = useCallback((offerId: string) => {
    setOffers((prev) =>
      prev.map((offer) =>
        offer.id === offerId ? { ...offer, active: !offer.active } : offer
      )
    );
  }, []);

  const activeProduct =
    catalog.find((item) => item.name === activeProductName) ?? catalog[0];
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  const activeNav =
    page === 'menu' && menuCategory === 'pizza'
      ? 'pizza'
      : page === 'product' && activeProduct?.isDeal
        ? 'deals'
        : page;

  const syncedConfirmationOrder = latestOrder
    ? orders.find((o) => o.id === latestOrder.id) ?? latestOrder
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-secondary text-on-secondary">
      {mode === 'customer' ? (
        <>
          <Header
            activeNav={activeNav}
            cartCount={cartCount}
            loggedInUser={loggedInUser}
            onGoPage={goPage}
            onOpenDeal={() => openProduct('Zinger Deal No:1')}
          />

          <main className="flex-1">
            {page === 'home' && (
              <HomePage
                catalog={catalog}
                offers={offers}
                onGoPage={goPage}
                onOpenProduct={openProduct}
              />
            )}

            {page === 'menu' && (
              <MenuPage
                catalog={catalog}
                activeCategory={menuCategory}
                onSelectCategory={setMenuCategory}
                onOpenProduct={openProduct}
              />
            )}

            {page === 'product' && activeProduct && (
              <ProductDetailPage
                product={activeProduct}
                onBackToMenu={() => goPage('menu', activeProduct.cat)}
                onAddToCart={handleAddToCart}
              />
            )}

            {page === 'cart' && (
              <CartPage
                cart={cart}
                promoApplied={promoApplied}
                onUpdateQty={handleUpdateCartQty}
                onRemoveItem={handleRemoveCartItem}
                onApplyPromo={handleApplyPromo}
                onGoPage={(next) => goPage(next)}
              />
            )}

            {page === 'checkout' && (
              <CheckoutPage
                cart={cart}
                promoApplied={promoApplied}
                onPlaceOrder={handlePlaceOrder}
              />
            )}

            {page === 'confirmation' && (
              <ConfirmationPage
                order={syncedConfirmationOrder}
                onGoPage={(next) => goPage(next)}
              />
            )}

            {page === 'login' && (
              <LoginPage
                onCustomerLogin={(identifier) => {
                  setLoggedInUser(identifier);
                  showToast(`Signed in as ${identifier}`);
                  goPage('home');
                }}
                onEnterAdminLogin={() => setMode('admin')}
              />
            )}

            {page === 'about' && <AboutPage onGoPage={(next) => goPage(next)} />}

            {page === 'contact' && <ContactPage onShowToast={showToast} />}
          </main>

          <Footer />
        </>
      ) : (
        <AdminShell
          catalog={catalog}
          orders={orders}
          customers={customers}
          offers={offers}
          onCycleOrderStatus={handleCycleOrderStatus}
          onSaveMenuItem={handleSaveMenuItem}
          onDeleteMenuItem={handleDeleteMenuItem}
          onToggleOffer={handleToggleOffer}
          onExitToCustomer={() => goPage('home')}
          onShowToast={showToast}
        />
      )}

      {/* Loading Spinner Overlay before Order Confirmation */}
      {isConfirmingOrder && (
        <div className="fixed inset-0 z-50 bg-chocolate-dark/85 flex flex-col items-center justify-center gap-gutter-md">
          <div className="w-14 h-14 rounded-full border-4 border-cream-gold border-t-primary animate-spin" />
          <p className="font-headline text-headline-md text-cream-gold uppercase">
            Confirming your order...
          </p>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 right-6 z-50 bg-chocolate-dark text-cream-gold border border-primary px-gutter-lg py-3 rounded-full shadow-lg font-label text-label-lg modal-pop"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
