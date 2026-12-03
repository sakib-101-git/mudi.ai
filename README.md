# Mudi.ai — বলুন, হিসাব হবে

**Your khata, in your voice.** A voice-first digital khata for Bangladesh's neighbourhood grocery shops (*mudi dokan*).

> **Static prototype with fictional sample data.** Every screen is clickable, but there is no backend, no speech
> recognition and no OCR yet: the voice and memo-scan flows play scripted sequences from local mock data.
> All people, shops and lenders are fictional.

**Live mockup:** _link added after the first Vercel deploy_ <!-- TODO(deploy): paste the public Vercel URL here -->

Track: **Microfinance & Financial Inclusion** · SDG targets **8.10 · 1.4 · 8.3 · 12.3**

Built for Aethermind 2026 – https://aethermind.bracucc.org/

---

## The problem

The red cloth-bound *lal khata* holds a neighbourhood shop's whole financial life, but a bank cannot read it.

- **Baki is hard to track.** Who took what on credit, and when, is spread across notebook pages and memory. Old dues quietly disappear.
- **Stock and expiry slip by.** Milk, bread and yoghurt expire on the shelf; staples run out right before a festival.
- **Loans need paperwork.** A shop can run honestly for years with no written proof, so formal credit stays out of reach.

## The solution

The shopkeeper speaks entries in their own dialect (Standard Bangla, Dhakaiya, Chittagonian). Mudi.ai keeps the
books, and the same khata becomes a **Bhorsha Score** (ভরসা স্কোর, "trust score") that the shopkeeper can share,
with consent and for a limited time, to ask a microfinance lender for a loan.

### Features shown in the prototype

1. **Voice ledger.** Say "রহিমকে ২০০ টাকা বাকি দিলাম" → see what was heard and what was understood → a confirm slip opens as a bottom sheet (always in view on a 360px phone), every field editable → on confirm a stamp lands, a mock "SMS sent to customer" line shows the message text (simulated; nothing is sent) and the entry lands in the khata. Below the mic: the latest voice entries and tips on how to phrase an entry.
2. **Baki tracker.** Who owes what and for how long, ageing buckets, late-payment risk badges with a one-line reason, and a polite Bangla reminder with the shop's bKash number.
3. **Memo scan.** A photo of a supplier memo → items, quantity, buying price and expiry filled into stock.
4. **Business dashboard (হিসাব).** Sales and profit charts, best and worst sellers, and a data-completeness meter.
5. **Alerts and forecasts.** Low stock, expiring soon (with discount / return / reorder suggestions), and festival and salary-week demand forecasts.
6. **Bhorsha Score.** A 0–900 score with the points each factor added or removed, tips to raise it, a **what-if simulator** (e.g. collect ৳10,000 of baki older than 60 days → +14 points; mock rules in `src/data/score.ts`, kept consistent with the tips), and a consent sheet that chooses exactly what to share, for 7, 30 or 90 days, through a QR code.
7. **Lender dashboard.** A fictional MFI officer ("Shapla Microfinance (sample)") sees applicants who shared their score, the reasons behind each score, and only the data each shopkeeper allowed.

Plus: Bangla-first UI with a বাংলা / EN toggle (Bangla digits and lakh grouping), onboarding with dialect choice,
an offline-status explainer, and a desktop "stage" that shows the phone with a screen rail and judge notes
(feature, the AI behind it, SDG target).

## Screenshots

| Landing page | Desktop stage (app inside a phone frame, with judge notes) |
|---|---|
| ![Landing page hero in Bangla](docs/screenshots/landing.jpg) | ![Desktop stage with screen rail, phone and annotation panel](docs/screenshots/desktop-stage.jpg) |

| Home | Voice entry | Baki | Share the score |
|---|---|---|---|
| ![Home screen](docs/screenshots/home.jpg) | ![Voice entry confirm slip](docs/screenshots/voice.jpg) | ![Baki customer list](docs/screenshots/baki.jpg) | ![Consent sheet with QR](docs/screenshots/score-share.jpg) |

