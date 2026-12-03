/** Bangla UI copy (default language). Placeholders use {name} and are filled with `fill()`. */
export const bn = {
  meta: {
    langName: 'বাংলা',
    toggleLabel: 'Switch language to English',
    toggleShort: 'EN',
  },
  brand: {
    name: 'মুদি.এআই',
    tagline: 'বলুন, হিসাব হবে',
    prototype: 'প্রোটোটাইপ · নমুনা তথ্য',
  },
  common: {
    taka: 'টাকা',
    days: '{n} দিন',
    daysLeft: '{n} দিন বাকি',
    daysAgo: '{n} দিন আগে',
    today: 'আজ',
    yesterday: 'গতকাল',
    seeAll: 'সব দেখুন',
    back: 'ফিরে যান',
    close: 'বন্ধ করুন',
    cancel: 'বাতিল',
    confirm: 'নিশ্চিত করুন',
    edit: 'বদলান',
    save: 'সংরক্ষণ',
    search: 'খুঁজুন',
    loading: 'লোড হচ্ছে…',
    empty: 'এখনো কিছু নেই',
    approx: 'আনুমানিক',
    units: '{n} {unit}',
    sampleData: 'নমুনা তথ্য',
  },
  entryType: {
    sale: 'নগদ বিক্রি',
    baki: 'বাকি',
    joma: 'জমা',
    purchase: 'মাল কেনা',
  },
  source: {
    voice: 'কণ্ঠে',
    scan: 'স্ক্যানে',
    manual: 'হাতে',
  },
  dialect: {
    standard: 'প্রমিত',
    dhakaiya: 'ঢাকাইয়া',
    chatgaiya: 'চাটগাঁইয়া',
  },
  stamp: {
    paid: 'পরিশোধিত',
    risk: 'ঝুঁকি',
    expiring: 'মেয়াদ শেষ হচ্ছে',
    new: 'নতুন',
    saved: 'খাতায় উঠল',
    stock: 'স্টকে উঠল',
  },
  risk: {
    low: 'কম ঝুঁকি',
    medium: 'মাঝারি ঝুঁকি',
    high: 'বেশি ঝুঁকি',
  },
  ageing: {
    all: 'সব',
    '0-30': '০–৩০ দিন',
    '31-60': '৩১–৬০ দিন',
    '60+': '৬০+ দিন',
  },
  band: {
    building: 'গড়ে উঠছে',
    fair: 'মোটামুটি',
    good: 'ভালো',
    strong: 'খুব ভালো',
  },
  mic: {
    idle: 'বলতে চাপুন',
    listening: 'শুনছি… বলুন',
    processing: 'বুঝে নিচ্ছি…',
  },
  meter: {
    completeness: 'তথ্যের পূর্ণতা',
  },
  gauge: {
    outOf: '{max}-এর মধ্যে',
    label: 'ভরসা স্কোর {value}, {max}-এর মধ্যে, {band}',
  },
  chart: {
    salaryWeek: 'বেতনের সপ্তাহ',
    missing: 'লেখা হয়নি',
    summary: '{n} দিনের বিক্রি, সর্বোচ্চ {max}',
  },
  device: {
    frameLabel: 'ফোনের পর্দায় মুদি.এআই অ্যাপ',
  },
  nav: {
    home: 'হোম',
    baki: 'বাকি',
    stock: 'স্টক',
    score: 'স্কোর',
    more: 'আরও',
    mic: 'বলুন',
    micLabel: 'কণ্ঠে হিসাব লিখুন',
    main: 'প্রধান মেনু',
  },
}

export type Dict = typeof bn
