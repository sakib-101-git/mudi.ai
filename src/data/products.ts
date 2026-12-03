import type { Product } from '../types'

const S = {
  wholesale: { bn: 'খাতুনগঞ্জ পাইকারি', en: 'Khatunganj wholesale' },
  dairy: { bn: 'দুগ্ধ ডিলার (নমুনা)', en: 'Dairy dealer (sample)' },
  bakery: { bn: 'পাড়ার বেকারি', en: 'Local bakery' },
  distributor: { bn: 'পরিবেশক (নমুনা)', en: 'Distributor (sample)' },
  bazar: { bn: 'রেয়াজউদ্দিন বাজার', en: 'Reazuddin Bazar' },
}

const kg = { bn: 'কেজি', en: 'kg' }
const pc = { bn: 'পিস', en: 'pc' }
const pkt = { bn: 'প্যাকেট', en: 'pack' }
const btl = { bn: 'বোতল', en: 'bottle' }
const hali = { bn: 'হালি', en: 'hali (4)' }

/** ~30 typical mudi dokan items with Dec 2026-style prices in ৳ (generic, no brands). */
export const products: Product[] = [
  { id: 'rice-miniket', name: { bn: 'মিনিকেট চাল', en: 'Miniket rice' }, category: 'grain', unit: kg, stock: 140, reorderLevel: 50, buyPrice: 72, sellPrice: 78, soldLast30: 410, supplier: S.wholesale },
  { id: 'rice-coarse', name: { bn: 'মোটা চাল', en: 'Coarse rice' }, category: 'grain', unit: kg, stock: 90, reorderLevel: 40, buyPrice: 54, sellPrice: 58, soldLast30: 260, supplier: S.wholesale },
  { id: 'dal-masur', name: { bn: 'মসুর ডাল', en: 'Red lentils' }, category: 'grain', unit: kg, stock: 12, reorderLevel: 20, buyPrice: 105, sellPrice: 115, soldLast30: 118, supplier: S.wholesale },
  { id: 'oil-1l', name: { bn: 'সয়াবিন তেল ১ লি.', en: 'Soybean oil 1 L' }, category: 'oil', unit: btl, stock: 24, reorderLevel: 15, buyPrice: 180, sellPrice: 189, soldLast30: 96, supplier: S.distributor },
  { id: 'oil-5l', name: { bn: 'সয়াবিন তেল ৫ লি.', en: 'Soybean oil 5 L' }, category: 'oil', unit: btl, stock: 3, reorderLevel: 6, buyPrice: 880, sellPrice: 920, soldLast30: 21, supplier: S.distributor },
  { id: 'sugar', name: { bn: 'চিনি', en: 'Sugar' }, category: 'grocery', unit: kg, stock: 30, reorderLevel: 15, buyPrice: 112, sellPrice: 120, soldLast30: 88, supplier: S.wholesale },
  { id: 'atta', name: { bn: 'খোলা আটা', en: 'Loose flour (atta)' }, category: 'grain', unit: kg, stock: 40, reorderLevel: 15, buyPrice: 48, sellPrice: 55, soldLast30: 74, supplier: S.wholesale },
  { id: 'salt', name: { bn: 'লবণ ১ কেজি', en: 'Salt 1 kg' }, category: 'grocery', unit: pkt, stock: 35, reorderLevel: 12, buyPrice: 38, sellPrice: 42, soldLast30: 40, supplier: S.distributor },
  { id: 'onion', name: { bn: 'দেশি পেঁয়াজ', en: 'Local onion' }, category: 'produce', unit: kg, stock: 25, reorderLevel: 15, buyPrice: 70, sellPrice: 80, soldLast30: 120, supplier: S.bazar },
  { id: 'garlic', name: { bn: 'রসুন', en: 'Garlic' }, category: 'produce', unit: kg, stock: 4, reorderLevel: 5, buyPrice: 180, sellPrice: 200, soldLast30: 18, supplier: S.bazar },
  { id: 'potato', name: { bn: 'আলু', en: 'Potato' }, category: 'produce', unit: kg, stock: 60, reorderLevel: 25, buyPrice: 28, sellPrice: 35, soldLast30: 190, supplier: S.bazar },
  { id: 'eggs', name: { bn: 'মুরগির ডিম', en: 'Eggs' }, category: 'dairy', unit: hali, stock: 40, reorderLevel: 20, buyPrice: 46, sellPrice: 50, expiry: '2026-12-15', soldLast30: 210, supplier: S.distributor },
  { id: 'milk', name: { bn: 'প্যাকেট দুধ ৫০০ মি.লি.', en: 'Packet milk 500 ml' }, category: 'dairy', unit: pkt, stock: 14, reorderLevel: 10, buyPrice: 45, sellPrice: 50, expiry: '2026-12-07', soldLast30: 150, supplier: S.dairy },
  { id: 'bread', name: { bn: 'পাউরুটি', en: 'Sliced bread' }, category: 'bakery', unit: pkt, stock: 8, reorderLevel: 6, buyPrice: 50, sellPrice: 60, expiry: '2026-12-06', soldLast30: 95, supplier: S.bakery },
  { id: 'doi', name: { bn: 'মিষ্টি দই (কাপ)', en: 'Sweet yogurt (cup)' }, category: 'dairy', unit: pc, stock: 10, reorderLevel: 6, buyPrice: 35, sellPrice: 45, expiry: '2026-12-08', soldLast30: 44, supplier: S.dairy },
  { id: 'cake', name: { bn: 'প্যাকেট কেক', en: 'Packet cake' }, category: 'bakery', unit: pc, stock: 36, reorderLevel: 12, buyPrice: 10, sellPrice: 15, expiry: '2026-12-09', soldLast30: 130, supplier: S.bakery },
  { id: 'biscuit', name: { bn: 'টোস্ট বিস্কুট', en: 'Toast biscuits' }, category: 'snack', unit: pkt, stock: 30, reorderLevel: 10, buyPrice: 40, sellPrice: 50, expiry: '2026-12-11', soldLast30: 82, supplier: S.bakery },
  { id: 'chanachur', name: { bn: 'চানাচুর ১৫০ গ্রাম', en: 'Chanachur 150 g' }, category: 'snack', unit: pkt, stock: 20, reorderLevel: 8, buyPrice: 30, sellPrice: 35, soldLast30: 60, supplier: S.distributor },
  { id: 'muri', name: { bn: 'মুড়ি ৫০০ গ্রাম', en: 'Puffed rice 500 g' }, category: 'snack', unit: pkt, stock: 15, reorderLevel: 8, buyPrice: 45, sellPrice: 55, soldLast30: 38, supplier: S.wholesale },
  { id: 'chola', name: { bn: 'ছোলা', en: 'Chickpeas' }, category: 'grain', unit: kg, stock: 10, reorderLevel: 8, buyPrice: 100, sellPrice: 110, soldLast30: 14, supplier: S.wholesale },
  { id: 'khejur', name: { bn: 'খেজুর ৫০০ গ্রাম', en: 'Dates 500 g' }, category: 'grocery', unit: pkt, stock: 4, reorderLevel: 5, buyPrice: 200, sellPrice: 240, soldLast30: 6, supplier: S.wholesale },
  { id: 'tea', name: { bn: 'চা পাতা ২০০ গ্রাম', en: 'Tea leaves 200 g' }, category: 'grocery', unit: pkt, stock: 18, reorderLevel: 8, buyPrice: 110, sellPrice: 125, soldLast30: 52, supplier: S.distributor },
  { id: 'turmeric', name: { bn: 'হলুদ গুঁড়া ১০০ গ্রাম', en: 'Turmeric powder 100 g' }, category: 'spice', unit: pkt, stock: 22, reorderLevel: 8, buyPrice: 45, sellPrice: 55, soldLast30: 12, supplier: S.distributor },
  { id: 'chili', name: { bn: 'মরিচ গুঁড়া ১০০ গ্রাম', en: 'Chili powder 100 g' }, category: 'spice', unit: pkt, stock: 20, reorderLevel: 8, buyPrice: 50, sellPrice: 60, soldLast30: 16, supplier: S.distributor },
  { id: 'soap', name: { bn: 'গায়ে মাখা সাবান', en: 'Bath soap' }, category: 'household', unit: pc, stock: 36, reorderLevel: 12, buyPrice: 45, sellPrice: 55, soldLast30: 48, supplier: S.distributor },
  { id: 'detergent', name: { bn: 'কাপড় কাচার পাউডার ৫০০ গ্রাম', en: 'Washing powder 500 g' }, category: 'household', unit: pkt, stock: 12, reorderLevel: 6, buyPrice: 75, sellPrice: 85, soldLast30: 9, supplier: S.distributor },
  { id: 'toothpaste', name: { bn: 'টুথপেস্ট', en: 'Toothpaste' }, category: 'household', unit: pc, stock: 10, reorderLevel: 5, buyPrice: 90, sellPrice: 105, soldLast30: 5, supplier: S.distributor },
  { id: 'noodles', name: { bn: 'নুডলস', en: 'Instant noodles' }, category: 'snack', unit: pkt, stock: 48, reorderLevel: 20, buyPrice: 20, sellPrice: 25, soldLast30: 140, supplier: S.distributor },
  { id: 'gur', name: { bn: 'খেজুরের গুড়', en: 'Date-palm molasses' }, category: 'grocery', unit: kg, stock: 3, reorderLevel: 5, buyPrice: 260, sellPrice: 300, soldLast30: 22, supplier: S.bazar },
  { id: 'rice-flour', name: { bn: 'চালের গুঁড়া', en: 'Rice flour' }, category: 'grain', unit: kg, stock: 5, reorderLevel: 6, buyPrice: 70, sellPrice: 80, soldLast30: 28, supplier: S.wholesale },
  { id: 'semai', name: { bn: 'সেমাই ২০০ গ্রাম', en: 'Vermicelli 200 g' }, category: 'grocery', unit: pkt, stock: 12, reorderLevel: 6, buyPrice: 35, sellPrice: 45, soldLast30: 7, supplier: S.distributor },
]

export function getProduct(id: string): Product {
  const p = products.find((x) => x.id === id)
  if (!p) throw new Error(`Unknown product: ${id}`)
  return p
}

export const lowStock = products.filter((p) => p.stock <= p.reorderLevel)
