export type LeadEventName =
  | 'whatsapp_click'
  | 'call_click'
  | 'export_quote_open'
  | 'export_quote_submit'
  | 'stock_view_details_click'
  | 'stock_whatsapp_click';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackLeadEvent(
  eventName: LeadEventName,
  params: {
    location: string;
    label?: string;
    destinationCountry?: string;
    deliveryType?: string;
    vehicleName?: string;
    category?: string;
  }
): void {
  if (typeof window === 'undefined') return;

  const payload = {
    event: eventName,
    event_category: 'lead_generation',
    event_label: params.label || params.vehicleName || params.location,
    cta_location: params.location,
    page_path: window.location.pathname,
    ...(params.destinationCountry ? { destination_country: params.destinationCountry } : {}),
    ...(params.deliveryType ? { delivery_type: params.deliveryType } : {}),
    ...(params.vehicleName ? { vehicle_name: params.vehicleName } : {}),
    ...(params.category ? { vehicle_category: params.category } : {}),
  };

  // GA4 / GTM dataLayer hook (safe no-op if analytics tag is not yet installed)
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }
}