![Lender dashboard, night ledger theme](docs/screenshots/lender.jpg)

All screenshots and the social preview image (`public/og.jpg`) are captures of this prototype. **No AI-generated
images are used anywhere.** Illustrations (the rickshaw-art floral, the khata book, the score gauge) are hand-written
SVG in the source code.

## Routes

| Route | What it is |
|---|---|
| `/` | Showcase landing page: problem, how it works, a live phone running the prototype, score, lender teaser, why Mudi.ai (an honest comparison with existing khata apps), business model, SDGs, FAQ, roadmap and team |
| `/app` | Shopkeeper app (mobile-first; inside a device frame on screens ≥ 1024px). `/app/onboarding`, `/app/home`, `/app/voice`, `/app/baki`, `/app/baki/:id`, `/app/hisab`, `/app/scan`, `/app/stock`, `/app/forecast`, `/app/score`, `/app/more` |
| `/lender` | Lender dashboard (desktop-first, dark "night ledger" theme) |
| any other path | Branded 404 page ("this page is not in the khata") with links to `/` and `/app` |

Onboarding opens on the first visit and can be reopened from **আরও / More → shortcuts**.

## SDG targets

| Target | How Mudi.ai contributes |
|---|---|
| **8.10** Access to financial services | A score built from the khata brings shops without paperwork to the door of formal credit. |
| **1.4** Equal access to economic resources | No typing or reading skills needed; speaking in your own dialect is enough. |
| **8.3** Growth of micro and small enterprises | Better baki collection, stock and festival planning keep a small shop profitable. |
| **12.3** Halve food waste | Early expiry alerts and discount suggestions mean less food thrown away. |

## Planned architecture (build phase)

Described in words only: this repository contains no backend or AI code during Round 1.

```
 Shopkeeper's phone (offline-first)                         Cloud (when online)
 ┌───────────────────────────────────────────┐             ┌──────────────────────────────────────┐
 │  App UI (this prototype's screens)        │             │  Sync + backup of the encrypted      │
 │  Local encrypted khata database           │──sync──────▶│  khata (per shop)                    │
 │  On-device speech model:                  │             │  Forecast service: sales history +   │
 │    Bangla ASR + dialect layers            │             │    festival / salary-day calendar    │
 │    → normalised text → amount, person,    │             │  Bhorsha Score service: explainable  │
 │      item, baki/joma                      │             │    model, reasons and tips           │
 │  Memo OCR (photo → items, price, expiry)  │             │  Consent service: what is shared,    │
 │  Alerts: low stock, expiry, overdue baki  │             │    with whom, until when (QR token)  │
 └───────────────────────────────────────────┘             └──────────────────┬───────────────────┘
                                                                              │ only with consent
                                                                   ┌──────────▼──────────┐
                                                                   │  Lender dashboard   │
                                                                   │  (MFI loan officer) │
                                                                   └─────────────────────┘
```

- **Offline first.** Every entry is saved on the phone first and backed up when there is a connection.
- **Speech.** A Bangla speech-recognition model runs on the device, with dialect layers for Dhakaiya and Chittagonian. Its text is normalised to standard Bangla, then the amount, person, item and entry type are extracted. The shopkeeper always confirms before anything is written.
- **Memo OCR.** Printed and handwritten supplier memos become stock rows, with a review step before saving.
- **Forecasts.** Sales history combined with a festival and salary-day calendar gives pre-festival stock suggestions.
- **Bhorsha Score.** An explainable scoring model shows the points each factor adds or removes. It uses summaries only and never individual transactions.
- **Consent.** The shopkeeper picks the fields, the lender and the duration (7/30/90 days). Access expires on its own and can be revoked.

## Roadmap

