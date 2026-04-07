import { writeFile, mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const BASE_URL = 'https://www.mintlify.com';
const PUBLIC_DIR = join(__dirname, '..', 'public');

const assets = [
  // Hero
  { url: '/hero/hero-image-light.webp', dest: 'images/hero-image-light.webp' },
  { url: '/hero/hero-image-dark.webp', dest: 'images/hero-image-dark.webp' },
  { url: '/hero/bg-light.webp', dest: 'images/bg-light.webp' },
  { url: '/hero/bg-dark.webp', dest: 'images/bg-dark.webp' },
  // Enterprise
  { url: '/enterprise/anthropic.webp', dest: 'images/customers/anthropic.webp' },
  // Customer stories
  { url: '/customers/perplexity.webp', dest: 'images/customers/perplexity.webp' },
  { url: '/customers/x.webp', dest: 'images/customers/x.webp' },
  { url: '/customers/kalshi.webp', dest: 'images/customers/kalshi.webp' },
  { url: '/customers/cognition.webp', dest: 'images/customers/cognition.webp' },
  { url: '/customers/togetherai.webp', dest: 'images/customers/togetherai.webp' },
  { url: '/customers/laravel.webp', dest: 'images/customers/laravel.webp' },
  { url: '/customers/replit.webp', dest: 'images/customers/replit.webp' },
  { url: '/customers/lovable.webp', dest: 'images/customers/lovable.webp' },
  { url: '/customers/vercel.webp', dest: 'images/customers/vercel.webp' },
  { url: '/customers/fidelity.webp', dest: 'images/customers/fidelity.webp' },
  { url: '/customers/anaconda.webp', dest: 'images/customers/anaconda.webp' },
  { url: '/customers/loops-cover.webp', dest: 'images/customers/loops-cover.webp' },
  // Favicons (common patterns)
  { url: '/favicon.ico', dest: 'seo/favicon.ico' },
  { url: '/favicon.svg', dest: 'seo/favicon.svg' },
  { url: '/apple-touch-icon.png', dest: 'seo/apple-touch-icon.png' },
];

async function downloadAsset(url, dest) {
  const fullUrl = BASE_URL + url;
  const fullDest = join(PUBLIC_DIR, dest);

  try {
    await mkdir(dirname(fullDest), { recursive: true });
    const response = await fetch(fullUrl);
    if (!response.ok) {
      console.warn(`  SKIP ${url} (${response.status})`);
      return;
    }
    const buffer = await response.arrayBuffer();
    await writeFile(fullDest, Buffer.from(buffer));
    console.log(`  OK   ${dest}`);
  } catch (err) {
    console.warn(`  FAIL ${url}: ${err.message}`);
  }
}

// Batch download (4 at a time)
async function batchDownload(items, concurrency = 4) {
  for (let i = 0; i < items.length; i += concurrency) {
    const batch = items.slice(i, i + concurrency);
    await Promise.all(batch.map(a => downloadAsset(a.url, a.dest)));
  }
}

console.log('Downloading Mintlify assets...');
await batchDownload(assets);
console.log('Done.');
