import React from 'react';
import { AppRoute } from '../types';
import { STUDIO_CONTACT } from '../data/seedData';

interface BottomNavProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentRoute, onNavigate }) => {
  return (
    <>
      {/* Floating WhatsApp Quick-Access Pill */}
      <aside className="fixed bottom-24 md:bottom-6 right-4 md:right-6 z-40">
        <a
          href={STUDIO_CONTACT.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 pl-3 pr-4 py-2.5 rounded-full bg-[#0e121c]/95 text-on-surface border border-[var(--accent-ring)] shadow-[0_12px_32px_rgba(0,0,0,0.65)] hover:border-[var(--accent)] transition-all active:scale-95 backdrop-blur-md theme-smooth"
        >
          <span className="material-symbols-outlined text-[20px] text-primary">forum</span>
          <span className="font-display font-semibold text-sm text-on-surface whitespace-nowrap">
            WhatsApp
          </span>
        </a>
      </aside>

      {/* Mobile Bottom Tab Bar (visible on < md) */}
      {currentRoute !== 'service-detail' && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe bg-[#07080c]/95 backdrop-blur-xl shadow-[0_-4px_24px_rgba(0,0,0,0.6)] border-t border-white/[0.08]"
        >
          <div className="flex justify-around items-center h-16 px-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-current={currentRoute === 'home' ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-w-[44px] min-h-[44px] transition-colors ${
                currentRoute === 'home'
                  ? 'text-primary font-bold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[22px]">grid_view</span>
              <span className="font-display text-[11px] leading-tight">Home</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              aria-current={currentRoute === 'services' ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-w-[44px] min-h-[44px] transition-colors ${
                currentRoute === 'services'
                  ? 'text-primary font-bold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[22px]">dataset</span>
              <span className="font-display text-[11px] leading-tight">Services</span>
            </button>

            <div className="relative -top-3">
              <button
                type="button"
                onClick={() => onNavigate('enquire')}
                aria-current={currentRoute === 'enquire' ? 'page' : undefined}
                aria-label="Enquire / Get Started"
                className={`flex flex-col items-center justify-center w-13 h-13 rounded-full cta-luminous active:scale-95 transition-transform ${
                  currentRoute === 'enquire' ? 'ring-2 ring-white/80' : ''
                }`}
              >
                <span className="material-symbols-outlined text-[26px]">rocket_launch</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('portal')}
              aria-current={currentRoute === 'portal' ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-w-[44px] min-h-[44px] transition-colors ${
                currentRoute === 'portal'
                  ? 'text-primary font-bold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[22px]">folder_shared</span>
              <span className="font-display text-[11px] leading-tight">Portal</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('admin')}
              aria-current={currentRoute === 'admin' ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-w-[44px] min-h-[44px] transition-colors ${
                currentRoute === 'admin'
                  ? 'text-primary font-bold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[22px]">verified_user</span>
              <span className="font-display text-[11px] leading-tight">Admin</span>
            </button>
          </div>
        </nav>
      )}
    </>
  );
};
