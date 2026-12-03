import type { L10n, MemoRow } from '../types'

/** The scripted supplier memo "read" by the simulated memo scan. No OCR runs in this prototype. */
export const memo: { supplier: L10n; memoNo: string; date: string; rows: MemoRow[] } = {
  supplier: { bn: 'খাতুনগঞ্জ পাইকারি', en: 'Khatunganj wholesale' },
  memoNo: '৪৮২',
  date: '2026-12-05',
  rows: [
    { id: 'm1', item: { bn: 'মসুর ডাল', en: 'Red lentils' }, qty: 25, unit: { bn: 'কেজি', en: 'kg' }, buyPrice: 104, lowConfidence: [] },
    { id: 'm2', item: { bn: 'সয়াবিন তেল ৫ লি.', en: 'Soybean oil 5 L' }, qty: 6, unit: { bn: 'বোতল', en: 'bottle' }, buyPrice: 878, lowConfidence: ['price'] },
    { id: 'm3', item: { bn: 'চিনি', en: 'Sugar' }, qty: 20, unit: { bn: 'কেজি', en: 'kg' }, buyPrice: 111, lowConfidence: [] },
    { id: 'm4', item: { bn: 'প্যাকেট দুধ ৫০০ মি.লি.', en: 'Packet milk 500 ml' }, qty: 24, unit: { bn: 'প্যাকেট', en: 'pack' }, buyPrice: 45, expiry: '2026-12-12', lowConfidence: ['expiry'] },
    { id: 'm5', item: { bn: 'ছোলা', en: 'Chickpeas' }, qty: 10, unit: { bn: 'কেজি', en: 'kg' }, buyPrice: 99, lowConfidence: ['qty'] },
    { id: 'm6', item: { bn: 'চা পাতা ২০০ গ্রাম', en: 'Tea leaves 200 g' }, qty: 12, unit: { bn: 'প্যাকেট', en: 'pack' }, buyPrice: 108, lowConfidence: [] },
  ],
}
