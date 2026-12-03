import { motion } from 'motion/react'
import { ArrowRight, Bank, Flask } from '@phosphor-icons/react'
import { ButtonLink } from '../components/Button'
import { FloralCorner } from '../components/FloralCorner'
import { bn } from '../i18n/bn'
import { en } from '../i18n/en'
import { useT } from '../i18n/useT'
import { rise, stagger } from '../lib/motion'
import { useReveal } from '../lib/useReveal'
import { HeroCollage } from './HeroCollage'

/** The tagline leads in the reader's language; the other language sits beneath it, so both are always present. */
export function Hero() {
  const { t, lang } = useT()
  const h = t.landing.hero
  // "Your khata, in your voice." → the second clause is set in italic red.
  const [lead, ...rest] = en.brand.tagline.split(', ')
  const emphasis = rest.join(', ')
  const collage = useReveal('0px')
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <FloralCorner corner="tl" className="pointer-events-none absolute -top-4 -left-4 hidden w-52 opacity-80 xl:block" />
      {/* initial={false}: the headline and CTAs are in the prerendered HTML and paint immediately
          (they are the largest contentful paint). The collage animates in only on a client render;
          in the prerendered HTML it is visible from the first paint (useReveal). */}
      <motion.div
        variants={stagger(0.07, 0.05)}
        initial={false}
        animate="show"
        className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-6 pb-16 sm:pt-14 md:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-20 lg:pb-24"
      >
        <div>
          <motion.p variants={rise} className="flex flex-wrap items-center gap-2 text-sm font-semibold text-lal">
            {h.kicker}
            <span className="inline-flex items-center gap-1 rounded-full bg-haldi/25 px-2.5 py-0.5 text-xs text-haldi-ink">
              <Flask size={13} weight="bold" aria-hidden="true" />
              {t.brand.prototype}
            </span>
          </motion.p>
          <motion.h1 variants={rise} id="hero-title" className="mt-3 sm:mt-4">
            {lang === 'bn' ? (
              <>
                <span className="block font-bn-display text-5xl leading-[1.15] text-lal-deep sm:text-6xl md:text-7xl">{bn.brand.tagline}</span>
                <span lang="en" className="mt-1 block font-display text-2xl text-ink italic sm:mt-2 sm:text-3xl md:text-4xl">{en.brand.tagline}</span>
              </>
            ) : (
              <>
                <span className="block font-display text-5xl leading-[1.02] text-ink sm:text-6xl md:text-7xl">
                  {lead},{' '}
                  <em className="text-lal-deep">{emphasis}</em>
                </span>
                <span lang="bn" className="mt-2 block font-bn-display text-2xl text-lal sm:mt-3 sm:text-3xl md:text-4xl">{bn.brand.tagline}</span>
              </>
            )}
          </motion.h1>
          <motion.p variants={rise} className="mt-4 max-w-xl text-ink-soft sm:mt-6 sm:text-lg">{h.body}</motion.p>
          <motion.div variants={rise} className="mt-5 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
            <ButtonLink to="/app" size="lg" className="max-sm:w-full" iconEnd={<ArrowRight size={20} weight="bold" aria-hidden="true" />}>
              {h.ctaApp}
            </ButtonLink>
            <ButtonLink to="/lender" size="lg" variant="secondary" className="max-sm:w-full" icon={<Bank size={20} weight="duotone" aria-hidden="true" />}>
              {h.ctaLender}
            </ButtonLink>
          </motion.div>
          <motion.p variants={rise} className="mt-5 text-sm text-ink-soft">{h.dialects}</motion.p>
        </div>
        <motion.div variants={stagger(0.12, 0.1)} {...collage}>
          <motion.div variants={rise}>
            <HeroCollage />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
