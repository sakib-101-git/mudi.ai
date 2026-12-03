import { Microphone } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'
import { Waveform } from './Waveform'

export type MicState = 'idle' | 'listening' | 'processing'

interface MicButtonProps {
  state?: MicState
  onClick?: () => void
  size?: 'md' | 'lg' | 'xl'
  label?: string
  className?: string
}

const SIZES = { md: 'size-[72px]', lg: 'size-[84px]', xl: 'size-[112px]' }
const ICON = { md: 34, lg: 40, xl: 52 }

/**
 * The sindoor mic. Idle: a slow breathing ring. Listening: live waveform inside.
 * ≥72px at every size (CLAUDE.md §5 Layout).
 */
export function MicButton({ state = 'idle', onClick, size = 'lg', label, className = '' }: MicButtonProps) {
  const { t } = useT()
  const listening = state === 'listening'
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label ?? t.nav.micLabel}
      aria-pressed={listening}
      className={`relative grid shrink-0 place-items-center rounded-full bg-sindoor text-white shadow-[inset_0_-4px_0_rgba(110,15,18,.4),0_14px_28px_-12px_rgba(217,56,30,.85)] transition-transform active:scale-95 ${SIZES[size]} ${className}`}
    >
      {/* breathing rings */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-sindoor"
        style={{ animation: `breathe ${listening ? 1.1 : 3.2}s ease-in-out infinite` }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-full ring-1 ring-sindoor/50"
        style={{ animation: `breathe ${listening ? 1.1 : 3.2}s ease-in-out ${listening ? 0.35 : 1.1}s infinite` }}
      />
      {listening ? (
        <Waveform active bars={7} height={size === 'xl' ? 'h-10' : 'h-7'} />
      ) : (
        <Microphone size={ICON[size]} weight="fill" aria-hidden="true" className={state === 'processing' ? 'animate-pulse' : ''} />
      )}
    </button>
  )
}
