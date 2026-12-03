import { motion } from 'motion/react'
import { ArrowRight, EyeSlash, ShieldCheck, Timer, type Icon } from '@phosphor-icons/react'
import { ButtonLink } from '../components/Button'
import { FloralCorner } from '../components/FloralCorner'
import { ScoreGauge } from '../components/ScoreGauge'
import { score } from '../data/score'
import { useT } from '../i18n/useT'
import { rise } from '../lib/motion'
import { LandingSection } from './Section'

const ICONS: Icon[] = [ShieldCheck, Timer, EyeSlash]

export function ScoreStory() {
  const { t, l, num, f } = useT()
  const s = t.landing.score
  return (
    <LandingSection id="score" kicker={s.kicker} title={s.title}>
      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-16">
        <motion.div variants={rise} className="slip relative overflow-hidden px-5 pt-10 pb-5">
          <FloralCorner className="absolute -top-3 -right-3 w-32" />
          <FloralCorner corner="tl" className="absolute -top-3 -left-3 w-20" />
          <ScoreGauge value={score.value} />
          <ul className="mt-5 space-y-1.5 border-t border-dashed border-paper-line pt-4 text-sm">
            {score.factors.slice(0, 3).map((fa) => (
              <li key={fa.id} className="flex justify-between gap-3">
                <span className="text-ink">{l(fa.label)}</span>
                <span className={`figures shrink-0 ${fa.points > 0 ? 'text-kochu' : 'text-lal'}`}>
                  {f(t.score.points, { n: `${fa.points > 0 ? '+' : '−'}${num(Math.abs(fa.points))}` })}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        <div>
          <motion.p variants={rise} className="max-w-xl text-lg text-ink-soft">{s.body}</motion.p>
          <ul className="mt-8 space-y-5">
            {s.points.map((p, i) => {
              const Icon = ICONS[i]
              return (
                <motion.li key={p.title} variants={rise} className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-kochu/12 text-kochu">
                    <Icon size={24} weight="duotone" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{p.title}</span>
                    <span className="block text-ink-soft">{p.body}</span>
                  </span>
                </motion.li>
              )
            })}
          </ul>
          <motion.div variants={rise} className="mt-8">
            <ButtonLink to="/app/score" variant="secondary" iconEnd={<ArrowRight size={18} weight="bold" aria-hidden="true" />}>
              {s.cta}
            </ButtonLink>
          </motion.div>
        </div>
      </div>
    </LandingSection>
  )
}
