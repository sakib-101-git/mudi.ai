import { useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Cpu, HandPointing, Info, Target } from '@phosphor-icons/react'
import { useT } from '../../i18n/useT'
import { rise, stagger } from '../../lib/motion'
import { STAGE_SCREENS, screenKeyFor } from './screens'

/** Right panel on the desktop stage: explains the current screen to judges. */
export function AnnotationPanel() {
  const { t } = useT()
  const { pathname } = useLocation()
  const key = screenKeyFor(pathname)
  const screen = STAGE_SCREENS.find((s) => s.key === key)!
  const copy = t.stage.screens[key]

  return (
    <aside aria-labelledby="annot-title" className="no-scrollbar h-full overflow-y-auto">
      <AnimatePresence mode="wait">
        <motion.div key={key} variants={stagger(0.06, 0)} initial="hidden" animate="show" exit={{ opacity: 0, transition: { duration: 0.12 } }} className="space-y-5 pb-6">
          <motion.div variants={rise}>
            <p className="caps text-xs font-semibold text-lal">{t.stage.kicker}</p>
            <h2 id="annot-title" className="mt-1 flex items-center gap-2.5 font-head text-4xl leading-tight text-ink">
              <screen.Icon size={30} weight="duotone" className="shrink-0 text-lal" aria-hidden="true" />
              {copy.name}
            </h2>
          </motion.div>

          <motion.section variants={rise}>
            <h3 className="font-body text-sm font-semibold text-ink-soft">{t.stage.feature}</h3>
            <p className="mt-1 text-lg leading-snug text-ink">{copy.feature}</p>
          </motion.section>

          <motion.section variants={rise} className="slip p-4">
            <h3 className="font-body flex items-center gap-2 text-sm font-semibold text-lal-deep">
              <Cpu size={18} weight="duotone" aria-hidden="true" />
              {t.stage.ai}
            </h3>
            <p className="mt-1.5 text-ink">{copy.ai}</p>
            <p className="mt-3 flex items-start gap-2 border-t border-dashed border-paper-line pt-3 text-sm text-teal-ink">
              <Info size={16} weight="bold" className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                <span className="font-semibold">{t.stage.now}: </span>
                {copy.now}
              </span>
            </p>
          </motion.section>

          <motion.section variants={rise}>
            <h3 className="font-body flex items-center gap-2 text-sm font-semibold text-ink-soft">
              <Target size={18} weight="duotone" aria-hidden="true" />
              {t.stage.sdg}
            </h3>
            <ul className="mt-2 space-y-2">
              {screen.sdg.map((s) => (
                <li key={s} className="flex items-center gap-3">
                  <span className="figures grid h-9 min-w-14 place-items-center rounded-slip bg-lal-deep px-2 text-sm font-semibold text-paper">{s}</span>
                  <span className="text-sm text-ink">{t.stage.sdgNames[s]}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          <motion.section variants={rise} className="-rotate-1 rounded-slip bg-haldi/30 p-4 shadow-slip">
            <h3 className="font-body flex items-center gap-2 text-sm font-semibold text-haldi-ink">
              <HandPointing size={18} weight="duotone" aria-hidden="true" />
              {t.stage.tryIt}
            </h3>
            <p className="mt-1 text-ink">{copy.tryIt}</p>
          </motion.section>
        </motion.div>
      </AnimatePresence>
    </aside>
  )
}
