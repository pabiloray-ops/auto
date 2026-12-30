import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SITE_URL = 'https://www.rs4cars.com';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-cover.jpg`;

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

function extractIdentifier(block, key) {
  const m = block.match(new RegExp(`\\b${key}:\\s*([A-Za-z_][A-Za-z0-9_]*)`));
  return m ? m[1] : '';
}

function parseImageImports(source) {
  const map = {};
  const regex = /import\s+([A-Za-z_][A-Za-z0-9_]*)\s+from\s+['"]\.\.\/assets\/images\/([^'"]+)['"]/g;
  let m;
  while ((m = regex.exec(source)) !== null) {
    map[m[1]] = m[2];
  }
  return map;
}

function buildDistAssetResolver() {
  const assetsDir = path.join(DIST_DIR, 'assets');
  const files = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];

  return function resolveImageUrl(sourceFileName) {
    if (!sourceFileName) return DEFAULT_OG_IMAGE;
    const ext = path.extname(sourceFileName);
    const stem = path.basename(sourceFileName, ext);
    const exact = files.find((f) => f === sourceFileName);
    if (exact) return `${SITE_URL}/assets/${exact}`;
    const hashed = files.find((f) => f.startsWith(`${stem}-`) && f.endsWith(ext));
    if (hashed) return `${SITE_URL}/assets/${hashed}`;
    return DEFAULT_OG_IMAGE;
  };
}

function parseCarsData(source, resolveImageUrl) {
  const imports = parseImageImports(source);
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
    const stockLocation = extractField(block, 'stockLocation');
    const frontVar = extractIdentifier(block, 'exteriorFront');
    const imageUrl = resolveImageUrl(imports[frontVar]);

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
      stockLocation,
      imageUrl,
      isPerformanceStock: false,
      category: '',
    };
  });
}

function parseReferenceSpecs(source) {
  const start = source.indexOf('const REFERENCE_SPECS_BY_ID');
  if (start === -1) return {};
  const end = source.indexOf('function parsePositiveNumber', start);
  const slice = end === -1 ? source.slice(start) : source.slice(start, end);
  const map = {};
  const entryRegex = /'(stock-[^']+)':\s*\{([\s\S]*?)\n  \},/g;
  let m;
  while ((m = entryRegex.exec(slice)) !== null) {
    const id = m[1];
    const body = m[2];
    map[id] = {
      year: Number(extractField(body, 'year')),
      priceEur: Number(extractField(body, 'priceEur')),
      mileageKm: Number(extractField(body, 'mileageKm')),
      vatDeductible: extractField(body, 'vatDeductible') === 'true',
      segment: extractField(body, 'segment'),
      fuelType: extractField(body, 'fuelType'),
      drivetrain: extractField(body, 'drivetrain'),
      powerHp: Number(extractField(body, 'powerHp')),
      vin: extractField(body, 'vin'),
      availabilityStatus: extractField(body, 'availabilityStatus'),
    };
  }
  return map;
}

function parsePerformanceStockCars(source, refSpecsById, resolveImageUrl) {
  const imports = parseImageImports(source);
  const arrayStart = source.indexOf('export const PERFORMANCE_STOCK_ITEMS');
  if (arrayStart === -1) {
    throw new Error('Could not locate PERFORMANCE_STOCK_ITEMS in src/data/performanceStock.ts');
  }
  const arrayEnd = source.indexOf('export function matchesPerformanceCategory', arrayStart);
  const slice = arrayEnd === -1 ? source.slice(arrayStart) : source.slice(arrayStart, arrayEnd);
  const blocks = slice.split(/\n  \{\s*\n\s*id:/).slice(1).map((part) => `id:${part}`);

  return blocks.map((block) => {
    const id = extractField(block, 'id');
    const ref = refSpecsById[id] || {};
    const make = extractField(block, 'make');
    const model = extractField(block, 'model');
    const trim = extractField(block, 'variant');
    const name = extractField(block, 'fullName');
    const category = extractField(block, 'category');
    const description = extractField(block, 'description');
    const transmission = extractField(block, 'transmission');
    const hubLocation = extractField(block, 'hubLocation');
    const rawYear = extractField(block, 'year');
    const rawPrice = extractField(block, 'priceEur');
    const rawMileage = extractField(block, 'mileageKm');
    const rawVat = extractField(block, 'vatStatus');
    const yearMatch = rawYear.match(/\b(19|20)\d{2}\b/);
    const year = yearMatch ? Number(yearMatch[0]) : ref.year;
    const priceDigits = Number(rawPrice.replace(/[^0-9]/g, ''));
    const priceEur = priceDigits > 0 ? priceDigits : ref.priceEur;
    const mileageDigits = Number(rawMileage.replace(/[^0-9]/g, ''));
    const mileageKm = mileageDigits > 0 ? mileageDigits : ref.mileageKm;
    const vatDeductible = /deductible/i.test(rawVat)
      ? true
      : /margin/i.test(rawVat)
        ? false
        : Boolean(ref.vatDeductible);
    const imgVar = extractIdentifier(block, 'image');
    const imageUrl = resolveImageUrl(imports[imgVar]);

    if (!id || !make || !model || !year || !priceEur) {
      throw new Error(`Incomplete performance stock metadata parsed for id="${id}"`);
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
      powerHp: ref.powerHp || 400,
      vatDeductible,
      segment: ref.segment || 'Coupe',
      fuelType: ref.fuelType || 'Petrol',
      transmission,
      drivetrain: ref.drivetrain || 'AWD',
      vin: ref.vin || '',
      availabilityStatus: ref.availabilityStatus || 'In Showroom (Amsterdam)',
      stockLocation: hubLocation,
      description,
      imageUrl,
      isPerformanceStock: true,
      category,
    };
  });
}

function parseMonthYearToIso(label) {
  const months = {
    january: '01',
    february: '02',
    march: '03',
    april: '04',
    may: '05',
    june: '06',
    july: '07',
    august: '08',
    september: '09',
    october: '10',
    november: '11',
    december: '12',
  };
  const m = String(label || '').match(/([A-Za-z]+)\s+(\d{4})/);
  if (!m) return '2025-01-15';
  const monthNum = months[m[1].toLowerCase()] || '01';
  return `${m[2]}-${monthNum}-15`;
}

function parseBlogPosts(source, resolveImageUrl) {
  const imports = parseImageImports(source);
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
    const authorMatch = block.match(/author:\s*\{[\s\S]*?name:\s*'([^']+)'/);
    const authorName = authorMatch ? authorMatch[1] : 'RS4 Cars Editorial Team';
    const coverVar = extractIdentifier(block, 'coverImage');
    const coverImageUrl = resolveImageUrl(imports[coverVar]);

    if (!slug || !title || !excerpt) {
      throw new Error(`Incomplete blog metadata parsed for slug="${slug}"`);
    }

    return {
      slug,
      title,
      excerpt,
      date,
      dateIso: parseMonthYearToIso(date),
      category,
      authorName,
      coverImageUrl,
    };
  });
}

function buildBreadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: `${SITE_URL}${entry.path}`,
    })),
  };
}

function replaceMetaTag(html, regex, replacement) {
  if (!regex.test(html)) {
    throw new Error(`Missing expected meta pattern in dist/index.html: ${regex}`);
  }
  return html.replace(regex, replacement);
}

function buildRouteHtml(baseHtml, route) {
  const canonicalUrl = `${SITE_URL}${route.path}`;
  const ogImage = route.imageUrl || DEFAULT_OG_IMAGE;
  const ogImageAlt = route.imageAlt || route.title;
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
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:secure_url" content="${escapeHtml(ogImage)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />`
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
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}" />`
  );
  html = replaceMetaTag(
    html,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`
  );
  html = replaceMetaTag(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );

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

function getBrandSlug(make) {
  const m = make.toLowerCase();
  if (m.includes('audi')) return 'audi';
  if (m.includes('bmw')) return 'bmw';
  if (m.includes('mercedes')) return 'mercedes-amg';
  if (m.includes('porsche')) return 'porsche';
  if (m.includes('volkswagen')) return 'volkswagen';
  if (m.includes('toyota')) return 'toyota';
  return '';
}

function main() {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  const resolveImageUrl = buildDistAssetResolver();

  const originalCars = parseCarsData(
    fs.readFileSync(path.join(ROOT_DIR, 'src/data/cars.ts'), 'utf8'),
    resolveImageUrl
  );
  const refSpecs = parseReferenceSpecs(
    fs.readFileSync(path.join(ROOT_DIR, 'src/data/performanceStockAsCars.ts'), 'utf8')
  );
  const performanceCars = parsePerformanceStockCars(
    fs.readFileSync(path.join(ROOT_DIR, 'src/data/performanceStock.ts'), 'utf8'),
    refSpecs,
    resolveImageUrl
  );
  const allCars = [...originalCars, ...performanceCars];
  const blogs = parseBlogPosts(
    fs.readFileSync(path.join(ROOT_DIR, 'src/data/blogs.ts'), 'utf8'),
    resolveImageUrl
  );

  if (originalCars.length === 0) throw new Error('No cars parsed from src/data/cars.ts');
  if (performanceCars.length === 0) {
    throw new Error('No cars parsed from src/data/performanceStock.ts');
  }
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

  const stockCollectionPages = [
    {
      path: '/stock/wagons/',
      label: 'Wagons & Estates',
      h1: 'Performance Wagons & Estates In Stock',
      title: 'Performance Wagons & Estates for Sale Europe | RS4 Cars',
      description:
        'Browse inspected performance wagons and estates in stock across Europe—Audi RS6 Avant, BMW M3 Touring, Mercedes-AMG C63 S & E63 S Estate, and Porsche Sport Turismo.',
      intro:
        'Browse inspected performance wagons and estates available in stock across Europe with transparent EUR pricing and insured EU-wide delivery.',
      filterCar: (c) => c.segment === 'Estate',
    },
    {
      path: '/stock/sedans/',
      label: 'Sedans',
      h1: 'Executive & Performance Sedans In Stock',
      title: 'Used Performance Sedans for Sale Europe | RS4 Cars',
      description:
        'Explore inspected executive and performance sedans in stock in the Netherlands with EU export, COC documentation, and door-to-door delivery across Europe.',
      intro:
        'Explore inspected executive and performance sedans available in stock across Europe, ready for immediate reservation and EU-wide delivery.',
      filterCar: (c) => c.segment === 'Sedan' || /sedan|panamera/i.test(c.name),
    },
    {
      path: '/stock/suvs/',
      label: 'SUVs',
      h1: 'Performance & Luxury SUVs In Stock',
      title: 'Performance SUVs for Sale Europe | RS4 Cars',
      description:
        'Browse inspected performance SUVs available in stock across Europe—Audi RS Q8, Mercedes-AMG G63 & GLC 63 S, BMW X5 xDrive50e, and Porsche Macan GTS.',
      intro:
        'Browse inspected performance SUVs available in stock across Europe with EU-wide delivery and full export paperwork handled.',
      filterCar: (c) => c.segment === 'SUV' || c.segment === 'Crossover',
    },
    {
      path: '/stock/hot-hatches/',
      label: 'Hot Hatches',
      h1: 'Hot Hatches & Compact Performance In Stock',
      title: 'Hot Hatches for Sale Europe | RS4 Cars',
      description:
        'Discover inspected hot hatches in stock across Europe—Volkswagen Golf R, GTI Clubsport, Audi RS3 Sportback, Mercedes-AMG A45 S, Toyota GR Yaris, and Honda Civic Type R.',
      intro:
        'Discover Europe’s most sought-after hot hatches in stock from our Netherlands hub, inspected and ready for cross-border delivery.',
      filterCar: (c) =>
        c.category === 'Hot Hatches' ||
        /civic type r|ioniq 5 n|golf|rs3|a45|gr yaris/i.test(c.name),
    },
    {
      path: '/stock/coupes/',
      label: 'Sports Cars & Coupes',
      h1: 'Sports Cars & Coupes In Stock',
      title: 'Sports Cars & Coupes for Sale Europe | RS4 Cars',
      description:
        'Explore pure sports cars and coupes in stock across Europe—Porsche 911 (991/992), BMW M2 & M4 Competition, Audi R8 V10, and Ford Mustang Dark Horse.',
      intro:
        'Explore inspected sports cars and enthusiast coupes available in stock across Europe with enclosed door-to-door delivery.',
      filterCar: (c) => c.segment === 'Coupe' || c.category === 'Sports Cars & Coupes',
    },
    {
      path: '/stock/audi/',
      label: 'Audi',
      h1: 'Audi RS & Performance Cars In Stock',
      title: 'Audi RS Cars for Sale Europe | RS4 Cars',
      description:
        'Browse inspected Audi performance cars in stock across Europe—RS6 Avant, RS3 Sportback & Sedan, RS Q8 / SQ8 / RS Q3, and Audi R8 V10 with EU export delivery.',
      intro:
        'Browse inspected Audi RS and performance models in stock across Europe, backed by transparent EUR pricing and full EU export documentation.',
      filterCar: (c) => c.make.toLowerCase() === 'audi',
    },
    {
      path: '/stock/bmw/',
      label: 'BMW',
      h1: 'BMW M & Performance Cars In Stock',
      title: 'BMW M Cars for Sale Europe | RS4 Cars',
      description:
        'Explore inspected BMW M and performance vehicles in stock across Europe—M3 Touring (G81), M340i Touring, X5 xDrive50e, and M2 / M4 Competition.',
      intro:
        'Explore inspected BMW M and Touring models available in stock from our Amsterdam hub with insured EU-wide delivery.',
      filterCar: (c) => c.make.toLowerCase() === 'bmw',
    },
    {
      path: '/stock/mercedes-amg/',
      label: 'Mercedes-AMG',
      h1: 'Mercedes-AMG Performance Cars In Stock',
      title: 'Mercedes-AMG Cars for Sale Europe | RS4 Cars',
      description:
        'Browse inspected Mercedes-AMG vehicles in stock across Europe—C63 S & E63 S Estate, G63, GLC 63 S, and A45 S 4MATIC+ with transparent EUR pricing and EU delivery.',
      intro:
        'Browse inspected Mercedes-AMG estates, SUVs, and hot hatches available in stock with full export paperwork and insured transport across Europe.',
      filterCar: (c) => c.make.toLowerCase().includes('mercedes'),
    },
    {
      path: '/stock/porsche/',
      label: 'Porsche',
      h1: 'Porsche Sports Cars & SUVs In Stock',
      title: 'Porsche Cars for Sale Europe | RS4 Cars',
      description:
        'Explore inspected Porsche vehicles in stock across Europe—911 (991/992), Macan GTS, Panamera Sport Turismo, and Taycan Cross Turismo.',
      intro:
        'Explore inspected Porsche sports cars, grand tourers, and GTS SUVs available in stock across Europe with insured enclosed delivery.',
      filterCar: (c) => c.make.toLowerCase() === 'porsche',
    },
    {
      path: '/stock/volkswagen/',
      label: 'Volkswagen',
      h1: 'Volkswagen R & GTI Performance Cars In Stock',
      title: 'Volkswagen Golf R & GTI for Sale Europe | RS4 Cars',
      description:
        'Browse inspected Volkswagen Golf R and GTI Clubsport models in stock across Europe with transparent EUR pricing, inspection history, and EU-wide delivery.',
      intro:
        'Browse inspected Volkswagen performance hatchbacks available in stock across Europe with straightforward export paperwork and EU delivery.',
      filterCar: (c) => c.make.toLowerCase() === 'volkswagen',
    },
    {
      path: '/stock/toyota/',
      label: 'Toyota',
      h1: 'Toyota GR & Hybrid Vehicles In Stock',
      title: 'Toyota GR Yaris & Hybrid Cars Europe | RS4 Cars',
      description:
        'Explore inspected Toyota performance and hybrid vehicles in stock across Europe, including the Toyota GR Yaris and RAV4 Prime PHEV with EU delivery.',
      intro:
        'Explore inspected Toyota enthusiast and hybrid models available in stock from our Netherlands hub with EU-wide delivery.',
      filterCar: (c) => c.make.toLowerCase() === 'toyota',
    },
  ].map((col) => {
    const matchedCars = allCars.filter(col.filterCar);
    const canonicalUrl = `${SITE_URL}${col.path}`;
    const coverCar = matchedCars[0];
    return {
      path: col.path,
      title: col.title,
      description: col.description,
      imageUrl: coverCar ? coverCar.imageUrl : DEFAULT_OG_IMAGE,
      imageAlt: col.h1,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: col.h1,
          description: col.description,
          url: canonicalUrl,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: matchedCars.length,
            itemListElement: matchedCars.map((car, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              item: {
                '@type': 'Vehicle',
                name: `${car.year} ${car.name}`,
                brand: { '@type': 'Brand', name: car.make },
                image: car.imageUrl,
                url: `${SITE_URL}/cars/${encodeURIComponent(car.id)}/`,
                offers: {
                  '@type': 'Offer',
                  price: car.priceEur,
                  priceCurrency: 'EUR',
                  availability: 'https://schema.org/InStock',
                },
              },
            })),
          },
        },
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Stock', path: '/inventory/' },
          { name: col.label, path: col.path },
        ]),
      ],
      noscriptHtml: `<main><nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/inventory/">Stock</a> &gt; ${escapeHtml(col.label)}</nav><h1>${escapeHtml(col.h1)}</h1><p>${escapeHtml(col.intro)} <a href="/eu-export-delivery/">Need EU export &amp; enclosed delivery? View our export process</a>.</p><ul>${matchedCars
        .map(
          (car) =>
            `<li><a href="/cars/${encodeURIComponent(car.id)}/">${escapeHtml(
              `${car.year} ${car.name} — €${car.priceEur.toLocaleString('en-US')} (${car.mileageKm.toLocaleString('en-US')} km)`
            )}</a></li>`
        )
        .join('')}</ul></main>`,
    };
  });

  const routes = [
    ...stockCollectionPages,
    {
      path: '/inventory/',
      title: 'Used Sports Cars for Sale Europe | RS4 Cars',
      description:
        'Explore 26 inspected used and performance cars for sale across Europe—Audi RS, BMW M, Mercedes-AMG, Porsche 911 & more with transparent EUR pricing and EU export.',
      imageUrl: DEFAULT_OG_IMAGE,
      imageAlt: 'RS4 Cars European Performance Vehicle Stock',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Used Sports Cars for Sale Across Europe',
          url: `${SITE_URL}/inventory/`,
          description:
            'Browse 26 inspected used sports and performance cars for sale across Europe with transparent EUR pricing, mileage, and VAT deductible or margin status.',
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: allCars.length,
            itemListElement: allCars.map((car, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'Vehicle',
                name: `${car.year} ${car.name}`,
                brand: { '@type': 'Brand', name: car.make },
                image: car.imageUrl,
                url: `${SITE_URL}/cars/${encodeURIComponent(car.id)}/`,
                offers: {
                  '@type': 'Offer',
                  price: car.priceEur,
                  priceCurrency: 'EUR',
                  availability: 'https://schema.org/InStock',
                },
              },
            })),
          },
        },
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Inventory', path: '/inventory/' },
        ]),
      ],
      noscriptHtml: `<main><h1>Used Sports Cars for Sale Across Europe</h1><p>Browse ${allCars.length} live in-stock performance and used cars with EU export from Amsterdam. <a href="/eu-export-delivery/">Need EU export &amp; enclosed delivery? View our export process</a>.</p><ul>${allCars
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
      imageUrl: DEFAULT_OG_IMAGE,
      imageAlt: 'RS4 Cars EU Car Export and Enclosed Delivery',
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
            telephone: '+31-970-102-22666',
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
        buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'EU Export & Delivery', path: '/eu-export-delivery/' },
        ]),
      ],
      noscriptHtml: `<main><h1>Hassle-Free EU Car Export &amp; Door-to-Door Delivery</h1><p>Car export from the Netherlands to private and B2B buyers across Europe with COC registration documentation, VAT/margin guidance, and insured enclosed delivery.</p>${exportFaqs
        .map((faq) => `<h2>${escapeHtml(faq.question)}</h2><p>${escapeHtml(faq.answer)}</p>`)
        .join('')}</main>`,
    },
    ...allCars.map((car) => {
      const carPath = `/cars/${encodeURIComponent(car.id)}/`;
      const carUrl = `${SITE_URL}${carPath}`;
      const vatLabel = car.vatDeductible ? 'VAT deductible' : 'Margin scheme';
      const availability = (car.availabilityStatus || '').toLowerCase().includes('reserved')
        ? 'https://schema.org/LimitedAvailability'
        : 'https://schema.org/InStock';
      const brandSlug = getBrandSlug(car.make);
      const brandCrumb = brandSlug
        ? [{ name: car.make, path: `/stock/${brandSlug}/` }]
        : [];
      const shortTitle = `${car.year} ${car.make} ${car.model} | RS4 Cars`;
      const title =
        shortTitle.length <= 68 ? shortTitle : `${car.year} ${car.make} ${car.model}`;
      const description = `${car.year} ${car.name} — €${car.priceEur.toLocaleString('en-US')}, ${car.mileageKm.toLocaleString('en-US')} km, ${car.powerHp} HP. ${vatLabel} with EU COC & insured European delivery.`;

      return {
        path: carPath,
        title,
        description,
        ogType: 'product',
        imageUrl: car.imageUrl,
        imageAlt: `${car.year} ${car.name} for sale at RS4 Cars Europe`,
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
            ...(car.vin ? { vehicleIdentificationNumber: car.vin } : {}),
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
            image: car.imageUrl,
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
                telephone: '+31-970-102-22666',
              },
            },
          },
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Inventory', path: '/inventory/' },
            ...brandCrumb,
            { name: `${car.year} ${car.make} ${car.model}`, path: carPath },
          ]),
        ],
        noscriptHtml: `<main><nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/inventory/">Inventory</a>${brandSlug ? ` &gt; <a href="/stock/${brandSlug}/">${escapeHtml(car.make)}</a>` : ''} &gt; ${escapeHtml(`${car.year} ${car.make} ${car.model}`)}</nav><h1>${escapeHtml(`${car.year} ${car.name}`)}</h1><p>€${car.priceEur.toLocaleString('en-US')} (${vatLabel}) · ${car.mileageKm.toLocaleString('en-US')} km · ${car.powerHp} HP · ${escapeHtml(car.transmission)} · ${escapeHtml(car.drivetrain)}</p>${car.description ? `<p>${escapeHtml(car.description)}</p>` : ''}<p>Location: ${escapeHtml(car.stockLocation || 'Amsterdam Central Hub')} · RDW Inspected &amp; EU CoC Homologated. <a href="/inventory/">Browse all 26 vehicles</a> · <a href="/eu-export-delivery/">EU car export and delivery</a></p></main>`,
      };
    }),
    ...blogs.map((post) => {
      const reviewPath = `/reviews/${encodeURIComponent(post.slug)}/`;
      const reviewUrl = `${SITE_URL}${reviewPath}`;
      return {
        path: reviewPath,
        title: `${post.title} | RS4 Cars`,
        description: post.excerpt,
        ogType: 'article',
        imageUrl: post.coverImageUrl,
        imageAlt: post.title,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.excerpt,
            image: post.coverImageUrl,
            datePublished: post.dateIso,
            dateModified: '2026-12-30',
            url: reviewUrl,
            mainEntityOfPage: reviewUrl,
            articleSection: post.category,
            author: {
              '@type': 'Person',
              name: post.authorName,
            },
            publisher: {
              '@type': 'AutoDealer',
              name: 'RS4 Cars',
              url: SITE_URL,
            },
          },
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Reviews & Guides', path: '/inventory/' },
            { name: post.title, path: reviewPath },
          ]),
        ],
        noscriptHtml: `<main><article><h1>${escapeHtml(post.title)}</h1><p>By ${escapeHtml(post.authorName)} · ${escapeHtml(post.date)}</p><p>${escapeHtml(post.excerpt)}</p><p><a href="/inventory/">Browse European stock</a> · <a href="/eu-export-delivery/">EU car export and delivery</a></p></article></main>`,
      };
    }),
  ];

  // Add a rich noscript fallback on the homepage linking to key hubs while keeping AutoDealer + WebSite JSON-LD untouched
  const homeNoscript = `<main><h1>Quality Used &amp; Performance Cars Across Europe</h1><p>Buy performance cars in Europe at RS4 Cars. ${allCars.length} inspected used and performance vehicles with transparent EUR pricing, export support, and EU-wide delivery.</p><p><a href="/inventory/">Browse All ${allCars.length} Vehicles</a> · <a href="/eu-export-delivery/">EU Car Export and Delivery</a> · <a href="/stock/wagons/">Wagons</a> · <a href="/stock/suvs/">SUVs</a> · <a href="/stock/hot-hatches/">Hot Hatches</a> · <a href="/stock/coupes/">Sports Cars &amp; Coupes</a></p></main>`;
  const homeWithNoscript = baseHtml.replace(
    /<div id="root"><\/div>/i,
    `<div id="root"></div>\n    <noscript>${homeNoscript}</noscript>`
  );
  fs.writeFileSync(indexHtmlPath, homeWithNoscript, 'utf8');

  for (const route of routes) {
    const html = buildRouteHtml(baseHtml, route);
    writeRouteFile(route.path, html);
  }

  // Verify every sitemap URL resolves to a prerendered HTML file in dist/
  const sitemapPath = path.join(ROOT_DIR, 'public/sitemap.xml');
  if (fs.existsSync(sitemapPath)) {
    const sitemap = fs.readFileSync(sitemapPath, 'utf8');
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const missingRoutes = locs.filter((loc) => {
      const rel = loc.replace(SITE_URL, '').replace(/^\/+/, '').replace(/\/+$/, '');
      const targetFile = rel ? path.join(DIST_DIR, rel, 'index.html') : indexHtmlPath;
      return !fs.existsSync(targetFile);
    });
    if (missingRoutes.length > 0) {
      throw new Error(`Sitemap URLs missing prerendered HTML: ${missingRoutes.join(', ')}`);
    }
    console.log(
      `[prerender-meta] Generated ${routes.length} canonical route HTML files (+ homepage). Verified ${locs.length}/${locs.length} sitemap URLs in dist/.`
    );
  } else {
    console.log(
      `[prerender-meta] Generated ${routes.length} canonical route HTML files (+ homepage) in dist/.`
    );
  }
}

main();
