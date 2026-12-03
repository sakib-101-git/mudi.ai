import type { ForecastEvent } from '../types'

/**
 * Upcoming demand peaks. Countdowns come from src/lib/festivals.ts (approximate, moon-sighting dependent).
 * Suggested quantities are illustrative only.
 */
export const forecastEvents: ForecastEvent[] = [
  {
    id: 'ramadan',
    kind: 'festival',
    festivalId: 'ramadan',
    title: { bn: 'রমজানের প্রস্তুতি', en: 'Get ready for Ramadan' },
    note: {
      bn: 'গত রমজানে ইফতারের জিনিসের বিক্রি প্রায় তিনগুণ হয়েছিল। পাইকারি দাম বাড়ার আগে, ৩–৪ সপ্তাহ আগে কিনে রাখুন।',
      en: 'Last Ramadan, iftar items sold almost 3×. Buy 3–4 weeks early, before wholesale prices climb.',
    },
    items: [
      { productId: 'chola', suggestedQty: 60, upliftPct: 320, reason: { bn: 'ইফতারে প্রতিদিন লাগে', en: 'Needed for iftar every day' } },
      { productId: 'khejur', suggestedQty: 40, upliftPct: 540, reason: { bn: 'রোজা ভাঙতে খেজুর', en: 'Dates to break the fast' } },
      { productId: 'muri', suggestedQty: 50, upliftPct: 260, reason: { bn: 'মুড়ি-চানাচুর ইফতারের সঙ্গী', en: 'Puffed rice is an iftar staple' } },
      { productId: 'oil-5l', suggestedQty: 18, upliftPct: 85, reason: { bn: 'ভাজাপোড়ায় তেলের চাহিদা বাড়ে', en: 'Frying pushes oil demand up' } },
      { productId: 'sugar', suggestedQty: 80, upliftPct: 60, reason: { bn: 'শরবত ও মিষ্টান্ন', en: 'Sherbet and sweets' } },
    ],
    curve: [1, 1, 1.05, 1.1, 1.2, 1.6, 2.4, 2.8, 2.6, 2.5, 2.4, 2.2, 2.6, 3.1],
    helperHint: {
      bn: 'রমজানের প্রথম সপ্তাহে ইফতারের আগে (৪টা–৬টা) ভিড় বাড়ে। একজন বাড়তি সহকারী লাগতে পারে।',
      en: 'The first week of Ramadan gets crowded before iftar (4–6 pm). You may need one extra helper.',
    },
  },
  {
    id: 'salary',
    kind: 'salary',
    title: { bn: 'বেতনের সপ্তাহ', en: 'Salary week' },
    note: {
      bn: 'মাসের ১–৭ তারিখে বিক্রি গড়ে ৩৫% বেশি, বাকি আদায়ও দ্বিগুণ। এই সময়ে চাল-তেল যেন না ফুরায়।',
      en: 'Days 1–7 of the month sell ~35% more and baki collection doubles. Don’t run out of rice and oil.',
    },
    items: [
      { productId: 'rice-miniket', suggestedQty: 150, upliftPct: 40, reason: { bn: 'মাসের চাল একবারে কেনেন', en: 'Families buy the month’s rice at once' } },
      { productId: 'oil-1l', suggestedQty: 36, upliftPct: 35, reason: { bn: 'বেতনের পর বোতল তেল', en: 'Bottled oil after payday' } },
      { productId: 'dal-masur', suggestedQty: 40, upliftPct: 30, reason: { bn: 'স্টক এখনই কম', en: 'Stock is already low' } },
    ],
    curve: [0.9, 0.92, 0.88, 1.2, 1.48, 1.5, 1.45, 1.35, 1.3, 1.25, 1.0, 0.98, 0.95, 0.97],
  },
  {
    id: 'winter',
    kind: 'season',
    title: { bn: 'শীতের পিঠার মৌসুম', en: 'Winter pitha season' },
    note: {
      bn: 'ডিসেম্বর–জানুয়ারিতে পিঠার উপকরণের চাহিদা বাড়ে।',
      en: 'December–January lifts demand for pitha ingredients.',
    },
    items: [
      { productId: 'gur', suggestedQty: 20, upliftPct: 180, reason: { bn: 'খেজুরের গুড় শীতেই বিক্রি হয়', en: 'Date molasses only sells in winter' } },
      { productId: 'rice-flour', suggestedQty: 25, upliftPct: 150, reason: { bn: 'ভাপা ও চিতই পিঠার জন্য', en: 'For bhapa and chitoi pitha' } },
    ],
    curve: [1, 1.1, 1.2, 1.4, 1.6, 1.7, 1.8, 1.8, 1.7, 1.6, 1.5, 1.3, 1.2, 1.1],
  },
]
