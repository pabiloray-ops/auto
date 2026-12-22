import React, { useState } from 'react';
import {
  X,
  Search,
  Code2,
  Globe2,
  Copy,
  FileCode,
} from 'lucide-react';
import { CARS_DATA } from '../data/cars';
import {
  SITE_CONFIG,
  buildAutoDealerJsonLd,
  buildVehicleJsonLd,
} from '../config/site';

interface SeoInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentFilterText?: string;
}

export const SeoInspectorModal: React.FC<SeoInspectorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'serp' | 'jsonld' | 'meta'>('serp');

  if (!isOpen) return null;

  const schemaOrgData = {
    '@context': 'https://schema.org',
    '@graph': [
      buildAutoDealerJsonLd(),
      ...CARS_DATA.slice(0, 6).map((car) =>
        buildVehicleJsonLd(car, `${SITE_CONFIG.siteUrl}/cars/${encodeURIComponent(car.id)}`)
      ),
    ],
  };

  const jsonLdString = JSON.stringify(schemaOrgData, null, 2);

  const handleCopy = () => {
    navigator.clipboard?.writeText(jsonLdString).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        <div className="bg-neutral-950 border-b border-neutral-800 px-4 sm:px-6 py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <Code2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-white truncate">
                RS4 Cars SEO & Schema.org Inspector
              </h3>
              <p className="text-[11px] text-neutral-400 truncate">
                AutoDealer + Vehicle JSON-LD, OpenGraph & hreflang tags
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0"
            aria-label="Close SEO inspector"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex overflow-x-auto no-scrollbar border-b border-neutral-800 bg-neutral-950/60 px-4 sm:px-6 gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('serp')}
            className={`py-3 px-3 min-h-[44px] text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'serp'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Google Snippet</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('jsonld')}
            className={`py-3 px-3 min-h-[44px] text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'jsonld'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>JSON-LD Schema</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('meta')}
            className={`py-3 px-3 min-h-[44px] text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'meta'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Globe2 className="w-3.5 h-3.5" />
            <span>Hreflang & Meta</span>
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6 space-y-4 flex-1">
          {activeTab === 'serp' && (
            <div className="p-5 rounded-xl bg-white text-neutral-900 border border-neutral-300 shadow-md">
              <div className="text-xs text-neutral-600 mb-1">
                {SITE_CONFIG.siteUrl}
              </div>
              <h4 className="text-blue-800 text-lg font-medium leading-snug">
                {SITE_CONFIG.defaultTitle}
              </h4>
              <p className="text-xs text-neutral-700 mt-1.5 leading-relaxed">
                {SITE_CONFIG.defaultDescription}
              </p>
            </div>
          )}

          {activeTab === 'jsonld' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs text-neutral-400">
                  Live AutoDealer & Vehicle structured data for {SITE_CONFIG.siteUrl}:
                </p>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-semibold whitespace-nowrap"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? 'Copied!' : 'Copy JSON-LD'}</span>
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 text-[11px] font-mono text-emerald-400 overflow-x-auto max-h-96 leading-relaxed">
                {jsonLdString}
              </pre>
            </div>
          )}

          {activeTab === 'meta' && (
            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-3 text-xs font-mono text-neutral-300">
              <div>
                <strong className="text-white block">&lt;link rel="alternate" hreflang="en" /&gt;</strong>
                <span className="text-amber-300">{SITE_CONFIG.siteUrl}/en/</span>
              </div>
              <div>
                <strong className="text-white block">&lt;link rel="alternate" hreflang="nl" /&gt;</strong>
                <span className="text-amber-300">{SITE_CONFIG.siteUrl}/nl/</span>
              </div>
              <div>
                <strong className="text-white block">&lt;link rel="alternate" hreflang="de" /&gt;</strong>
                <span className="text-amber-300">{SITE_CONFIG.siteUrl}/de/</span>
              </div>
              <div>
                <strong className="text-white block">&lt;link rel="alternate" hreflang="fr" /&gt;</strong>
                <span className="text-amber-300">{SITE_CONFIG.siteUrl}/fr/</span>
              </div>
              <div>
                <strong className="text-white block">&lt;link rel="alternate" hreflang="x-default" /&gt;</strong>
                <span className="text-amber-300">{SITE_CONFIG.siteUrl}/</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
