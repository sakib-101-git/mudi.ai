import type { BhorshaScore, ScoreBand } from '../types'

/** The demo shop's Bhorsha Score. Points are illustrative; the scoring model is a build-phase item. */
export const score: BhorshaScore = {
  value: 712,
  max: 900,
  band: 'good',
  updated: '2026-12-05',
  dataDays: 60,
  factors: [
    {
      id: 'consistency',
      label: { bn: 'নিয়মিত হিসাব রাখা', en: 'Keeps books consistently' },
      detail: { bn: '৬০ দিনের ৫৪ দিনই হিসাব লিখেছেন', en: 'Recorded entries on 54 of 60 days' },
      points: 86,
    },
    {
      id: 'stable-sales',
      label: { bn: 'স্থির বিক্রি', en: 'Stable sales' },
      detail: { bn: 'দৈনিক বিক্রি ওঠানামা কম, প্রতি মাসে একটু বাড়ছে', en: 'Low day-to-day swings, growing slightly each month' },
      points: 64,
    },
    {
      id: 'recovery',
      label: { bn: 'বাকি আদায়ের হার ৮৭%', en: '87% baki recovered' },
      detail: { bn: 'দেওয়া বাকির বেশিরভাগই ৩০ দিনের মধ্যে ফেরত আসে', en: 'Most credit comes back within 30 days' },
      points: 48,
    },
    {
      id: 'old-dues',
      label: { bn: '৬০ দিনের বেশি পুরোনো বাকি', en: 'Baki older than 60 days' },
      detail: { bn: '৩ জন ক্রেতার কাছে ৳১৩,৯০০ আটকে আছে', en: '৳13,900 stuck with 3 customers' },
      points: -38,
    },
    {
      id: 'missing-cash',
      label: { bn: 'নগদ বিক্রির তথ্য অসম্পূর্ণ', en: 'Gaps in cash-sale records' },
      detail: { bn: '৬ দিন নগদ বিক্রি লেখা হয়নি', en: 'Cash sales not recorded on 6 days' },
      points: -22,
    },
  ],
  tips: [
    {
      id: 'daily-cash',
      text: { bn: 'প্রতিদিন দোকান বন্ধের আগে নগদ বিক্রি বলে দিন', en: 'Speak your cash total every day before closing' },
      gain: { bn: '+১৫–২৫ পয়েন্ট', en: '+15–25 pts' },
    },
    {
      id: 'collect-old',
      text: { bn: '৬০ দিনের বেশি পুরোনো ৩টি বাকি আদায় করুন', en: 'Collect the 3 dues older than 60 days' },
      gain: { bn: '+২০ পয়েন্ট', en: '+20 pts' },
    },
    {
      id: 'scan-memos',
      text: { bn: 'পাইকারি মেমো স্ক্যান করে রাখুন, ৩ মাস', en: 'Scan supplier memos for 3 months' },
      gain: { bn: '+১০–১৫ পয়েন্ট', en: '+10–15 pts' },
    },
  ],
  history: [
    { month: { bn: 'জুলা', en: 'Jul' }, value: 640 },
    { month: { bn: 'আগ', en: 'Aug' }, value: 655 },
    { month: { bn: 'সেপ্টে', en: 'Sep' }, value: 671 },
    { month: { bn: 'অক্টো', en: 'Oct' }, value: 684 },
    { month: { bn: 'নভে', en: 'Nov' }, value: 698 },
    { month: { bn: 'ডিসে', en: 'Dec' }, value: 712 },
  ],
}

export const SCORE_BANDS: { band: ScoreBand; min: number; max: number }[] = [
  { band: 'building', min: 0, max: 499 },
  { band: 'fair', min: 500, max: 649 },
  { band: 'good', min: 650, max: 749 },
  { band: 'strong', min: 750, max: 900 },
]

export function bandFor(value: number): ScoreBand {
  return SCORE_BANDS.find((b) => value >= b.min && value <= b.max)?.band ?? 'building'
}
