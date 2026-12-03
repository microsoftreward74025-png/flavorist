import { BRAND_IMAGES } from '../data/catalog';
import { SocialIcons } from './SocialIcons';

export function Footer() {
  return (
    <>
      <footer className="bg-chocolate-dark text-on-chocolate-dark pt-gutter-lg pb-24 border-t border-outline/30">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <img
              src={BRAND_IMAGES.logo}
              width={40}
              height={40}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              alt="Flavorist Logo"
              className="w-10 h-10 rounded-full bg-secondary object-contain shrink-0"
            />
            <div className="flex flex-col">
              <p className="font-body text-body-md text-surface-container-high">
                Shop 09, AA Block Mkt, Canal Gardens, Lahore · Free Home Delivery in Canal Gardens
              </p>
              <p className="font-body text-label-sm text-surface-container-high/80">
                Delivery charges apply for other areas.
              </p>
              <a
                href="mailto:flavorist.pk@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-md text-cream-gold hover:text-primary transition-colors w-fit"
              >
                flavorist.pk@gmail.com
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <SocialIcons variant="footer" />
            <a
              href="tel:03020207999"
              className="font-label text-label-lg text-cream-gold tabular-nums hover:text-primary transition-colors whitespace-nowrap"
            >
              0302 0207999
            </a>
            <a
              href="tel:03002027026"
              className="font-label text-label-lg text-cream-gold tabular-nums hover:text-primary transition-colors whitespace-nowrap"
            >
              0300 2027026
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/923020207999?text=Hi!%20Flavorist"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Flavorist on WhatsApp"
        title="WhatsApp Flavorist"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-success text-on-success shadow-lg flex items-center justify-center hover:scale-110 hover:bg-primary hover:text-on-primary transition-transform duration-200 ring-2 ring-cream-gold/40"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.96 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.6-.37.8-.37h.58c.19 0 .44-.07.69.53.26.62.87 2.13.95 2.28.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.37 1.46.3.15.47.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.08.12.08.7-.16 1.38z" />
        </svg>
      </a>
    </>
  );
}
