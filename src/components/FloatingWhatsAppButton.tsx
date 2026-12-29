import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppLink } from '../config/site';
import { trackLeadEvent } from '../utils/tracking';

export const FloatingWhatsAppButton: React.FC = () => {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${SITE_CONFIG.whatsappDisplay})`}
      data-ga-event="whatsapp_click"
      data-ga-location="floating_button"
      onClick={() =>
        trackLeadEvent('whatsapp_click', {
          location: 'floating_button',
          label: `WhatsApp ${SITE_CONFIG.whatsappDisplay}`,
        })
      }
      className="hidden md:inline-flex items-center gap-2 fixed bottom-6 right-6 z-40 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xl shadow-black/50 border border-emerald-400/30 transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span>WhatsApp Us</span>
    </a>
  );
};
