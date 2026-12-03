import { motion } from 'motion/react'
import { Basket, PencilSimple, UserSound, type Icon } from '@phosphor-icons/react'
import { LedgerList } from '../../../components/LedgerList'
import { useT } from '../../../i18n/useT'
import { rise, stagger } from '../../../lib/motion'
import { useApp } from '../../state'
import { Section } from '../../components/Section'

const TIP_ICONS: Icon[] = [UserSound, Basket, PencilSimple]

/** Below the mic: the last few lines spoken into the khata, and how to phrase an entry. */
export function VoiceHelp() {
  const { t, l, timeStacked } = useT()
  const { entries, lastAddedId } = useApp()
  const recent = entries.filter((e) => e.source === 'voice').slice(0, 3)

  return (
    <motion.div variants={stagger(0.06, 0.15)} initial="hidden" animate="show" className="space-y-6">
      {recent.length > 0 && (
        <Section title={t.voice.recent} id="voice-recent">
          <LedgerList
            label={t.voice.recent}
            animate={false}
            rows={recent.map((e) => ({
              id: e.id,
              margin: timeStacked(e.time),
              title: e.party ? l(e.party) : e.item ? l(e.item) : t.entryType[e.type],
              subtitle: e.party && e.item ? l(e.item) : undefined,
              amount: e.amount,
              kind: e.type,
              href: e.customerId ? `/app/baki/${e.customerId}` : undefined,
              highlight: e.id === lastAddedId,
            }))}
          />
        </Section>
      )}

      <Section title={t.voice.tipsTitle} id="voice-tips">
        <ul className="space-y-2">
          {t.voice.tips.map((tip, i) => {
            const TipIcon = TIP_ICONS[i % TIP_ICONS.length]
            return (
              <motion.li key={i} variants={rise} className="slip flex items-start gap-3 p-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lal/10 text-lal">
                  <TipIcon size={20} weight="duotone" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink">{tip.title}</span>
                  <span className="block text-sm text-ink-soft">{tip.body}</span>
                </span>
              </motion.li>
            )
          })}
        </ul>
      </Section>
    </motion.div>
  )
}
