import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { RegionOfOrigin, VehicleSegment } from '../types';
import rx500h_side_img from '../assets/images/rx500h_side_color_1793885512678.jpg';
import mustang_side_img from '../assets/images/mustang_side_blue_1793887632988.jpg';
import rs6_side_img from '../assets/images/rs6_side_blue_1793889691891.jpg';
import ioniq5n_track_img from '../assets/images/ioniq5n_nurburgring_track_1793900803789.jpg';

interface ContinentShowcaseProps {
  onSelectContinent: (region: RegionOfOrigin, segment?: VehicleSegment) => void;
}

export const ContinentShowcase: React.FC<ContinentShowcaseProps> = ({ onSelectContinent }) => {
  const continents = [
    {
      id: 'Japan',
      name: 'Japan (Asia-Pacific)',
      flag: '🇯🇵',
      title: 'Popular SUVs & Precision Sedans',
      focus: 'Toyota RAV4 Prime, Lexus RX 500h, Mazda CX-60, Honda Civic Type R',
      badge: 'Low-CO2 EU Tax Benefit & Ultra Reliability',
      badgeColor: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      description: 'Japanese hybrid powertrains and plug-in electric AWDs are surging across European capitals. With Zero-Emission Zone compliance and sub-25g CO2 emissions, they excel from Amsterdam and Brussels to Paris and Milan.',
      stats: '75 km Pure EV City Range • E-Four AWD • Takumi Luxury',
      image: rx500h_side_img,
      region: 'Japan' as RegionOfOrigin,
      defaultSegment: 'SUV' as VehicleSegment,
    },
    {
      id: 'North America',
      name: 'North America (USA)',
      flag: '🇺🇸',
      title: 'Iconic V8 Sedans, Electric SUVs & Muscle',
      focus: 'Tesla Model Y & 3, Ford Mustang Dark Horse, Cadillac Lyriq, Jeep 4xe',
      badge: 'RDW & EU WVTA Homologated at Rotterdam Port',
      badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
      description: 'From CCS2-equipped Tesla Model Ys to naturally aspirated 5.0L Coyote V8 Mustang icons and Cadillac Lyriqs unloaded weekly at Rotterdam Port, American models deliver unmatched presence across Europe.',
      stats: 'Up to 507 HP V8 • 33-inch 9K Cockpits • EU Lighting Spec',
      image: mustang_side_img,
      region: 'North America' as RegionOfOrigin,
      defaultSegment: 'Coupe' as VehicleSegment,
    },
    {
      id: 'Europe',
      name: 'Europe (EU-Spec)',
      flag: '🇪🇺',
      title: 'Continental Benchmarks & Executive Touring',
      focus: 'Porsche Macan GTS, BMW X5 xDrive50e, Audi RS6 Avant',
      badge: 'The Gold Standard of European Engineering',
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
      description: 'Europe’s domestic grand tourers and PHEV flagships curated at our Amsterdam hub with full EU Certificate of Conformity (CoC) and 0% Intra-EU B2B export invoicing.',
      stats: '305 km/h Top Speeds • Quattro & xDrive • 104 km PHEV Range',
      image: rs6_side_img,
      region: 'Europe' as RegionOfOrigin,
      defaultSegment: 'SUV' as VehicleSegment,
    },
    {
      id: 'South Korea',
      name: 'South Korea (Asia)',
      flag: '🇰🇷',
      title: '800V Track Architecture & Grand Touring EVs',
      focus: 'Hyundai Ioniq 5 N Track Edition (650 PS)',
      badge: '800V Fastned / Ionity Pan-European Ready',
      badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
      description: 'South Korea’s high-performance electric revolution built for European roads and track days, delivering simulated dual-clutch gearshifts and 18-minute 800V fast-charging across Europe’s Ionity and Fastned networks.',
      stats: '650 HP Dual-Motor • 0-100 in 3.4s • 800V Architecture',
      image: ioniq5n_track_img,
      region: 'South Korea' as RegionOfOrigin,
      defaultSegment: 'Crossover' as VehicleSegment,
    },
  ];

  return (
    <section id="continents" className="py-16 border-t border-neutral-800 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs font-semibold mb-3">
            <Compass className="w-3.5 h-3.5 text-amber-500" />
            <span>Transatlantic & Global Vehicle Curation</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono tracking-tight">
            High-Demand Vehicles From Every Continent for All of Europe
          </h2>
          <p className="text-sm text-neutral-400 mt-2">
            Homologated in the Netherlands and delivered door-to-door across all 27 EU member states, UK, Norway, and Switzerland.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {continents.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectContinent(item.region, item.defaultSegment)}
              className="bg-neutral-900/90 border border-neutral-800 hover:border-neutral-700 rounded-2xl overflow-hidden group cursor-pointer transition-all hover:shadow-2xl hover:shadow-amber-500/5 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] sm:aspect-[16/9] overflow-hidden bg-neutral-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/75 via-transparent to-black/30" />

                  <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center gap-2">
                    <span className="text-lg sm:text-2xl">{item.flag}</span>
                    <span className="text-xs font-bold font-mono text-white bg-black/65 px-2.5 py-1 rounded-md backdrop-blur-md border border-white/10">
                      {item.name}
                    </span>
                  </div>

                  <div className="hidden sm:block absolute bottom-3 left-3 right-3">
                    <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded border font-mono ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-amber-500 mt-1">
                    Key Models: {item.focus}
                  </p>
                  <p className="text-xs text-neutral-300 mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-t border-neutral-800/80 text-xs">
                <span className="text-neutral-400 font-mono text-[11px]">
                  {item.stats}
                </span>

                <span className="font-bold text-amber-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform whitespace-nowrap shrink-0">
                  <span>Explore {item.region} Inventory</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
