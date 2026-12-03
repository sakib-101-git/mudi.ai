import { ShieldCheck, Warning, WarningOctagon } from '@phosphor-icons/react'
import type { RiskLevel } from '../types'
import { useT } from '../i18n/useT'

const STYLE: Record<RiskLevel, { cls: string; Icon: typeof ShieldCheck }> = {
  low: { cls: 'bg-kochu/12 text-kochu', Icon: ShieldCheck },
  medium: { cls: 'bg-haldi/25 text-haldi-ink', Icon: Warning },
  high: { cls: 'bg-lal/12 text-lal', Icon: WarningOctagon },
}

/** Late-payment risk: icon + label + tint, never colour alone. */
export function RiskBadge({ level, className = '' }: { level: RiskLevel; className?: string }) {
  const { t } = useT()
  const s = STYLE[level]
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold whitespace-nowrap ${s.cls} ${className}`}>
      <s.Icon size={14} weight="fill" aria-hidden="true" />
      {t.risk[level]}
    </span>
  )
}
