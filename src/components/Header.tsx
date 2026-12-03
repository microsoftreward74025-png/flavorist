import { useEffect, useRef, useState } from 'react';
import { Menu, ShoppingCart, Flame, X } from 'lucide-react';
import { BRAND_IMAGES } from '../data/catalog';
import { CategoryId, CustomerPageId } from '../types/flavorist';

interface HeaderProps {
  activeNav: string;
  cartCount: number;
  loggedInUser: string | null;
  onGoPage: (page: CustomerPageId, subcat?: CategoryId | 'all') => void;
  onOpenDeal: () => void;
}

export function Header({
  activeNav,
  cartCount,
  loggedInUser,
  onGoPage,
  onOpenDeal,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bouncing, setBouncing] = useState(false);
  const prevCount = useRef(cartCount);

  useEffect(() => {
    if (prevCount.current !== cartCount) {
      setBouncing(true);
      const timer = window.setTimeout(() => setBouncing(false), 360);
      prevCount.current = cartCount;
      return () => window.clearTimeout(timer);
    }
  }, [cartCount]);

  const navItems: { id: string; label: string; action: () => void }[] = [
    { id: 'home', label: 'Home', action: () => onGoPage('home') },
    { id: 'menu', label: 'Menu', action: () => onGoPage('menu', 'all') },
    { id: 'pizza', label: 'Pizza', action: () => onGoPage('menu', 'pizza') },
    { id: 'deals', label: 'Deals', action: onOpenDeal },
    { id: 'about', label: 'About', action: () => onGoPage('about') },
    { id: 'contact', label: 'Contact', action: () => onGoPage('contact') },
    {
      id: 'login',
      label: loggedInUser ? loggedInUser.split(' ')[0] : 'Login',
      action: () => onGoPage('login'),
    },
  ];

  const handleNavClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 bg-chocolate-dark border-b border-outline/30">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl py-3 flex items-center justify-between gap-gutter-lg">
        {/* Zone 1: Brand */}
        <button
          type="button"
          onClick={() => handleNavClick(() => onGoPage('home'))}
          className="flex items-center gap-gutter-sm shrink-0 text-left focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
        >
          <img
            src={BRAND_IMAGES.logo}
            width={48}
            height={48}
            decoding="async"
            referrerPolicy="no-referrer"
            alt="Flavorist Fast Food Logo"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-contain bg-secondary shrink-0"
          />
          <span className="font-script text-script-md text-cream-gold whitespace-nowrap shrink-0">
            Flavorist
          </span>
        </button>

        {/* Zone 2: Primary Nav Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {navItems.map((item) => {
            const isMatch = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className={`nav-link-underline font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary rounded ${
                  isMatch ? 'active-nav text-cream-gold' : 'text-on-secondary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Cart & Primary CTA */}
        <div className="flex items-center gap-gutter-sm sm:gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick(() => onGoPage('cart'))}
            aria-label="Open Cart"
            className="btn-proto relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-secondary text-cream-gold hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-cream-gold"
          >
            <ShoppingCart className="w-5 h-5" aria-hidden="true" />
            <span
              id="nav-cart-badge"
              className={`absolute -top-1 -right-1 inline-flex items-center justify-center min-w-6 h-6 px-1 rounded-full bg-fire-red text-on-fire-red font-label text-label-sm tabular-nums ${
                bouncing ? 'badge-bounce' : ''
              }`}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick(() => onGoPage('menu', 'all'))}
            className="btn-proto hidden sm:inline-flex items-center justify-center gap-gutter-xs bg-primary text-on-primary font-label text-label-lg px-gutter-lg py-2.5 rounded-full shadow-md hover:bg-flame-yellow whitespace-nowrap shrink-0"
          >
            <Flame className="w-5 h-5 fill-current" aria-hidden="true" />
            <span>Order Now</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-secondary text-cream-gold hover:bg-primary hover:text-on-primary"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-outline/30 bg-chocolate-dark px-gutter-md py-gutter-md flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const isMatch = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.action)}
                  className={`px-4 py-2.5 rounded-full font-label text-label-md text-left transition-colors ${
                    isMatch
                      ? 'bg-primary text-on-primary'
                      : 'bg-secondary text-on-secondary hover:bg-primary/20'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => handleNavClick(() => onGoPage('menu', 'all'))}
            className="btn-proto mt-1 w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label text-label-lg py-2.5 rounded-full shadow-md hover:bg-flame-yellow"
          >
            <Flame className="w-5 h-5 fill-current" aria-hidden="true" />
            <span>Order Now</span>
          </button>
        </div>
      )}
    </header>
  );
}
