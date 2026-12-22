import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppLink } from '../config/site';
import { trackLeadEvent } from '../utils/tracking';
import type { SiteTranslations } from '../i18n/translations';

interface MobileBottomNavProps {
  t: SiteTranslations;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ t }) => {
  return (
    <div
      role="region"
      aria-label="Quick contact bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-neutral-950/95 backdrop-blur-lg border-t border-neutral-800 px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={SITE_CONFIG.phoneHref}
          data-ga-event="call_click"
          data-ga-location="mobile_sticky_bar"
          onClick={() =>
            trackLeadEvent('call_click', {
              location: 'mobile_sticky_bar',
              label: t.mobileBar.call,
            })
          }
          className="inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-neutral-900 border border-neutral-700 text-white text-sm font-bold active:bg-neutral-800 transition-colors"
        >
          <Phone className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{t.mobileBar.call}</span>
        </a>

        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          data-ga-event="whatsapp_click"
          data-ga-location="mobile_sticky_bar"
          onClick={() =>
            trackLeadEvent('whatsapp_click', {
              location: 'mobile_sticky_bar',
              label: t.mobileBar.whatsapp,
            })
          }
          className="inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>{t.mobileBar.whatsapp}</span>
        </a>
      </div>
    </div>
  );
};
