import { useNavigate } from 'react-router'
import { motion } from 'motion/react'
import { MicButton } from '../../../components/MicButton'
import { useT } from '../../../i18n/useT'
import { rise } from '../../../lib/motion'

/** The giant mic call-to-action, on a ruled slip. */
export function MicSlip() {
  const { t } = useT()
  const navigate = useNavigate()
  return (
    <motion.section
      variants={rise}
      className="slip ledger-ruled flex items-center gap-4 p-4 [--rule:1.9rem]"
      aria-label={t.home.micCta}
    >
      <MicButton size="lg" onClick={() => navigate('/app/voice')} />
      <div className="min-w-0">
        <p className="font-head text-2xl leading-tight text-lal-deep">{t.home.micCta}</p>
        <p className="mt-1 text-sm text-ink-soft">{t.home.micHint}</p>
      </div>
    </motion.section>
  )
}
