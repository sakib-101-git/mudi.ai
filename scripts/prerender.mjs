// Build step: write the landing page's static HTML (Bangla, the default language) into dist/index.html.
// Readers who chose English, and every other route, start from an empty #root and render on the client;
// other routes are served dist/spa.html, the untouched app shell. No server code: plain static files.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const { render } = await import(new URL('../dist-ssr/entry-prerender.js', import.meta.url))
// Absolute origin for the social-preview tags: SITE_URL if given, else the Vercel production domain
// (set automatically on Vercel builds), else empty (relative URLs, fine for local builds).
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
const site = (process.env.SITE_URL || (vercel ? `https://${vercel}` : '')).replace(/\/$/, '')
// Preload the fonts Bangla text needs first (src/styles/fonts-bangla.css): they use font-display: optional,
// so they must arrive by first paint to be used at all. Every page is Bangla by default. Anek's Latin
// subset is included because it sets the spaces and punctuation inside Bangla body text.
const fonts = readdirSync('dist/assets').filter((f) =>
  /^(tiro-bangla-bengali-400-normal|anek-bangla-bengali-wght-normal|anek-bangla-latin-wght-normal)-.*\.woff2$/.test(f),
)
if (fonts.length !== 3) throw new Error(`prerender: expected 3 Bangla font files, found ${fonts.length}`)
const preloads = fonts.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`).join('')
const shell = readFileSync('dist/index.html', 'utf8')
  .replaceAll('__SITE_URL__', site)
  .replace('<link rel="icon"', `${preloads}<link rel="icon"`)
if (!shell.includes('<div id="root"></div>')) throw new Error('prerender: #root placeholder not found')
if (!shell.includes('rel="preload"')) throw new Error('prerender: font preload not inserted')

writeFileSync('dist/spa.html', shell)

// On the prerendered page the HTML is already readable, so start the app's scripts after the first
// frame: on slow connections CSS and fonts get the bandwidth first. (spa.html keeps the normal tag.)
const entry = shell.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/)
if (!entry) throw new Error('prerender: entry script tag not found')
const loader = `<script>requestAnimationFrame(function(){setTimeout(function(){var s=document.createElement('script');s.type='module';s.crossOrigin='';s.src='${entry[1]}';document.head.appendChild(s)},0)})</script>`

const clear = `<script>(function(){var r=document.getElementById('root');try{if(location.pathname!=='/'||localStorage.getItem('mudi.lang')==='en')r.replaceChildren()}catch(e){}})()</script>`
const html = shell.replace(entry[0], loader).replace(
  '<div id="root"></div>',
  `<div id="root">${render('bn')}</div>${clear}`,
)
writeFileSync('dist/index.html', html)
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerender: dist/index.html (${(html.length / 1024).toFixed(0)} KB), dist/spa.html, site URL: ${site || '(relative)'}`)
