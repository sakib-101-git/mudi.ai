import { useState } from 'react'
import { useParams } from 'react-router'
import { motion } from 'motion/react'
import { HandCoins, LinkSimple, Lightbulb, PaperPlaneTilt } from '@phosphor-icons/react'
import { Button, ButtonLink } from '../../components/Button'
import { LedgerList, type LedgerRow } from '../../components/LedgerList'
import { RiskBadge } from '../../components/RiskBadge'
import { Stamp } from '../../components/Stamp'
import { getCustomer } from '../../data/customers'
import { useT } from '../../i18n/useT'
import { rise, stagger } from '../../lib/motion'
import { balanceOf } from '../derived'
import { useApp } from '../state'
import { ScreenHeader } from '../components/ScreenHeader'
import { Section } from '../components/Section'
import { PaymentSheet } from './customer/PaymentSheet'
import { ReminderBubble } from './customer/ReminderBubble'

export default function CustomerDetail() {
  const { id = '' } = useParams()
  const { t, l, f, money, date, timeStacked } = useT()
  const app = useApp()
  const [paying, setPaying] = useState(false)
  const [justPaid, setJustPaid] = useState(false)
  const c = getCustomer(id)

  if (!c) {
    return (
      <div>
        <ScreenHeader title={t.baki.title} back backTo="/app/baki" />
        <div className="px-6 py-16 text-center">
          <p className="text-lg font-semibold text-ink">{t.customer.notFound}</p>
          <ButtonLink to="/app/baki" variant="secondary" className="mt-4">
            {t.common.back}
          </ButtonLink>
        </div>
      </div>
    )
  }

  const balance = balanceOf(c, app.balanceDelta)
  const session: LedgerRow[] = app.entries
    .filter((e) => e.customerId === c.id && e.id.startsWith('n'))
    .map((e) => ({ id: e.id, margin: timeStacked(e.time), title: e.item ? l(e.item) : t.entryType[e.type], amount: e.amount, kind: e.type, highlight: true }))
  const rows: LedgerRow[] = [
    ...session,
    ...c.history.map((h, i) => ({
      id: `${c.id}-${i}`,
      margin: date(h.date),
      title: l(h.note),
      amount: h.amount,
      kind: h.type,
      extra: h.type === 'joma' ? <Stamp variant="paid" size="sm" /> : undefined,
    })),
  ]

  return (
    <div className="pb-8">
      <ScreenHeader title={l(c.name)} kicker={l(c.area)} back backTo="/app/baki" />
      <motion.div variants={stagger(0.06)} initial="hidden" animate="show" className="space-y-6 px-4 pt-4">
        <motion.section variants={rise} className="relative">
          <h2 className="font-body text-base font-semibold text-ink-soft">{t.customer.balance}</h2>
          <p className={`font-head text-6xl leading-none ${balance > 0 ? 'text-lal' : 'text-kochu'}`}>{money(balance)}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <RiskBadge level={c.risk} />
            {balance > 0 && <span className="text-sm text-ink-soft">{f(t.customer.since, { n: c.oldestDueDays })}</span>}
          </div>
          <div className="absolute top-2 right-1">
            {balance === 0 || justPaid ? <Stamp key={balance} variant="paid" size="md" thump={justPaid} /> : c.risk === 'high' ? <Stamp variant="risk" size="md" /> : null}
          </div>
        </motion.section>

        <motion.section variants={rise} className="flex gap-3 rounded-card bg-haldi/15 p-4">
          <Lightbulb size={24} weight="duotone" className="shrink-0 text-haldi-ink" aria-hidden="true" />
          <div>
            <h2 className="font-body text-sm font-semibold text-haldi-ink">{t.customer.why}</h2>
            <p className="mt-0.5 text-ink">{l(c.riskReason)}</p>
          </div>
        </motion.section>

        {balance > 0 && (
          <Section title={t.customer.reminder} id="reminder">
            <ReminderBubble c={c} balance={balance} />
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button block className="col-span-2" icon={<PaperPlaneTilt size={20} weight="fill" aria-hidden="true" />} onClick={() => app.showToast(t.customer.reminderSent)}>
                {t.customer.sendReminder}
              </Button>
              <Button variant="secondary" icon={<HandCoins size={20} weight="duotone" aria-hidden="true" />} onClick={() => setPaying(true)}>
                {t.customer.recordPayment}
              </Button>
              <Button variant="secondary" icon={<LinkSimple size={20} weight="bold" aria-hidden="true" />} onClick={() => app.showToast(t.customer.statementReady)}>
                {t.customer.shareStatement}
              </Button>
            </div>
          </Section>
        )}

        <Section title={t.customer.timeline} id="timeline">
          <LedgerList rows={rows} label={t.customer.timeline} animate={false} />
        </Section>
      </motion.div>

      <PaymentSheet
        key={balance}
        open={paying}
        onClose={() => setPaying(false)}
        balance={balance}
        name={l(c.name)}
        onSave={(amount) => {
          app.recordPayment(c.id, c.name, amount)
          setPaying(false)
          setJustPaid(true)
          app.showToast(f(t.customer.paymentRecorded, { name: l(c.name), amount: money(amount) }))
        }}
      />
    </div>
  )
}
