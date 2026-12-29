import React, { useState, useEffect } from 'react';
import {
  X,
  Send,
  CheckCircle2,
  AlertTriangle,
  MessageCircle,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppLink } from '../config/site';
import { trackLeadEvent } from '../utils/tracking';

interface ExportQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (message: string) => void;
  initialVehicleInterest?: string;
}

const EU_COUNTRIES = [
  'Germany',
  'France',
  'Belgium',
  'Netherlands',
  'Spain',
  'Italy',
  'Austria',
  'Switzerland',
  'Sweden',
  'Denmark',
  'Norway',
  'Poland',
  'Portugal',
  'Other European Country',
];

export const ExportQuoteModal: React.FC<ExportQuoteModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  initialVehicleInterest = '',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [destinationCountry, setDestinationCountry] = useState('Germany');
  const [vehicleInterest, setVehicleInterest] = useState(initialVehicleInterest);
  const [buyerType, setBuyerType] = useState<'Private (EUR Incl. / Margin)' | 'Business (0% Intra-EU VAT)'>(
    'Private (EUR Incl. / Margin)'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setVehicleInterest(initialVehicleInterest);
    }
  }, [isOpen, initialVehicleInterest]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    const refId = `EXP-${Date.now().toString().slice(-6)}`;
    const carLabel = vehicleInterest.trim() || 'General EU Export Quote Request';

    trackLeadEvent('export_quote_submit', {
      location: 'export_quote_modal',
      label: destinationCountry,
      destinationCountry,
    });

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'inquiry',
          referenceId: refId,
          carName: carLabel,
          carVin: 'TBD',
          carPriceEur: 0,
          customerName: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          inquiryType: 'Export / Delivery Quote',
          preferredDate: new Date().toISOString().split('T')[0],
          preferredTime: 'Within 1 hour',
          message: `Destination: ${destinationCountry}\nBuyer Type: ${buyerType}\nVehicle Interest: ${carLabel}`,
        }),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean; message?: string } | null;

      if (!response.ok || !data?.ok) {
        setErrorMsg(
          data?.message ||
            'Could not send automatically right now. Please contact us via WhatsApp or sales@rs4cars.com.'
        );
      } else {
        setSubmitted(true);
        onSuccess?.(`Export quote request sent! Reference: ${refId}`);
      }
    } catch {
      setErrorMsg('Network issue. You can message us directly on WhatsApp or email sales@rs4cars.com.');
    }

    setIsSubmitting(false);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMsg(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-quote-title"
    >
      <div className="relative w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden my-auto">
        <div className="px-5 py-4 bg-neutral-950 border-b border-neutral-800 flex items-center justify-between gap-3">
          <div>
            <h2 id="export-quote-title" className="text-base font-bold text-white">
              Request EU Export & Delivery Quote
            </h2>
            <p className="text-xs text-neutral-400 mt-0.5">
              Includes COC, export plates & insured transport pricing · {SITE_CONFIG.responseTimeNote}
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 min-w-[40px] min-h-[40px] flex items-center justify-center"
            aria-label="Close export quote form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {submitted ? (
            <div className="text-center py-4 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <div>
                <h3 className="text-lg font-bold text-white">Export Quote Request Sent</h3>
                <p className="text-sm text-neutral-300 mt-1">
                  Our team in Amsterdam received your request and will reply within 1 hour with transport pricing and export paperwork details for {destinationCountry}.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
                <a
                  href={getWhatsAppLink(
                    `Hello RS4 Cars, I just submitted an export quote request for delivery to ${destinationCountry}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Continue on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-5 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-semibold"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-amber-950/50 border border-amber-700/60 text-amber-200 text-xs flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Vehicle of interest (optional)
                </label>
                <input
                  type="text"
                  value={vehicleInterest}
                  onChange={(e) => setVehicleInterest(e.target.value)}
                  placeholder="e.g. 2024 Audi RS6 Avant or Porsche Macan GTS"
                  className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Destination country *
                  </label>
                  <select
                    value={destinationCountry}
                    onChange={(e) => setDestinationCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500"
                  >
                    {EU_COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Buyer type
                  </label>
                  <select
                    value={buyerType}
                    onChange={(e) =>
                      setBuyerType(
                        e.target.value as 'Private (EUR Incl. / Margin)' | 'Business (0% Intra-EU VAT)'
                      )
                    }
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Private (EUR Incl. / Margin)">Private Buyer</option>
                    <option value="Business (0% Intra-EU VAT)">Business (0% EU VAT)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Full name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Email address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+49 / +33 / +31 ..."
                    className="w-full px-3.5 py-2.5 bg-neutral-950 border border-neutral-800 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-ga-event="export_quote_submit"
                  data-ga-location="export_quote_modal"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-neutral-950 text-sm font-bold transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending...' : 'Get Export Quote'}</span>
                </button>
                <a
                  href={getWhatsAppLink(
                    `Hello RS4 Cars, I would like an export quote${vehicleInterest ? ` for ${vehicleInterest}` : ''} delivered to ${destinationCountry}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ga-event="whatsapp_click"
                  data-ga-location="export_quote_modal"
                  onClick={() =>
                    trackLeadEvent('whatsapp_click', {
                      location: 'export_quote_modal',
                      destinationCountry,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
