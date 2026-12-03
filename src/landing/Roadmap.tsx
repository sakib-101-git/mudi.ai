import { motion } from 'motion/react'
import { UserCircleDashed } from '@phosphor-icons/react'
import { team } from '../data/team'
import { useT } from '../i18n/useT'
import { rise } from '../lib/motion'
import { LandingSection } from './Section'

/** Roadmap as ledger entries down a red margin, then the team (placeholders until names are confirmed). */
export function Roadmap() {
  const { t, l } = useT()
  const r = t.landing.roadmap
  const tm = t.landing.team
  return (
    <LandingSection id="roadmap" kicker={r.kicker} title={r.title}>
      <motion.ol variants={rise} className="relative mt-10 space-y-0 border-l-2 border-lal/50 pl-6 md:ml-4 md:pl-10">
        {r.steps.map((s, i) => {
          const now = i === 0
          return (
            <li key={s.title} className="relative pb-8 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute top-1.5 -left-[33px] size-4 rounded-full md:-left-[49px] ${now ? 'bg-sindoor shadow-[0_0_0_5px_color-mix(in_srgb,var(--sindoor)_20%,transparent)]' : 'bg-paper shadow-[inset_0_0_0_2px_var(--lal)]'}`}
              />
              <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-lal">
                {s.when}
                {now && <span className="rounded-full bg-sindoor px-2 py-0.5 text-xs text-white">{r.now}</span>}
              </p>
              <h3 className="mt-1 font-head text-2xl text-ink">{s.title}</h3>
              <p className="mt-1 max-w-2xl text-ink-soft">{s.body}</p>
            </li>
          )
        })}
      </motion.ol>

      <motion.div variants={rise} className="mt-16">
        <p className="caps text-sm font-semibold text-lal">{tm.kicker}</p>
        <h3 className="mt-2 font-head text-3xl text-ink">{tm.title}</h3>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <li key={i} className="flex items-center gap-3 rounded-card border-2 border-dashed border-paper-line bg-paper-2/50 p-4">
              <UserCircleDashed size={40} weight="duotone" className="shrink-0 text-ink-soft" aria-hidden="true" />
              <span>
                <span className="block font-semibold text-ink">{l(m.name)}</span>
                <span className="block text-sm text-ink-soft">{l(m.role)}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-ink-soft">{tm.pending}</p>
      </motion.div>
    </LandingSection>
  )
}
