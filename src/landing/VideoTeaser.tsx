import { motion } from 'motion/react'
import { FilmSlate, Play } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'
import { rise } from '../lib/motion'
import { LandingSection } from './Section'

/**
 * Placeholder for the demo video.
 * TODO(video): replace the frame with the real demo. Until Dec 11 prefer a self-hosted <video> in public/
 * (no third-party embeds in the Round 1 mockup); add captions in Bangla and English.
 */
export function VideoTeaser() {
  const { t } = useT()
  const v = t.landing.video
  return (
    <LandingSection id="video" kicker={v.kicker} title={v.title}>
      <motion.div
        variants={rise}
        className="relative mt-8 grid aspect-video w-full max-w-4xl place-items-center overflow-hidden rounded-sheet bg-lal-deep text-paper shadow-lift [background-image:repeating-linear-gradient(90deg,rgba(0,0,0,.08)_0_2px,transparent_2px_6px)]"
      >
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-8 bg-black/20 sm:w-12" />
        <div className="relative flex max-w-md flex-col items-center px-6 text-center">
          <span aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-paper/15 shadow-[inset_0_0_0_2px_rgba(246,239,226,.5)] sm:size-20">
            <Play size={30} weight="fill" />
          </span>
          <p className="mt-4 flex items-center gap-2 font-semibold">
            <FilmSlate size={18} weight="duotone" aria-hidden="true" />
            {v.soon}
          </p>
          <p className="mt-1 hidden text-sm text-paper/85 sm:block">{v.body}</p>
        </div>
      </motion.div>
      <motion.p variants={rise} className="mt-3 max-w-2xl text-sm text-ink-soft sm:hidden">{v.body}</motion.p>
    </LandingSection>
  )
}
