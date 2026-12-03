import { Link } from 'react-router'
import { CalendarCheck, HourglassMedium, MoonStars, Package, type Icon } from '@phosphor-icons/react'
import { useT } from '../../../i18n/useT'
import { daysUntil, salaryWeek } from '../../../lib/festivals'
import { expiringProducts, lowStockProducts } from '../../derived'
import { useApp } from '../../state'
import { Section } from '../../components/Section'

interface Alert {
  id: string
  to: string
  text: string
  Icon: Icon
  cls: string
}

/** Horizontal strip of slips: expiring, low stock, salary week, Ramadan countdown. */
export function AlertsStrip() {
  const { t, f } = useT()
  const { stockAdded } = useApp()
  const sw = salaryWeek()
  const alerts: Alert[] = [
    { id: 'exp', to: '/app/stock?tab=expiring', text: f(t.home.alertExpiring, { n: expiringProducts().length }), Icon: HourglassMedium, cls: 'bg-haldi/25 text-haldi-ink' },
    { id: 'low', to: '/app/stock', text: f(t.home.alertLowStock, { n: lowStockProducts(stockAdded).length }), Icon: Package, cls: 'bg-lal/10 text-lal' },
    sw.ongoing
      ? { id: 'sal', to: '/app/forecast', text: f(t.home.alertSalary, { n: sw.daysLeft }), Icon: CalendarCheck, cls: 'bg-teal/12 text-teal-ink' }
      : { id: 'sal', to: '/app/forecast', text: f(t.forecast.salaryNext, { n: sw.daysUntilNext }), Icon: CalendarCheck, cls: 'bg-teal/12 text-teal-ink' },
    { id: 'ram', to: '/app/forecast', text: f(t.home.alertRamadan, { n: daysUntil('ramadan') }), Icon: MoonStars, cls: 'bg-kochu/12 text-kochu' },
  ]
  return (
    <Section title={t.home.alerts} id="alerts">
      <ul className="no-scrollbar -mx-4 flex snap-x gap-2.5 overflow-x-auto px-4 pb-1">
        {alerts.map((a) => (
          <li key={a.id} className="snap-start">
            <Link
              to={a.to}
              className={`flex min-h-14 w-40 items-start gap-2 rounded-slip px-3 py-2.5 text-sm leading-snug font-semibold shadow-[inset_0_0_0_1px_rgba(27,34,48,.06)] ${a.cls}`}
            >
              <a.Icon size={20} weight="duotone" className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{a.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
