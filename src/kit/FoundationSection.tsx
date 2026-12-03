import { Figure } from '../components/Figure'
import { useT } from '../i18n/useT'

const SWATCHES = [
  ['paper', 'bg-paper'],
  ['paper-2', 'bg-paper-2'],
  ['paper-line', 'bg-paper-line'],
  ['ink', 'bg-ink'],
  ['ink-soft', 'bg-ink-soft'],
  ['ink-blue', 'bg-ink-blue'],
  ['lal', 'bg-lal'],
  ['lal-deep', 'bg-lal-deep'],
  ['sindoor', 'bg-sindoor'],
  ['haldi', 'bg-haldi'],
  ['kochu', 'bg-kochu'],
  ['teal', 'bg-teal'],
  ['night', 'bg-night'],
  ['night-2', 'bg-night-2'],
  ['night-line', 'bg-night-line'],
  ['night-text', 'bg-night-text'],
] as const

const FONTS = [
  ['font-bn-display', 'font-bn-display', 'বলুন, হিসাব হবে · ১২,৩৪,৫৬৭'],
  ['font-bn', 'font-bn', 'রহিমকে ২০০ টাকা বাকি দিলাম — যুক্তাক্ষর: ক্ষ ঙ্গ ন্ত্র র্ক'],
  ['font-display', 'font-display', 'Your khata, in your voice.'],
  ['font-ui', 'font-ui', 'Bricolage Grotesque — lender dashboard UI'],
  ['font-figures', 'figures', '৳12,34,567 · ৳১২,৩৪,৫৬৭ · 0123456789'],
] as const

/** Phase 1 review: tokens, type roles, texture utilities and number formatting. */
export function FoundationSection() {
  const { money, num, date, time, lang } = useT()
  return (
    <section aria-labelledby="foundation" className="space-y-10">
      <h2 id="foundation" className="text-4xl text-lal-deep">
        Foundation
      </h2>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {SWATCHES.map(([name, cls]) => (
          <div key={name} className="slip overflow-hidden p-2">
            <div className={`h-14 rounded-slip ${cls} shadow-[inset_0_0_0_1px_rgba(0,0,0,.08)]`} />
            <p className="figures mt-2 text-xs text-ink-soft">--{name}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {FONTS.map(([label, cls, sample]) => (
          <div key={label} className="flex flex-col gap-1 border-b border-paper-line pb-3 sm:flex-row sm:items-baseline sm:gap-6">
            <p className="figures w-40 shrink-0 text-xs text-ink-soft">.{label}</p>
            <p className={`${cls} text-2xl text-ink`}>{sample}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="slip ledger-ruled ledger-margin h-56 p-6 pl-16 [--rule:2.25rem]">
          <p className="font-head text-xl text-lal-deep">ledger-ruled + ledger-margin</p>
        </div>
        <div className="night night-grain flex h-56 flex-col justify-end rounded-card p-6">
          <p className="font-ui text-xl">night + night-grain</p>
          <p className="text-sm text-night-soft">Lender "night ledger" mood</p>
        </div>
      </div>

      <dl className="slip grid gap-x-6 gap-y-2 p-6 sm:grid-cols-[auto_1fr]">
        <dt className="text-ink-soft">formatMoney(1234567)</dt>
        <dd className="figures text-ink-blue">{money(1234567)}</dd>
        <dt className="text-ink-soft">&lt;Figure tabular&gt;</dt>
        <dd className="flex flex-col items-end justify-self-start text-ink-blue">
          <Figure tabular>{money(111111)}</Figure>
          <Figure tabular>{money(888888)}</Figure>
          <Figure tabular>{money(34567)}</Figure>
        </dd>
        <dt className="text-ink-soft">formatNumber(98.5, 1)</dt>
        <dd className="figures text-ink-blue">{num(98.5, 1)}</dd>
        <dt className="text-ink-soft">date (weekday)</dt>
        <dd>{date('2026-12-05', 'weekday')}</dd>
        <dt className="text-ink-soft">time</dt>
        <dd>{time('2026-12-05T18:32:00+06:00')}</dd>
        <dt className="text-ink-soft">lang</dt>
        <dd className="figures">{lang}</dd>
      </dl>
    </section>
  )
}
