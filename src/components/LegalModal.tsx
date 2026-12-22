import React from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface LegalModalProps {
  mode: 'vat-terms' | 'privacy' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ mode, onClose }) => {
  if (!mode) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[88vh] flex flex-col">
        <div className="px-5 py-4 bg-neutral-950 border-b border-neutral-800 flex items-center justify-between gap-3 shrink-0">
          <h2 id="legal-modal-title" className="text-base font-bold text-white">
            {mode === 'vat-terms' ? 'VAT & EU Export Terms' : 'Privacy Policy'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 min-w-[40px] min-h-[40px] flex items-center justify-center"
            aria-label="Close legal information"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-sm text-neutral-300 leading-relaxed">
          {mode === 'vat-terms' ? (
            <>
              <p className="text-neutral-200 font-medium">
                {SITE_CONFIG.legalName} · KvK {SITE_CONFIG.kvkNumber} · VAT {SITE_CONFIG.vatNumber}
              </p>
              <div>
                <h3 className="text-white font-semibold mb-1">1. Transparent EUR Pricing (VAT & Margin)</h3>
                <p>
                  Every listed vehicle clearly states whether it is priced as <strong>VAT Deductible</strong> or under the European <strong>Margin Scheme</strong>. Eligible EU VAT-registered businesses may purchase VAT-deductible vehicles on a 0% Intra-Community supply invoice after VAT ID validation and export confirmation.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">2. Export Paperwork & COC</h3>
                <p>
                  We handle RDW export deregistration, temporary export transit plates with mandatory third-party insurance, official EU Certificate of Conformity (COC) requests, and commercial invoices required for registration in your destination country.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">3. Insured Door-to-Door Transport</h3>
                <p>
                  Cross-border shipments are carried by licensed EU vehicle transporters with full CMR transit insurance. Delivery windows are estimates based on route scheduling and customs formalities where applicable.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">4. Local Taxes & Registration</h3>
                <p>
                  Buyers are responsible for local import registration fees, CO2/registration taxes, or VAT settlement in their home jurisdiction where applicable. Contact{' '}
                  <a href={`mailto:${SITE_CONFIG.email}`} className="text-amber-400 hover:underline">
                    {SITE_CONFIG.email}
                  </a>{' '}
                  for country-specific guidance before purchase.
                </p>
              </div>
            </>
          ) : (
            <>
              <p className="text-neutral-200 font-medium">
                Data Controller: {SITE_CONFIG.legalName}, {SITE_CONFIG.address.formatted}
              </p>
              <div>
                <h3 className="text-white font-semibold mb-1">1. What We Collect</h3>
                <p>
                  When you submit an inquiry, reservation, or export quote request, we collect only the contact and order information you provide (name, email, phone/WhatsApp number, destination country, and vehicle of interest).
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">2. How We Use Your Data</h3>
                <p>
                  We use your details solely to respond to vehicle inquiries, prepare export quotes, arrange inspections or delivery, and fulfill contractual obligations under GDPR (EU 2016/679). We never sell your personal data to third parties.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">3. Retention & Your Rights</h3>
                <p>
                  You may request access, correction, or deletion of your personal records at any time by emailing{' '}
                  <a href={`mailto:${SITE_CONFIG.email}`} className="text-amber-400 hover:underline">
                    {SITE_CONFIG.email}
                  </a>
                  .
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