1. **Round 1 · December 2026: clickable prototype.** Every screen, both languages, sample data (this repository).
2. **Build phase: voice and an offline khata.** On-device Bangla speech model with dialect layers; an offline-first database that backs up when online.
3. **Build phase: memos, stock and forecasts.** OCR for handwritten memos, run-out predictions for stock, pre-festival demand.
4. **Build phase: Bhorsha Score and consent sharing.** An explainable scoring model, expiring consent links and the lender dashboard.
5. **Pilot.** A few shops in Chattogram and one microfinance partner; dialects checked by native speakers.

## Team

**INNOVxSaaS** · East Delta University · Department of CSE

| Name | Role |
|---|---|
| Masnoon Mohammad Tahseen Islam | Team Lead · Product & Pitch |
| Syed Nazmus Sakib | Frontend & UX |
| Muhammad Asir Hossain Chowdhury | ML · Bangla Speech & NLP |
| S.M Gazi Salauddin Chowdhury | ML · Credit Scoring & Forecasting |

## Pending review before submission

**Dialect sentences (not yet verified by a native speaker).** These placeholder lines are used in the simulated voice
flow and the onboarding dialect samples (`src/data/voiceScripts.ts`, marked `TODO(dialect)`). They must be checked
by a native speaker on the team before submission:

| Dialect | Sentence | Intended meaning |
|---|---|---|
| Dhakaiya | সুমন ভাইরে তিনশো টেকার তেল বাকিতে দিছি | Gave Suman bhai ৳300 of oil on credit |
| Chittagonian | জসিম ভাইয়ে আজিয়া পাঁচশ টিয়া জমা দিয়ে | Jasim bhai paid ৳500 today |

The standard Bangla sample ("রহিমকে দুইশো টাকা বাকি দিলাম, দুই কেজি চাল") is not a dialect line.

**Why Mudi.ai comparison.** The landing page names TallyKhata and Hishabee and lists only what each says about
itself on its public website and in press coverage (sources in `src/landing/WhyMudi.tsx`, marked `TODO(research)`).
Re-check both lists against the live app-store listings before submission. Names are used for comparison only.

**Hidden sections.** Two landing sections are built but switched off in `src/data/flags.ts` so the live site shows no
empty placeholders: `showVideo` (demo video, `TODO(video)`) and `showValidation` (interview quotes, `TODO(research)`).
Turn a flag on only once real content is in: a recorded demo, and real quotes given with the speaker's consent.
No quotes or numbers are invented.

**Live mockup link** at the top.

