/** Landing (showcase) page copy. Qualitative claims only: no invented statistics. */
export const BUILT_FOR = 'Built for Aethermind 2026 – https://aethermind.bracucc.org/'

export const landingBn = {
  nav: { label: 'পাতার অংশ', story: 'সমস্যা', how: 'কীভাবে', tour: 'স্ক্রিন', score: 'ভরসা স্কোর', lender: 'ঋণদাতা', roadmap: 'রোডম্যাপ' },
  openApp: 'অ্যাপ খুলুন',
  hero: {
    kicker: 'পাড়ার মুদি দোকানের ডিজিটাল খাতা',
    body: 'দোকানি নিজের টানে বলেন, মুদি.এআই খাতা লিখে রাখে: বাকি, স্টক, মেয়াদ, বিক্রি। সেই খাতা থেকেই তৈরি হয় ভরসা স্কোর, যা দিয়ে দোকানি নিজের সম্মতিতে ঋণ চাইতে পারেন।',
    ctaApp: 'প্রোটোটাইপ খুলুন',
    ctaLender: 'ঋণদাতার দৃশ্য',
    dialects: 'প্রমিত · ঢাকাইয়া · চাটগাঁইয়া',
    slipSaid: 'দোকানি বললেন',
    slipSaidText: '“রহিমকে দুইশো টাকা বাকি দিলাম”',
    slipLedger: 'খাতায় উঠল',
    slipLedgerText: 'রহিম উদ্দিন · বাকি',
    bookLabel: 'খাতা',
  },
  story: {
    kicker: 'সমস্যা',
    title: 'লাল খাতায় সব লেখা থাকে, কিন্তু ব্যাংক সেটা পড়তে পারে না',
    points: [
      { title: 'বাকি মনে রাখা কঠিন', body: 'কে কবে কত নিয়েছেন তা খাতার পাতায় আর মাথায় ছড়িয়ে থাকে। পুরোনো বাকি নীরবে হারিয়ে যায়।' },
      { title: 'স্টক আর মেয়াদ চোখ এড়ায়', body: 'দুধ, পাউরুটি, দই মেয়াদ পেরিয়ে নষ্ট হয়; দরকারি জিনিস উৎসবের আগেই ফুরিয়ে যায়।' },
      { title: 'ঋণ পেতে কাগজ লাগে', body: 'বছরের পর বছর সৎভাবে ব্যবসা চললেও লিখিত প্রমাণ নেই, তাই আনুষ্ঠানিক ঋণের দরজা বন্ধ থাকে।' },
    ],
  },
  how: {
    kicker: 'কীভাবে কাজ করে',
    title: 'বলা থেকে ঋণ পর্যন্ত তিন ধাপ',
    steps: [
      { title: 'বলুন', body: 'টাইপ করতে হয় না। নিজের টানে বলুন, অ্যাপ নিশ্চিত করার একটা স্লিপ দেখায়।' },
      { title: 'খাতা নিজেই গুছায়', body: 'বাকির বয়স, কম স্টক, মেয়াদ, উৎসবের আগের চাহিদা আপনা থেকেই সামনে আসে।' },
      { title: 'ভরসা স্কোর', body: 'নিয়মিত খাতা থেকে ৯০০-এর মধ্যে স্কোর। দোকানি চাইলে কিউআর দিয়ে ঋণদাতাকে দেখান।' },
    ],
  },
  tour: {
    kicker: 'স্ক্রিন ট্যুর',
    title: 'ফোনটা আসল প্রোটোটাইপ, ট্যাপ করে দেখুন',
    hint: 'একটা স্ক্রিন বেছে নিন, ফোন সেখানে চলে যাবে',
    loading: 'ফোন চালু হচ্ছে…',
    phoneLabel: 'চলমান প্রোটোটাইপ: {screen}',
    openFull: 'পুরো পর্দায় খুলুন',
  },
  score: {
    kicker: 'ভরসা স্কোর',
    title: 'খাতা থেকে বিশ্বাস, বিশ্বাস থেকে ঋণ',
    body: 'স্কোর কোনো কালো বাক্স নয়। প্রতিটি কারণ কত পয়েন্ট যোগ বা বিয়োগ করল তা দোকানি নিজে দেখেন, আর জানেন কী করলে স্কোর বাড়বে।',
    points: [
      { title: 'সম্মতি ছাড়া কিছুই নয়', body: 'কোন তথ্য দেখানো হবে তা দোকানি বেছে নেন।' },
      { title: 'নির্দিষ্ট সময়ের জন্য', body: '৭, ৩০ বা ৯০ দিন পর নিজে থেকেই বন্ধ হয়ে যায়।' },
      { title: 'সারাংশ, খুঁটিনাটি নয়', body: 'আলাদা আলাদা লেনদেন কখনো শেয়ার হয় না।' },
    ],
    cta: 'স্কোর স্ক্রিন দেখুন',
  },
  lender: {
    kicker: 'ঋণদাতার জন্য',
    title: 'কাগজের বদলে খাতার প্রমাণ',
    body: 'ক্ষুদ্রঋণ প্রতিষ্ঠান দেখতে পায় কারা স্কোর শেয়ার করেছেন, প্রতিটি স্কোরের কারণ, আর কোন তথ্য দেখার অনুমতি আছে।',
    cta: 'ঋণদাতার ড্যাশবোর্ড খুলুন',
  },
  impact: {
    kicker: 'প্রভাব',
    title: 'যে লক্ষ্যগুলোর জন্য বানানো',
    track: 'ট্র্যাক: ক্ষুদ্রঋণ ও আর্থিক অন্তর্ভুক্তি',
    how: {
      '8.10': 'খাতা থেকে তৈরি স্কোর দিয়ে কাগজপত্র ছাড়া দোকানিও আনুষ্ঠানিক ঋণের দরজায় পৌঁছান।',
      '1.4': 'টাইপ বা পড়ার দক্ষতা লাগে না; নিজের টানে বলাই যথেষ্ট।',
      '8.3': 'বাকি আদায়, স্টক আর উৎসবের প্রস্তুতিতে ছোট দোকানের লাভ টেকে।',
      '12.3': 'মেয়াদের আগেই সতর্কতা ও ছাড়ের পরামর্শে খাবার কম নষ্ট হয়।',
    },
  },
  honest: {
    title: 'কোনটা চলে, কোনটা নমুনা',
    realTitle: 'এই প্রোটোটাইপে',
    real: ['সব স্ক্রিন ও ধাপ ট্যাপ করে চালানো যায়', 'বাংলা ও ইংরেজি, বাংলা সংখ্যা ও লাখের হিসাব', 'যোগ করা এন্ট্রি অন্য স্ক্রিনেও দেখা যায়'],
    simTitle: 'বিল্ড পর্বে আসবে',
    sim: ['উপভাষা বোঝা কণ্ঠ-মডেল (এখন লেখা বাক্য)', 'মেমো পড়ার ওসিআর (এখন একটা নমুনা মেমো)', 'অফলাইন ডেটাবেস ও নিরাপদ শেয়ারিং'],
  },
  roadmap: {
    kicker: 'রোডম্যাপ',
    title: 'প্রোটোটাইপ থেকে পাড়ার দোকানে',
    now: 'এখন',
    steps: [
      { when: 'রাউন্ড ১ · ডিসেম্বর ২০২৬', title: 'ক্লিক করা যায় এমন প্রোটোটাইপ', body: 'সব স্ক্রিন, দুই ভাষা, নমুনা তথ্য। এই সাইটটাই।' },
      { when: 'বিল্ড পর্ব', title: 'কণ্ঠ আর অফলাইন খাতা', body: 'ফোনেই চলা বাংলা কণ্ঠ-মডেল, উপভাষা-স্তরসহ; নেট ছাড়া চলা ডেটাবেস, নেট এলে ব্যাকআপ।' },
      { when: 'বিল্ড পর্ব', title: 'মেমো, স্টক আর পূর্বাভাস', body: 'হাতে লেখা মেমো পড়ার ওসিআর, স্টক শেষ হওয়ার অনুমান, উৎসবের আগের চাহিদা।' },
      { when: 'বিল্ড পর্ব', title: 'ভরসা স্কোর ও সম্মতির শেয়ার', body: 'কারণসহ স্কোরিং মডেল, মেয়াদসহ সম্মতির লিংক, ঋণদাতার ড্যাশবোর্ড।' },
      { when: 'পাইলট', title: 'পাড়ার দোকানে পরীক্ষা', body: 'চট্টগ্রামের কয়েকটি দোকান আর একটি ক্ষুদ্রঋণ অংশীদারের সঙ্গে; স্থানীয় বক্তা দিয়ে উপভাষা যাচাই।' },
    ],
  },
  team: {
    kicker: 'দল',
    title: 'যারা বানাচ্ছেন',
  },
  notFound: {
    title: 'এই পাতাটা খাতায় নেই',
    body: 'ঠিকানাটা হয়তো ভুল, বা পাতাটা ছিঁড়ে গেছে। চলুন খাতার শুরুতে ফিরি।',
    stamp: 'পাওয়া যায়নি',
    app: 'অ্যাপ খুলুন',
    home: 'প্রথম পাতায় ফিরুন',
  },
  footer: {
    tagline: 'পাড়ার দোকানের খাতা, দোকানির নিজের ভাষায়।',
    fictional: 'সব নাম, দোকান ও ঋণদাতা কাল্পনিক।',
    licence: 'ওপেন সোর্স · MIT লাইসেন্স',
    repo: 'সোর্স কোড',
  },
}

