import type { Dict } from './bn'

/** English UI copy (for judges). Must mirror the shape of bn.ts. */
export const en: Dict = {
  meta: {
    langName: 'English',
    toggleLabel: 'ভাষা বদলে বাংলা করুন (Switch language to Bangla)',
    toggleShort: 'বাংলা',
  },
  brand: {
    name: 'Mudi.ai',
    tagline: 'Your khata, in your voice.',
    prototype: 'Prototype · sample data',
  },
  common: {
    taka: 'taka',
    days: '{n} days',
    daysLeft: '{n} days left',
    daysAgo: '{n} days ago',
    today: 'Today',
    yesterday: 'Yesterday',
    seeAll: 'See all',
    back: 'Go back',
    close: 'Close',
    cancel: 'Cancel',
    confirm: 'Confirm',
    edit: 'Edit',
    save: 'Save',
    search: 'Search',
    loading: 'Loading…',
    empty: 'Nothing here yet',
    approx: 'approx.',
    units: '{n} {unit}',
    sampleData: 'Sample data',
  },
  entryType: {
    sale: 'Cash sale',
    baki: 'Baki (credit)',
    joma: 'Joma (paid)',
    purchase: 'Stock bought',
  },
  source: {
    voice: 'by voice',
    scan: 'by scan',
    manual: 'by hand',
  },
  dialect: {
    standard: 'Standard Bangla',
    dhakaiya: 'Dhakaiya',
    chatgaiya: 'Chittagonian',
  },
  stamp: {
    paid: 'Paid',
    risk: 'Risk',
    expiring: 'Expiring',
    new: 'New',
    saved: 'Saved',
    stock: 'In stock',
  },
  risk: {
    low: 'Low risk',
    medium: 'Medium risk',
    high: 'High risk',
  },
  ageing: {
    all: 'All',
    '0-30': '0–30 days',
    '31-60': '31–60 days',
    '60+': '60+ days',
  },
  band: {
    building: 'Building',
    fair: 'Fair',
    good: 'Good',
    strong: 'Strong',
  },
  mic: {
    idle: 'Tap to speak',
    listening: 'Listening… go ahead',
    processing: 'Understanding…',
  },
  meter: {
    completeness: 'Data completeness',
  },
  gauge: {
    outOf: 'out of {max}',
    label: 'Bhorsha Score {value} out of {max}, {band}',
  },
  chart: {
    salaryWeek: 'Salary week',
    missing: 'Not recorded',
    summary: '{n} days of sales, highest {max}',
  },
  device: {
    frameLabel: 'The Mudi.ai app on a phone screen',
  },
  nav: {
    home: 'Home',
    baki: 'Baki',
    stock: 'Stock',
    score: 'Score',
    more: 'More',
    mic: 'Speak',
    micLabel: 'Add an entry by voice',
    main: 'Main menu',
  },
}