## Run it locally

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check, build, and prerender the landing page
npm run preview  # serve the production build
```

`npm run build` also writes the landing page's static HTML into `dist/index.html` (`scripts/prerender.mjs`, using
`src/entry-prerender.tsx`), so the first paint does not wait for JavaScript. This runs only at build time: the deployed
site is plain static files with no server. Other routes are served from `dist/spa.html` (see `vercel.json`).

### Fonts and layout shift

The two Bangla fonts (Tiro Bangla, Anek Bangla) are declared in `src/styles/fonts-bangla.css` with
`font-display: optional` instead of Fontsource's `swap`. When Bangla text was first painted in a fallback font and
then swapped, the landing hero reflowed (CLS about 0.2 in a browser without a Bengali system font). The Latin subsets
of both fonts are included too, because they set the spaces and punctuation inside Bangla text. To make sure the fonts
are usually ready by first paint, the build adds `<link rel="preload">` for the three files Bangla text needs first
(`scripts/prerender.mjs`). If a font still misses first paint, that page view keeps a Noto fallback scaled to the web
font's width and vertical metrics (`size-adjust`, `ascent-override` and related properties), so nothing moves.

Scroll-reveal animations never hide prerendered content: `src/lib/useReveal.ts` keeps everything visible during
hydration, and only sections still below the fold are hidden afterwards and revealed on scroll.

## Quality checks (production build, December 2026)

- **Lighthouse mobile** (local run of the production build, 3 Dec 2026): `/` performance 97–100, CLS 0 · `/app/home` 83 · `/lender` 86 · accessibility, best practices and SEO 100 on all three. The app and lender routes render in the browser, so their LCP waits for the JavaScript chain (about 4–5 s on simulated mobile).
- **axe-core** (WCAG 2.1 A/AA plus best practices): 0 violations on every route, both languages, at 390px and 1440px.
- **Keyboard:** every interactive element is reachable, with a visible haldi focus ring; skip links on every surface.
- **Responsive:** checked at 360, 390, 768, 1024 and 1440px in both languages, with no horizontal overflow. Bangla headings use balanced wrapping (no one-word last lines).
- **Reduced motion:** with `prefers-reduced-motion`, looping and entrance animations stop and the count-ups show their final values.
- `/app` and `/lender` are split into separate bundles that load only when visited.
- No network requests to any outside service: fonts are self-hosted and all data is local.

## AI tools and open-source libraries used

### AI tools

| Tool | Used for |
|---|---|
| **Claude Code** (Anthropic) | Development assistance: writing and refactoring code, UI copy drafts in Bangla and English, accessibility and performance checks, and this README, under the team's direction and review. Commits are made by team members from their own accounts. |

No AI model, AI API or AI-generated image is part of the shipped prototype.

### npm packages (in `package.json`)

| Package | Version | Licence | Purpose |
|---|---|---|---|
| react | 19.3.1 | MIT | UI library |
| react-dom | 19.3.1 | MIT | DOM rendering (and build-time prerender) |
| react-router | 8.5.3 | MIT | Routing |
| motion | 14.14.0 | MIT | Animation |
| @phosphor-icons/react | 2.1.10 | MIT | Icons |
| qrcode.react | 4.2.0 | ISC | Consent QR code (encodes a fake demo URL) |
| @fontsource/tiro-bangla | 5.3.0 | OFL-1.1 | Self-hosted font |
| @fontsource-variable/anek-bangla | 5.3.0 | OFL-1.1 | Self-hosted font |
| @fontsource/instrument-serif | 5.3.0 | OFL-1.1 | Self-hosted font |
| @fontsource-variable/bricolage-grotesque | 5.3.0 | OFL-1.1 | Self-hosted font |
| @fontsource-variable/spline-sans-mono | 5.3.0 | OFL-1.1 | Self-hosted font |
| vite | 8.4.1 | MIT | Build tool and dev server |
| @vitejs/plugin-react | 6.3.1 | MIT | React support for Vite |
| tailwindcss | 4.3.5 | MIT | Styling |
| @tailwindcss/vite | 4.3.5 | MIT | Tailwind integration for Vite |
| typescript | 7.0.2 | Apache-2.0 | Type checking |
| @types/react | 19.3.3 | MIT | React type definitions |
| @types/react-dom | 19.3.0 | MIT | React DOM type definitions |

Packages installed by these are listed in `package-lock.json`.

### Fonts (all SIL Open Font License 1.1, self-hosted through Fontsource)

| Font | Role |
|---|---|
| Tiro Bangla | Bangla display: screen titles, big Bangla numbers, hero headline |
| Anek Bangla (variable) | Bangla UI and body text |
| Instrument Serif | Latin display: English headlines, the wordmark |
| Bricolage Grotesque (variable) | Latin UI and body text, lender dashboard |
| Spline Sans Mono (variable) | Figures: amounts in tables, IDs, timestamps |

### Tools used only for local checks (not in the repository or the build)

| Tool | Licence | Used for |
|---|---|---|
| Playwright (playwright-core) | Apache-2.0 | Screenshots, responsive and keyboard checks |
| Lighthouse | Apache-2.0 | Performance, accessibility and SEO audits |
| axe-core | MPL-2.0 | Accessibility audits |
| source-map-explorer | Apache-2.0 | Bundle size analysis |
| chrome-launcher | Apache-2.0 | Starting Chrome for Lighthouse runs |
| fontTools | MIT | Reading font metrics for the size-adjusted fallbacks |

## Licence

[MIT](LICENSE). Fonts are under the SIL Open Font License 1.1.

Built for Aethermind 2026 – https://aethermind.bracucc.org/