export type LandingDict = typeof landingBn

export const landingEn: LandingDict = {
  nav: { label: 'Page sections', story: 'Problem', how: 'How', tour: 'Screens', score: 'Bhorsha Score', lender: 'Lenders', roadmap: 'Roadmap' },
  openApp: 'Open the app',
  hero: {
    kicker: 'A digital khata for the neighbourhood grocery shop',
    body: 'The shopkeeper speaks in their own dialect and Mudi.ai keeps the books: baki, stock, expiry, sales. The same khata becomes a Bhorsha Score the shopkeeper can share, with consent, to ask for a loan.',
    ctaApp: 'Open the prototype',
    ctaLender: 'Lender view',
    dialects: 'Standard · Dhakaiya · Chittagonian',
    slipSaid: 'The shopkeeper said',
    slipSaidText: '“Gave Rahim ৳200 on credit”',
    slipLedger: 'In the khata',
    slipLedgerText: 'Rahim Uddin · baki',
    bookLabel: 'খাতা',
  },
  story: {
    kicker: 'The problem',
    title: 'The red khata holds everything, but a bank cannot read it',
    points: [
      { title: 'Baki is hard to track', body: 'Who took what, and when, is spread across notebook pages and memory. Old dues quietly disappear.' },
      { title: 'Stock and expiry slip by', body: 'Milk, bread and yoghurt expire on the shelf; staples run out right before a festival.' },
      { title: 'Loans need paperwork', body: 'A shop can run honestly for years with no written proof, so formal credit stays out of reach.' },
    ],
  },
  how: {
    kicker: 'How it works',
    title: 'From a spoken line to a loan, in three steps',
    steps: [
      { title: 'Speak', body: 'No typing. Speak in your own dialect and confirm the slip the app shows.' },
      { title: 'The khata organises itself', body: 'Baki ageing, low stock, expiry and pre-festival demand come up on their own.' },
      { title: 'Bhorsha Score', body: 'A steady khata becomes a 0–900 score. Share it with a lender by QR, only if you want to.' },
    ],
  },
  tour: {
    kicker: 'Screen tour',
    title: 'The phone runs the real prototype. Tap around.',
    hint: 'Pick a screen and the phone goes there',
    loading: 'Starting the phone…',
    phoneLabel: 'Live prototype: {screen}',
    openFull: 'Open full screen',
  },
  score: {
    kicker: 'Bhorsha Score',
    title: 'From khata to trust, from trust to credit',
    body: 'The score is not a black box. The shopkeeper sees how many points each factor added or removed, and what would raise it.',
    points: [
      { title: 'Nothing without consent', body: 'The shopkeeper chooses exactly what is shown.' },
      { title: 'Time-limited', body: 'Access ends by itself after 7, 30 or 90 days.' },
      { title: 'Summaries, not details', body: 'Individual transactions are never shared.' },
    ],
    cta: 'See the score screen',
  },
  lender: {
    kicker: 'For lenders',
    title: 'Proof from the khata instead of paperwork',
    body: 'A microfinance officer sees who shared their score, the reasons behind each score, and which data they are allowed to see.',
    cta: 'Open the lender dashboard',
  },
  impact: {
    kicker: 'Impact',
    title: 'The targets it is built for',
    track: 'Track: Microfinance & Financial Inclusion',
    how: {
      '8.10': 'A score built from the khata brings shops without paperwork to the door of formal credit.',
      '1.4': 'No typing or reading skills needed; speaking in your own dialect is enough.',
      '8.3': 'Better baki collection, stock and festival planning keep a small shop profitable.',
      '12.3': 'Early expiry alerts and discount suggestions mean less food thrown away.',
    },
  },
  honest: {
    title: 'What runs, what is sample',
    realTitle: 'In this prototype',
    real: ['Every screen and flow is clickable', 'Bangla and English, with Bangla digits and lakh grouping', 'Entries you add show up across screens'],
    simTitle: 'Coming in the build phase',
    sim: ['Dialect-aware speech model (scripted sentences for now)', 'Memo OCR (one sample memo for now)', 'Offline database and secure sharing'],
  },
  roadmap: {
    kicker: 'Roadmap',
    title: 'From prototype to the neighbourhood shop',
    now: 'Now',
    steps: [
      { when: 'Round 1 · December 2026', title: 'Clickable prototype', body: 'Every screen, both languages, sample data. This site.' },
      { when: 'Build phase', title: 'Voice and an offline khata', body: 'On-device Bangla speech model with dialect layers; an offline-first database that backs up when online.' },
      { when: 'Build phase', title: 'Memos, stock and forecasts', body: 'OCR for handwritten memos, run-out predictions for stock, pre-festival demand.' },
      { when: 'Build phase', title: 'Bhorsha Score and consent sharing', body: 'An explainable scoring model, expiring consent links and the lender dashboard.' },
      { when: 'Pilot', title: 'Trial in neighbourhood shops', body: 'A few shops in Chattogram and one microfinance partner; dialects checked by native speakers.' },
    ],
  },
  team: {
    kicker: 'Team',
    title: 'Who is building it',
  },
  notFound: {
    title: 'This page is not in the khata',
    body: 'The address may be wrong, or the page was torn out. Let’s go back to the start of the book.',
    stamp: 'Not found',
    app: 'Open the app',
    home: 'Back to the home page',
  },
  footer: {
    tagline: "The neighbourhood shop's khata, in the shopkeeper's own words.",
    fictional: 'All people, shops and lenders are fictional.',
    licence: 'Open source · MIT licence',
    repo: 'Source code',
  },
}
