import type { ReactNode } from 'react'
import { BatteryHigh, CellSignalFull } from '@phosphor-icons/react'
import { useT } from '../i18n/useT'

export const SCREEN_W = 390
export const SCREEN_H = 844
const BEZEL = 12

interface DeviceFrameProps {
  children: ReactNode
  /** Visual scale of the whole device. */
  scale?: number
  className?: string
  /** Hide from assistive tech when it is decorative (e.g. landing hero preview). */
  decorative?: boolean
  /** Expose the frame as a labelled region. Off on the desktop stage, where the app's own <main> must stay top-level. */
  landmark?: boolean
}

/** A phone (not any real brand) with a camera pill. The screen is 390×844 CSS px, then scaled. */
export function DeviceFrame({ children, scale = 1, className = '', decorative = false, landmark = true }: DeviceFrameProps) {
  const { t, num } = useT()
  const outerW = SCREEN_W + BEZEL * 2
  const outerH = SCREEN_H + BEZEL * 2
  return (
    <div
      className={`relative shrink-0 ${className}`}
      style={{ width: outerW * scale, height: outerH * scale }}
      aria-label={decorative || !landmark ? undefined : t.device.frameLabel}
      aria-hidden={decorative || undefined}
      role={decorative || !landmark ? undefined : 'region'}
    >
      <div
        className="absolute top-0 left-0 origin-top-left rounded-[58px] bg-ink p-3 shadow-[inset_0_0_0_2px_rgba(255,255,255,.08),inset_0_0_0_7px_rgba(0,0,0,.38),0_40px_80px_-30px_rgba(110,15,18,.55),0_18px_30px_-18px_rgba(27,34,48,.6)]"
        style={{ width: outerW, height: outerH, transform: `scale(${scale})` }}
      >
        {/* side buttons */}
        <span aria-hidden="true" className="absolute top-40 -left-[3px] h-16 w-[3px] rounded-l bg-ink" />
        <span aria-hidden="true" className="absolute top-60 -left-[3px] h-16 w-[3px] rounded-l bg-ink" />
        <span aria-hidden="true" className="absolute top-48 -right-[3px] h-24 w-[3px] rounded-r bg-ink" />

        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[46px] bg-paper">
          {/* status bar */}
          {/* status bar: decorative (the clock is fake), hidden from assistive tech */}
          <div aria-hidden="true" className="relative z-40 flex h-11 shrink-0 items-center justify-between px-8 text-[13px] font-semibold text-ink">
            <span className="figures">{`${num(6)}:${num(40).padStart(2, '0')}`}</span>
            <span aria-hidden="true" className="absolute top-2.5 left-1/2 h-[30px] w-[112px] -translate-x-1/2 rounded-full bg-[color-mix(in_srgb,var(--ink)_45%,black)]" />
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <CellSignalFull size={16} weight="fill" />
              <BatteryHigh size={20} weight="fill" />
            </span>
          </div>
          <div className="relative min-h-0 flex-1">{children}</div>
        </div>
      </div>
    </div>
  )
}
