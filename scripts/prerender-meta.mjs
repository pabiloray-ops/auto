import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SITE_URL = 'https://www.rs4cars.com';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function unquoteTsString(raw) {
  if (!raw) return '';
  return raw.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\n/g, ' ').trim();
}

function extractField(block, key) {
  const stringRegex = new RegExp(`\\b${key}:\\s*'((?:\\\\'|[^'])*)'`);
  const mStr = block.match(stringRegex);
  if (mStr) return unquoteTsString(mStr[1]);

  const dblRegex = new RegExp(`\\b${key}:\\s*"((?:\\\\"|[^"])*)"`);
  const mDbl = block.match(dblRegex);
  if (mDbl) return unquoteTsString(mDbl[1]);

  const numBoolRegex = new RegExp(`\\b${key}:\\s*(true|false|\\d+(?:\\.\\d+)?)`);
  const mVal = block.match(numBoolRegex);
  if (mVal) return mVal[1];

  return '';
}

function parseCarsData(source) {
  const arrayStart = source.indexOf('export const CARS_DATA');
  if (arrayStart === -1) throw new Error('Could not locate CARS_DATA in src/data/cars.ts');
  const slice = source.slice(arrayStart);
  const blocks = slice.split(/\n  \{\s*\n\s*id:/).slice(1).map((part) => `id:${part}`);

  return blocks.map((block) => {
    const id = extractField(block, 'id');
    const name = extractField(block, 'name');
    const make = extractField(block, 'make');
    const model = extractField(block, 'model');
    const trim = extractField(block, 'trim');
    const year = Number(extractField(block, 'year'));
    const priceEur = Number(extractField(block, 'priceEur'));
    const mileageKm = Number(extractField(block, 'mileageKm'));
    const powerHp = Number(extractField(block, 'powerHp'));
    const vatDeductible = extractField(block, 'vatDeductible') === 'true';
    const segment = extractField(block, 'segment');
    const fuelType = extractField(block, 'fuelType');
    const transmission = extractField(block, 'transmission');
    const drivetrain = extractField(block, 'drivetrain');
    const vin = extractField(block, 'vin');
    const availabilityStatus = extractField(block, 'availabilityStatus');

    if (!id || !make || !model || !year || !priceEur) {
      throw new Error(`Incomplete car metadata parsed for id="${id}"`);
    }

    return {
      id,
      name,
      make,
      model,
      trim,
      year,
      priceEur,
      mileageKm,
      powerHp,
      vatDeductible,
      segment,
      fuelType,
      transmission,
      drivetrain,
      vin,
      availabilityStatus,
    };
  });
}

function parseBlogPosts(source) {
  const arrayStart = source.indexOf('export const BLOG_POSTS');
  if (arrayStart === -1) throw new Error('Could not locate BLOG_POSTS in src/data/blogs.ts');
  const slice = source.slice(arrayStart);
  const blocks = slice.split(/\n  \{\s*\n\s*id:/).slice(1).map((part) => `id:${part}`);

  return blocks.map((block) => {
    const slug = extractField(block, 'slug');
    const title = extractField(block, 'title');
    const excerpt = extractField(block, 'excerpt');
    const date = extractField(block, 'date');
    const category = extractField(block, 'category');

    if (!slug || !title || !excerpt) {
      throw new Error(`Incomplete blog metadata parsed for slug="${slug}"`);
    }

    return { slug, title, excerpt, date, category };
  });
}

function replaceMetaTag(html, regex, replacement) {
  if (!regex.test(html)) {
    throw new Error(`Missing expected meta pattern in dist/index.html: ${regex}`);
  }
  return html.replace(regex, replacement);
}

function buildRouteHtml(baseHtml, route) {
  const canonicalUrl = `${SITE_URL}${route.path}`;
  let html = baseHtml;

  html = replaceMetaTag(
    html,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(route.title)}</title>`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(route.description)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeHtml(route.ogType || 'website')}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="index, follow" />`
  );
  html = replaceMetaTag(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );

  // Replace homepage AutoDealer JSON-LD with route-specific structured data
  const jsonLdScripts = (route.jsonLd || [])
    .map(
      (schema, idx) =>
        `<script type="application/ld+json" id="ld-json-route-${idx}">${JSON.stringify(schema)}</script>`
    )
    .join('\n    ');

  html = replaceMetaTag(
    html,
    /<script\s+type="application\/ld\+json"\s+id="ld-json-autodealer">[\s\S]*?<\/script>/i,
    jsonLdScripts
  );

  if (route.noscriptHtml) {
    html = html.replace(
      /<div id="root"><\/div>/i,
      `<div id="root"></div>\n    <noscript>${route.noscriptHtml}</noscript>`
    );
  }

  return html;
}

function writeRouteFile(routePath, html) {
  const cleanRelative = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const targetDir = cleanRelative ? path.join(DIST_DIR, cleanRelative) : DIST_DIR;
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

function main() {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  const cars = parseCarsData(fs.readFileSync(path.join(ROOT_DIR, 'src/data/cars.ts'), 'utf8'));
  const blogs = parseBlogPosts(fs.readFileSync(path.join(ROOT_DIR, 'src/data/blogs.ts'), 'utf8'));

  if (cars.length === 0) throw new Error('No cars parsed from src/data/cars.ts');
  if (blogs.length === 0) throw new Error('No blog posts parsed from src/data/blogs.ts');

  const exportFaqs = [
    {
      question: 'Can private buyers vs. businesses buy VAT-free or on the margin scheme?',
      answer:
        'Eligible EU VAT-registered businesses can purchase VAT-deductible vehicles on a 0% Intra-Community supply invoice once their VAT ID and export delivery are verified. Private buyers purchase vehicles either with applicable Dutch VAT included or under the European margin scheme—every listing clearly states VAT Deductible or Margin Scheme in EUR.',
    },
    {
      question: 'How long does EU delivery typically take?',
      answer:
        'From our Amsterdam hub, typical door-to-door transit takes 1–2 business days to the Netherlands and Belgium, 2–4 business days to Germany, France, and Luxembourg, 3–5 business days to Austria and Denmark, and 4–7 business days to Spain, Italy, and Scandinavia depending on route scheduling.',
    },
    {
      question: 'What documents are included for local registration (e.g., COC, Dutch export docs)?',
      answer:
        'Every export shipment includes the official Dutch registration certificate (kentekencard), RDW export deregistration paperwork, the European Certificate of Conformity (COC) where issued by the manufacturer, commercial invoice, and verified inspection documentation. Temporary export transit plates and insurance can also be arranged.',
    },
    {
      question: 'Is the car insured during transport?',
      answer:
        'Yes. Both enclosed and open transport shipments are carried by licensed European vehicle transporters covered by full CMR goods-in-transit insurance. Photo condition reports are completed at loading in Amsterdam and again upon handover at your delivery address.',
    },
    {
      question: 'Can I get a live video walkaround before paying?',
      answer:
        'Yes. Contact us via WhatsApp or the export quote form to schedule a live video walkaround showing exterior panels, paint-depth readings, interior condition, cold start, VIN plate, and service history before you commit to payment or transport.',
    },
    {
      question: 'Do I need to visit the Netherlands to complete the purchase?',
      answer:
        'No. You are welcome to visit our Amsterdam showroom, just 15 minutes from Schiphol Airport, or complete the entire inspection, invoice, export documentation, and insured door-to-door delivery remotely.',
    },
  ];

  const routes = [
    {
      path: '/inventory/',
      title: 'Used Sports Cars for Sale Europe | RS4 Cars',
      description:
        'Explore used sports cars for sale across Europe, including inspected Audi RS4, RS6, Porsche, and performance vehicles with transparent EUR pricing and EU export.',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Used Sports Cars for Sale Across Europe',
          url: `${SITE_URL}/inventory/`,
          description:
            'Browse inspected used sports cars for sale across Europe with transparent EUR pricing, mileage, and VAT deductible or margin status.',
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: cars.length,
            itemListElement: cars.map((car, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              url: `${SITE_URL}/cars/${encodeURIComponent(car.id)}/`,
              name: `${car.year} ${car.make} ${car.model}`,
            })),
          },
        },
      ],
      noscriptHtml: `<main><h1>Used Sports Cars for Sale Across Europe</h1><p>Browse ${cars.length} inspected performance and used cars with transparent EUR pricing and EU export from Amsterdam.</p><ul>${cars
        .map(
          (car) =>
            `<li><a href="/cars/${encodeURIComponent(car.id)}/">${escapeHtml(
              `${car.year} ${car.name} — €${car.priceEur.toLocaleString('en-US')} (${car.mileageKm.toLocaleString('en-US')} km, ${car.vatDeductible ? 'VAT Deductible' : 'Margin Scheme'})`
            )}</a></li>`
        )
        .join('')}</ul></main>`,
    },
    {
      path: '/eu-export-delivery/',
      title: 'Car Export from Netherlands to Europe | RS4 Cars',
      description:
        'Car export from Netherlands to Europe with COC registration docs, VAT/margin guidance, and EU-wide enclosed car delivery from RS4 Cars.',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'EU Car Export & Door-to-Door Delivery',
          serviceType: 'Automotive Export, COC Paperwork & Cross-Border Vehicle Transport',
          description:
            'Car export from Netherlands to Europe with COC registration docs, VAT/margin guidance, and EU-wide enclosed car delivery from RS4 Cars.',
          url: `${SITE_URL}/eu-export-delivery/`,
          provider: {
            '@type': 'AutoDealer',
            name: 'RS4 Cars',
            url: SITE_URL,
            telephone: '+31-20-894-3100',
            email: 'sales@rs4cars.com',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Arena Boulevard 220',
              addressLocality: 'Amsterdam',
              postalCode: '1101 DJ',
              addressCountry: 'NL',
            },
          },
          areaServed: [
            'Germany',
            'Belgium',
            'France',
            'Spain',
            'Italy',
            'Austria',
            'Sweden',
            'Denmark',
            'Norway',
            'Netherlands',
          ].map((name) => ({ '@type': 'Country', name })),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: exportFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
      noscriptHtml: `<main><h1>Hassle-Free EU Car Export &amp; Door-to-Door Delivery</h1><p>Car export from the Netherlands to private and B2B buyers across Europe with COC registration documentation, VAT/margin guidance, and insured enclosed delivery.</p>${exportFaqs
        .map((faq) => `<h2>${escapeHtml(faq.question)}</h2><p>${escapeHtml(faq.answer)}</p>`)
        .join('')}</main>`,
    },
    ...cars.map((car) => {
      const carUrl = `${SITE_URL}/cars/${encodeURIComponent(car.id)}/`;
      const vatLabel = car.vatDeductible ? 'VAT deductible' : 'Margin scheme';
      const availability = (car.availabilityStatus || '').toLowerCase().includes('reserved')
        ? 'https://schema.org/LimitedAvailability'
        : 'https://schema.org/InStock';

      return {
        path: `/cars/${encodeURIComponent(car.id)}/`,
        title: `${car.year} ${car.make} ${car.model} | RS4 Cars`,
        description: `${car.year} ${car.name} — €${car.priceEur.toLocaleString('en-US')}, ${car.mileageKm.toLocaleString('en-US')} km. ${vatLabel} with EU export & delivery.`,
        ogType: 'product',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Vehicle',
            name: `${car.year} ${car.name}`,
            brand: { '@type': 'Brand', name: car.make },
            manufacturer: car.make,
            model: car.model,
            vehicleConfiguration: car.trim,
            vehicleModelDate: String(car.year),
            bodyType: car.segment,
            fuelType: car.fuelType,
            vehicleTransmission: car.transmission,
            driveWheelConfiguration: car.drivetrain,
            vehicleIdentificationNumber: car.vin,
            mileageFromOdo: {
              '@type': 'QuantitativeValue',
              value: car.mileageKm,
              unitCode: 'KMT',
            },
            vehicleEngine: {
              '@type': 'EngineSpecification',
              enginePower: {
                '@type': 'QuantitativeValue',
                value: car.powerHp,
                unitCode: 'HP',
              },
            },
            itemCondition: 'https://schema.org/UsedCondition',
            url: carUrl,
            offers: {
              '@type': 'Offer',
              url: carUrl,
              price: car.priceEur,
              priceCurrency: 'EUR',
              availability,
              itemCondition: 'https://schema.org/UsedCondition',
              priceValidUntil: '2027-12-31',
              seller: {
                '@type': 'AutoDealer',
                name: 'RS4 Cars',
                url: SITE_URL,
              },
            },
          },
        ],
        noscriptHtml: `<main><h1>${escapeHtml(`${car.year} ${car.name}`)}</h1><p>€${car.priceEur.toLocaleString('en-US')} (${vatLabel}) · ${car.mileageKm.toLocaleString('en-US')} km · ${car.powerHp} HP · ${escapeHtml(car.transmission)}</p><p><a href="/inventory/">Back to all used sports cars for sale across Europe</a> · <a href="/eu-export-delivery/">EU car export and delivery</a></p></main>`,
      };
    }),
    ...blogs.map((post) => {
      const reviewUrl = `${SITE_URL}/reviews/${encodeURIComponent(post.slug)}/`;
      return {
        path: `/reviews/${encodeURIComponent(post.slug)}/`,
        title: `${post.title} | RS4 Cars`,
        description: post.excerpt,
        ogType: 'article',
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.excerpt,
            url: reviewUrl,
            articleSection: post.category,
            publisher: {
              '@type': 'AutoDealer',
              name: 'RS4 Cars',
              url: SITE_URL,
            },
          },
        ],
        noscriptHtml: `<main><article><h1>${escapeHtml(post.title)}</h1><p>${escapeHtml(post.excerpt)}</p><p><a href="/inventory/">Browse European stock</a> · <a href="/eu-export-delivery/">EU car export and delivery</a></p></article></main>`,
      };
    }),
  ];

  // Add a clean noscript fallback on the homepage while keeping AutoDealer JSON-LD untouched
  const homeNoscript = `<main><h1>Quality Used &amp; Performance Cars Across Europe</h1><p>Buy performance cars in Europe at RS4 Cars. Inspected used and performance vehicles with transparent EUR pricing, export support, and EU-wide delivery.</p><p><a href="/inventory/">Browse Stock</a> · <a href="/eu-export-delivery/">EU Car Export and Delivery</a></p></main>`;
  const homeWithNoscript = baseHtml.replace(
    /<div id="root"><\/div>/i,
    `<div id="root"></div>\n    <noscript>${homeNoscript}</noscript>`
  );
  fs.writeFileSync(indexHtmlPath, homeWithNoscript, 'utf8');

  for (const route of routes) {
    const html = buildRouteHtml(baseHtml, route);
    writeRouteFile(route.path, html);
  }

  console.log(
    `[prerender-meta] Generated ${routes.length} canonical route HTML files (+ homepage) in dist/.`
  );
}

main();
