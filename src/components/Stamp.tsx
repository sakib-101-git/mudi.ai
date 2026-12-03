import { motion } from 'motion/react'
import { CheckCircle, HourglassMedium, Sparkle, WarningOctagon, type Icon } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'

export type StampVariant = 'paid' | 'risk' | 'expiring' | 'new' | 'saved' | 'stock'

const STYLE: Record<StampVariant, { color: string; rotate: number; Icon: Icon }> = {
  paid: { color: 'text-kochu', rotate: -6, Icon: CheckCircle },
  saved: { color: 'text-kochu', rotate: -5, Icon: CheckCircle },
  stock: { color: 'text-kochu', rotate: 3, Icon: CheckCircle },
  risk: { color: 'text-lal', rotate: 4, Icon: WarningOctagon },
  expiring: { color: 'text-haldi-ink', rotate: -3, Icon: HourglassMedium },
  new: { color: 'text-teal-ink', rotate: 3, Icon: Sparkle },
}

interface StampProps {
  variant: StampVariant
  /** Override the label (defaults to the i18n stamp text). */
  label?: string
  size?: 'sm' | 'md' | 'lg'
  /** Play the "thump": scale 1.3 → 1 with a slight rotate, like a stamp hitting paper. */
  thump?: boolean
  className?: string
}

const SIZE = {
  sm: 'text-xs px-2 py-0.5 gap-1 border-[1.5px]',
  md: 'text-sm px-2.5 py-1 gap-1.5 border-2',
  lg: 'text-2xl px-5 py-2 gap-2 border-[3px]',
}

/** Rotated rubber stamp with rough, worn edges (SVG filter #mudi-stamp from <SvgDefs/>). */
export function Stamp({ variant, label, size = 'md', thump = false, className = '' }: StampProps) {
  const { t } = useT()
  const s = STYLE[variant]
  const text = label ?? t.stamp[variant]
  const iconSize = size === 'lg' ? 26 : size === 'md' ? 16 : 13
  return (
    <motion.span
      initial={thump ? { scale: 1.3, rotate: s.rotate - 9, opacity: 0 } : false}
      animate={{ scale: 1, rotate: s.rotate, opacity: 1 }}
      transition={thump ? { type: 'spring', stiffness: 520, damping: 18, mass: 0.9 } : { duration: 0 }}
      style={{ rotate: s.rotate }}
      className={`inline-flex shrink-0 select-none items-center rounded-[6px] border-current font-bold leading-none whitespace-nowrap [filter:url(#mudi-stamp)] ${s.color} ${SIZE[size]} ${className}`}
    >
      <s.Icon size={iconSize} weight="bold" aria-hidden="true" />
      <span className="font-body py-[.1em]">{text}</span>
    </motion.span>
  )
}
