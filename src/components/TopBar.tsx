import React, { useState } from 'react';
import { AppNotification, AppRoute } from '../types';
import { STUDIO_CONTACT } from '../data/seedData';
import { BrandLogoMark } from './ResilientImage';

interface TopBarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onBackFromDetail: () => void;
  notifications: AppNotification[];
  onMarkAllRead: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentRoute,
  onNavigate,
  onBackFromDetail,
  notifications,
  onMarkAllRead,
}) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#050507]/90 backdrop-blur-xl border-b border-white/[0.08] pt-safe theme-smooth">
      {/* Desktop Top Bar (md+): Strict 3-zone contract */}
      <div className="hidden md:flex max-w-6xl mx-auto h-16 px-6 items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-lg font-display font-bold tracking-tight text-on-surface whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-[var(--accent)] cursor-pointer"
        >
          NexusFlow <span className="gradient-accent-text">AI</span>
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          className="flex items-center gap-6 text-sm font-medium text-on-surface-variant"
          aria-label="Primary Navigation"
        >
          {(
            [
              { route: 'home', label: 'Home' },
              { route: 'services', label: 'Services' },
              { route: 'portal', label: 'Client Portal' },
              { route: 'admin', label: 'Admin' },
            ] as const
          ).map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === 'services' && currentRoute === 'service-detail');
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-primary font-semibold border-[var(--accent)]'
                    : 'border-transparent hover:text-on-surface hover:border-white/20'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('enquire')}
            className="px-4 py-2 rounded-lg cta-luminous text-xs font-display font-bold hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start Project
          </button>
        </div>
      </div>

      {/* Mobile Top App Bar (< md): Dark obsidian mobile header */}
      <div className="flex md:hidden h-16 px-4 items-center justify-between gap-2 relative">
        {currentRoute === 'service-detail' ? (
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onBackFromDetail}
              aria-label="Go back"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">arrow_back</span>
            </button>
            <BrandLogoMark src={STUDIO_CONTACT.logoUrl} className="h-7 w-7" />
            <span className="font-display font-semibold text-base text-on-surface truncate">
              Service Detail
            </span>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-left min-w-0"
          >
            <BrandLogoMark src={STUDIO_CONTACT.logoUrl} className="h-8 w-8" />
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-base text-on-surface tracking-tight whitespace-nowrap">
                  NexusFlow
                </span>
                <span className="text-[10px] font-display font-bold text-primary tracking-wider uppercase">
                  AI
                </span>
              </div>
              <span className="text-[10px] font-display font-semibold text-on-surface-variant flex items-center gap-0.5 leading-none whitespace-nowrap">
                <span className="material-symbols-outlined text-[12px] text-primary">
                  location_on
                </span>
                {STUDIO_CONTACT.shortLocation}
              </span>
            </div>
          </button>
        )}

        <div className="flex items-center gap-1.5 shrink-0">
          <a
            href={STUDIO_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Chat"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-surface-container text-primary border border-white/[0.08] hover:bg-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
          </a>

          {currentRoute !== 'service-detail' && (
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Notifications"
              className="relative min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-surface-container text-on-surface-variant border border-white/[0.08] hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              {unreadCount > 0 && (
                <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-error" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigate('portal')}
            aria-label="Open Client Portal"
            className="w-9 h-9 rounded-full cta-luminous flex items-center justify-center transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
          </button>
        </div>

        {/* Mobile Notification Popover */}
        {notifOpen && (
          <div className="absolute top-16 right-4 left-4 bg-[#0d1018] rounded-2xl shadow-2xl border border-[var(--accent-ring)] p-4 z-50">
            <div className="flex items-center justify-between mb-3">
              <span className="font-display font-bold text-sm text-on-surface">
                Studio Activity ({unreadCount} unread)
              </span>
              <button
                type="button"
                onClick={() => {
                  onMarkAllRead();
                  setNotifOpen(false);
                }}
                className="text-xs font-display font-semibold text-primary hover:underline"
              >
                Mark all read
              </button>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    setNotifOpen(false);
                    onNavigate(n.targetRoute);
                  }}
                  className={`w-full text-left p-2.5 rounded-xl transition-colors ${
                    n.unread
                      ? 'bg-surface-container border border-white/[0.08]'
                      : 'bg-surface-container-lowest'
                  } hover:bg-surface-container-high`}
                >
                  <p className="text-xs font-medium text-on-surface">{n.title}</p>
                  <span className="text-[11px] text-on-surface-variant">{n.time}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
