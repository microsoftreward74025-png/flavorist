import { Mail, MapPin, Youtube } from 'lucide-react';

interface SocialIconsProps {
  variant?: 'contact' | 'footer';
  onNotify?: (msg: string) => void;
}

export function SocialIcons({ variant = 'contact', onNotify }: SocialIconsProps) {
  const baseClass =
    variant === 'contact'
      ? 'w-10 h-10 rounded-full bg-surface-container text-secondary flex items-center justify-center hover:scale-110 hover:bg-primary hover:text-on-primary transition-transform duration-200'
      : 'w-9 h-9 rounded-full bg-secondary text-cream-gold flex items-center justify-center hover:scale-110 hover:bg-primary hover:text-on-primary transition-transform duration-200';
  const iconSize = variant === 'contact' ? 'w-5 h-5' : 'w-4 h-4';

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href="https://wa.me/923020207999?text=Hi!%20Flavorist"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        title="WhatsApp"
        className={baseClass}
      >
        <svg className={`${iconSize} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.96 1.38-.5.07-1.14.1-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07s.77-2.18 1.04-2.48c.27-.3.6-.37.8-.37h.58c.19 0 .44-.07.69.53.26.62.87 2.13.95 2.28.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.37 1.46.3.15.47.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.08.12.08.7-.16 1.38z" />
        </svg>
      </a>

      <a
        href="https://www.youtube.com/@Flavorist_Foods"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        title="YouTube"
        className={baseClass}
      >
        <Youtube className={iconSize} aria-hidden="true" />
      </a>

      <button
        type="button"
        onClick={() => onNotify?.('Follow Flavorist Fast Food on Facebook')}
        aria-label="Facebook"
        title="Facebook"
        className={baseClass}
      >
        <svg className={`${iconSize} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12z" />
        </svg>
      </button>

      <button
        type="button"
        onClick={() => onNotify?.('Follow Flavorist Fast Food on Instagram')}
        aria-label="Instagram"
        title="Instagram"
        className={baseClass}
      >
        <svg className={`${iconSize} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.4 5.6 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.6 18.4 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
        </svg>
      </button>

      <a
        href="mailto:flavorist.pk@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Email flavorist.pk@gmail.com"
        title="Email"
        className={baseClass}
      >
        <Mail className={iconSize} aria-hidden="true" />
      </a>

      <a
        href="https://maps.app.goo.gl/fKh1mAsjrfSjhNSS7"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Google Maps Location"
        title="Google Maps"
        className={baseClass}
      >
        <MapPin className={iconSize} aria-hidden="true" />
      </a>
    </div>
  );
}
