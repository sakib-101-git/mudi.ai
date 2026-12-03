import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MagnifyingGlass, UserCircleDashed, X } from '@phosphor-icons/react'
import { Button } from '../../components/Button'
import { Chip } from '../../components/Chip'
import { Stamp } from '../../components/Stamp'
import { customers } from '../../data/customers'
import { useT } from '../../i18n/useT'
import { rise, stagger } from '../../lib/motion'
import { useCountUp } from '../../lib/useCountUp'
import type { AgeingBucket } from '../../types'
import { balanceOf } from '../derived'
import { useApp } from '../state'
import { useFirstVisit } from '../useFirstVisit'
import { ScreenHeader } from '../components/ScreenHeader'
import { ScreenSkeleton } from '../components/ScreenSkeleton'
import { SelectInput } from '../components/Field'
import { CustomerRow } from './baki/CustomerRow'

type Bucket = 'all' | AgeingBucket
type Sort = 'amount' | 'oldest' | 'risk'
const RISK_RANK = { high: 0, medium: 1, low: 2 }

export default function BakiList() {
  const { t, l, f, num } = useT()
  const { balanceDelta } = useApp()
  const loading = useFirstVisit('baki')
  const [bucket, setBucket] = useState<Bucket>('all')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState<Sort>('amount')

  const withBal = customers.map((c) => ({ c, bal: balanceOf(c, balanceDelta) })).filter((x) => x.bal > 0)
  const total = withBal.reduce((s, x) => s + x.bal, 0)
  const overdue = withBal.filter((x) => x.c.ageing === '60+').reduce((s, x) => s + x.bal, 0)

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return withBal
      .filter((x) => bucket === 'all' || x.c.ageing === bucket)
      .filter((x) => !needle || [x.c.name.bn, x.c.name.en, x.c.area.bn, x.c.area.en, x.c.phone].some((s) => s.toLowerCase().includes(needle)))
      .sort((a, b) =>
        sort === 'amount' ? b.bal - a.bal : sort === 'oldest' ? b.c.oldestDueDays - a.c.oldestDueDays : RISK_RANK[a.c.risk] - RISK_RANK[b.c.risk] || b.bal - a.bal,
      )
  }, [withBal, bucket, q, sort])

  if (loading) return <ScreenSkeleton />

  const count = (b: Bucket) => withBal.filter((x) => b === 'all' || x.c.ageing === b).length

  return (
    <div className="pb-8">
      <ScreenHeader title={t.baki.title} />
      <motion.div variants={stagger(0.06)} initial="hidden" animate="show" className="space-y-5 px-4 pt-4">
        <BakiHero total={total} overdue={overdue} count={withBal.length} />

        <motion.div variants={rise} className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4" role="group" aria-label={t.baki.sort}>
          {(['all', '0-30', '31-60', '60+'] as const).map((b) => (
            <Chip key={b} selected={bucket === b} tone={b === '60+' ? 'lal' : 'ink'} count={num(count(b))} onClick={() => setBucket(b)}>
              {t.ageing[b]}
            </Chip>
          ))}
        </motion.div>

        <motion.div variants={rise} className="space-y-2">
          <label className="relative block">
            <span className="sr-only">{t.common.search}</span>
            <MagnifyingGlass size={20} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t.baki.search}
              className="min-h-12 w-full rounded-full bg-paper-2 pr-10 pl-10 text-base text-ink shadow-[inset_0_0_0_1px_var(--paper-line)] placeholder:text-ink-soft/80 focus:outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--ink-blue)] [&::-webkit-search-cancel-button]:hidden"
            />
            {q && (
              <button type="button" onClick={() => setQ('')} aria-label={t.baki.clear} className="absolute top-1/2 right-1 grid size-10 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:text-ink">
                <X size={16} weight="bold" aria-hidden="true" />
              </button>
            )}
          </label>
          <div className="flex items-center justify-between gap-3 px-1">
            <p className="text-sm text-ink-soft" aria-live="polite">{f(t.baki.customers, { n: list.length })}</p>
            <label className="flex items-center gap-2">
            <span className="text-sm font-semibold text-ink-soft">{t.baki.sort}</span>
            <SelectInput value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="w-auto rounded-full text-sm">
              <option value="amount">{t.baki.sortAmount}</option>
              <option value="oldest">{t.baki.sortOldest}</option>
              <option value="risk">{t.baki.sortRisk}</option>
            </SelectInput>
            </label>
          </div>
        </motion.div>

        <motion.div variants={rise}>
          {list.length === 0 ? (
            <div className="flex flex-col items-center gap-2 rounded-card bg-paper-2/70 px-6 py-10 text-center">
              <UserCircleDashed size={48} weight="duotone" className="text-ink-soft" aria-hidden="true" />
              <p className="font-semibold text-ink">{f(t.baki.noResults, { q })}</p>
              <p className="text-sm text-ink-soft">{t.baki.noResultsHint}</p>
              <Button variant="ghost" onClick={() => { setQ(''); setBucket('all') }}>
                {t.baki.clear}
              </Button>
            </div>
          ) : (
            <ul aria-label={t.baki.title} className="ledger-margin divide-y divide-paper-line overflow-hidden rounded-card bg-paper-2/70 shadow-[inset_0_0_0_1px_var(--paper-line)] [--margin:3.9rem]">
              <AnimatePresence initial={false}>
                {list.map(({ c, bal }) => (
                  <motion.li key={c.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-label={l(c.name)}>
                    <CustomerRow c={c} balance={bal} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </motion.div>
      </motion.div>
    </div>
  )
}

function BakiHero({ total, overdue, count }: { total: number; overdue: number; count: number }) {
  const { t, f, money } = useT()
  const [ref, shown] = useCountUp<HTMLParagraphElement>(total)
  return (
    <motion.section variants={rise} className="relative">
      <h2 className="font-body text-base font-semibold text-ink-soft">{t.baki.totalDue}</h2>
      <p ref={ref} className="font-head text-6xl leading-none text-lal">
        {money(shown)}
      </p>
      <p className="mt-2 text-sm text-ink-soft">{f(t.baki.customers, { n: count })}</p>
      <div className="mt-3 flex items-center gap-3 rounded-slip bg-lal/8 px-3 py-2">
        <Stamp variant="risk" size="sm" />
        <span className="text-sm font-semibold text-lal">{f(t.baki.overdue, { amount: money(overdue) })}</span>
      </div>
    </motion.section>
  )
}
