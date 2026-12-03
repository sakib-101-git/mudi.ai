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
