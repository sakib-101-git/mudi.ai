import type { L10n, MemoRow } from '../types'

/** The scripted supplier memo "read" by the simulated memo scan. No OCR runs in this prototype. */
export const memo: { supplier: L10n; memoNo: string; date: string; paperHeader: string; paperTotal: string; rows: MemoRow[] } = {
  /** Printed/hand-written on the physical memo — always Bangla, whatever the UI language. */
  paperHeader: 'ক্যাশ মেমো · নং',
  paperTotal: 'মোট',
  supplier: { bn: 'খাতুনগঞ্জ পাইকারি', en: 'Khatunganj wholesale' },
  memoNo: '482',
  date: '2026-12-05',
  rows: [
    { id: 'm1', productId: 'dal-masur', item: { bn: 'মসুর ডাল', en: 'Red lentils' }, qty: 25, unit: { bn: 'কেজি', en: 'kg' }, buyPrice: 104, lowConfidence: [] },
    { id: 'm2', productId: 'oil-5l', item: { bn: 'সয়াবিন তেল ৫ লি.', en: 'Soybean oil 5 L' }, qty: 6, unit: { bn: 'বোতল', en: 'bottle' }, buyPrice: 878, lowConfidence: ['price'] },
    { id: 'm3', productId: 'sugar', item: { bn: 'চিনি', en: 'Sugar' }, qty: 20, unit: { bn: 'কেজি', en: 'kg' }, buyPrice: 111, lowConfidence: [] },
    { id: 'm4', productId: 'milk', item: { bn: 'প্যাকেট দুধ ৫০০ মি.লি.', en: 'Packet milk 500 ml' }, qty: 24, unit: { bn: 'প্যাকেট', en: 'pack' }, buyPrice: 45, expiry: '2026-12-12', lowConfidence: ['expiry'] },
    { id: 'm5', productId: 'chola', item: { bn: 'ছোলা', en: 'Chickpeas' }, qty: 10, unit: { bn: 'কেজি', en: 'kg' }, buyPrice: 99, lowConfidence: ['qty'] },
    { id: 'm6', productId: 'tea', item: { bn: 'চা পাতা ২০০ গ্রাম', en: 'Tea leaves 200 g' }, qty: 12, unit: { bn: 'প্যাকেট', en: 'pack' }, buyPrice: 108, lowConfidence: [] },
  ],
}
