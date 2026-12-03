import { useSearchParams } from 'react-router'
import { motion } from 'motion/react'
import { HourglassMedium, Package, Receipt, SmileyWink } from '@phosphor-icons/react'
import { ButtonLink } from '../../components/Button'
import { Chip } from '../../components/Chip'
import { useT } from '../../i18n/useT'
import { rise, stagger } from '../../lib/motion'
import { expiringProducts, lowStockProducts } from '../derived'
import { useApp } from '../state'
import { useFirstVisit } from '../useFirstVisit'
import { ScreenHeader } from '../components/ScreenHeader'
import { ScreenSkeleton } from '../components/ScreenSkeleton'
import { ExpiringRow, LowStockRow } from './stock/StockRows'

type Tab = 'low' | 'expiring'

export default function Stock() {
  const { t, num } = useT()
  const { stockAdded } = useApp()
  const [params, setParams] = useSearchParams()
  const tab: Tab = params.get('tab') === 'expiring' ? 'expiring' : 'low'
  const loading = useFirstVisit('stock')
  const low = lowStockProducts(stockAdded)
  const expiring = expiringProducts()

  if (loading) return <ScreenSkeleton hero={false} />

  const list = tab === 'low' ? low : expiring
  return (
    <div className="pb-8">
      <ScreenHeader title={t.stock.title} />
      <motion.div variants={stagger(0.06)} initial="hidden" animate="show" className="space-y-5 px-4 pt-4">
        <motion.div variants={rise} role="group" aria-label={t.stock.title} className="flex gap-2">
          <Chip selected={tab === 'low'} tone="lal" count={num(low.length)} icon={<Package size={18} weight="duotone" aria-hidden="true" />} onClick={() => setParams({}, { replace: true })}>
            {t.stock.tabLow}
          </Chip>
          <Chip selected={tab === 'expiring'} tone="haldi" count={num(expiring.length)} icon={<HourglassMedium size={18} weight="duotone" aria-hidden="true" />} onClick={() => setParams({ tab: 'expiring' }, { replace: true })}>
            {t.stock.tabExpiring}
          </Chip>
        </motion.div>

        <motion.div variants={rise}>
          {list.length === 0 ? (
            <div className="flex flex-col items-center gap-2 rounded-card bg-kochu/10 px-6 py-10 text-center">
              <SmileyWink size={44} weight="duotone" className="text-kochu" aria-hidden="true" />
              <p className="font-semibold text-kochu">{t.stock.empty}</p>
            </div>
          ) : (
            <ul key={tab} className="divide-y divide-paper-line overflow-hidden rounded-card bg-paper-2/70 shadow-[inset_0_0_0_1px_var(--paper-line)]">
              {tab === 'low' ? low.map((p) => <LowStockRow key={p.id} p={p} />) : expiring.map((p) => <ExpiringRow key={p.id} p={p} />)}
            </ul>
          )}
        </motion.div>

        <motion.div variants={rise}>
          <ButtonLink to="/app/scan" variant="secondary" block icon={<Receipt size={20} weight="duotone" aria-hidden="true" />}>
            {t.stock.scanCta}
          </ButtonLink>
        </motion.div>
      </motion.div>
    </div>
  )
}
