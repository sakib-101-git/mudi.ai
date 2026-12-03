import { useEffect } from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ArrowRight, House } from '@phosphor-icons/react'
import { ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { LangToggle } from '../components/LangToggle'
import { Stamp } from '../components/Stamp'
import { SvgDefs } from '../components/SvgDefs'
import { useT } from '../i18n/useT'
import { rise, stagger } from '../lib/motion'

/** Any unknown top-level path: a slip torn out of the khata, with the way back to the landing page and the app. */
export default function NotFound() {
  const { t, digits } = useT()
  const n = t.landing.notFound
  useEffect(() => {
    document.title = `${n.title} · Mudi.ai`
  }, [n.title])

  return (
    <div className="paper-wash paper-grain flex min-h-dvh flex-col">
      <SvgDefs />
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link to="/" className="inline-flex min-h-11 items-center gap-2 rounded-slip">
          <span className="font-display text-2xl text-lal-deep italic">Mudi.ai</span>
          <span lang="bn" className="font-bn-display text-base text-lal">মুদি</span>
        </Link>
        <LangToggle />
      </header>
      <main id="main" className="flex flex-1 items-center px-4 pb-16 md:px-6">
        <motion.div variants={stagger(0.07)} initial="hidden" animate="show" className="mx-auto w-full max-w-xl">
          <motion.div variants={rise}>
            <Card torn className="relative px-6 pt-10 pb-7 sm:px-10">
              <p className="ledger-margin pl-10 font-head text-7xl leading-none text-ink-blue [--margin:1.5rem] sm:text-8xl" aria-hidden="true">
                {digits('404')}
              </p>
              <h1 className="mt-4 font-head text-3xl leading-tight text-lal-deep sm:text-4xl">{n.title}</h1>
              <p className="mt-3 text-ink-soft sm:text-lg">{n.body}</p>
              <Stamp variant="risk" label={n.stamp} className="absolute top-9 right-6 sm:top-11 sm:right-10" />
              <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:gap-3">
                <ButtonLink to="/app" size="lg" className="max-sm:w-full" iconEnd={<ArrowRight size={20} weight="bold" aria-hidden="true" />}>
                  {n.app}
                </ButtonLink>
                <ButtonLink to="/" size="lg" variant="secondary" className="max-sm:w-full" icon={<House size={20} weight="duotone" aria-hidden="true" />}>
                  {n.home}
                </ButtonLink>
              </div>
            </Card>
          </motion.div>
          <motion.p variants={rise} className="mt-4 text-center text-sm text-ink-soft">
            {t.brand.prototype}
          </motion.p>
        </motion.div>
      </main>
    </div>
  )
}
