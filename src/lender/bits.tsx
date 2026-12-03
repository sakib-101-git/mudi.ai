import { ChatCircleText, Eye, Lock, SealCheck, Sparkle, type Icon } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'
import type { Applicant, ApplicantStatus, ConsentField, ScoreBand } from '../types'

/** Band colours on the night ledger (always paired with the band's name). */
export const BAND_BG: Record<ScoreBand, string> = {
  building: 'bg-lal-night',
  fair: 'bg-haldi',
  good: 'bg-kochu-night/60',
  strong: 'bg-kochu-night',
}
export const BAND_TEXT: Record<ScoreBand, string> = {
  building: 'text-lal-night',
  fair: 'text-haldi',
  good: 'text-kochu-night',
  strong: 'text-kochu-night',
}

const STATUS: Record<ApplicantStatus, { cls: string; Icon: Icon }> = {
  new: { cls: 'bg-teal-night/15 text-teal-night', Icon: Sparkle },
  reviewing: { cls: 'bg-haldi/15 text-haldi', Icon: Eye },
  approved: { cls: 'bg-kochu-night/15 text-kochu-night', Icon: SealCheck },
  'more-info': { cls: 'bg-lal-night/15 text-lal-night', Icon: ChatCircleText },
}

export function StatusPill({ status }: { status: ApplicantStatus }) {
  const { t } = useT()
  const { cls, Icon } = STATUS[status]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${cls}`}>
      <Icon size={13} weight="bold" aria-hidden="true" />
      {t.lender.status[status]}
    </span>
  )
}

/** A 0–900 rule with the score's position marked; the band name sits beside it in text. */
export function ScoreRule({ score, band }: { score: number; band: ScoreBand }) {
  return (
    <span aria-hidden="true" className="relative block h-1.5 w-20 rounded-full bg-night-line">
      <span className={`absolute inset-y-0 left-0 rounded-full ${BAND_BG[band]}`} style={{ width: `${(score / 900) * 100}%` }} />
    </span>
  )
}

/** Shown in place of a value the shopkeeper did not consent to share. */
export function NotShared() {
  const { t } = useT()
  return (
    <span className="inline-flex items-center gap-1 text-sm whitespace-nowrap text-night-soft">
      <Lock size={14} weight="bold" aria-hidden="true" />
      {t.lender.detail.notShared}
    </span>
  )
}

export const has = (a: Applicant, f: ConsentField) => a.consented.includes(f)
