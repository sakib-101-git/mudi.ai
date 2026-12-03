import {
  CalendarStar,
  ChartBar,
  DotsNine,
  Gauge,
  HandWaving,
  House,
  Microphone,
  Notebook,
  Package,
  Receipt,
  UserCircle,
  type Icon,
} from '@phosphor-icons/react'
import type { StageDict } from '../../i18n/stage'

export type ScreenKey = keyof StageDict['screens']
export type SdgTarget = keyof StageDict['sdgNames']

export interface StageScreen {
  key: ScreenKey
  path: string
  Icon: Icon
  sdg: SdgTarget[]
}

/** Every shopkeeper screen, in tour order, with the SDG targets it serves. */
export const STAGE_SCREENS: StageScreen[] = [
  { key: 'onboarding', path: '/app/onboarding', Icon: HandWaving, sdg: ['1.4'] },
  { key: 'home', path: '/app/home', Icon: House, sdg: ['8.3'] },
  { key: 'voice', path: '/app/voice', Icon: Microphone, sdg: ['8.10', '1.4'] },
  { key: 'baki', path: '/app/baki', Icon: Notebook, sdg: ['8.10', '8.3'] },
  { key: 'customer', path: '/app/baki/jasim', Icon: UserCircle, sdg: ['8.10'] },
  { key: 'hisab', path: '/app/hisab', Icon: ChartBar, sdg: ['8.3'] },
  { key: 'scan', path: '/app/scan', Icon: Receipt, sdg: ['8.3', '12.3'] },
  { key: 'stock', path: '/app/stock', Icon: Package, sdg: ['12.3', '8.3'] },
  { key: 'forecast', path: '/app/forecast', Icon: CalendarStar, sdg: ['8.3', '12.3'] },
  { key: 'score', path: '/app/score', Icon: Gauge, sdg: ['8.10', '1.4', '8.3'] },
  { key: 'more', path: '/app/more', Icon: DotsNine, sdg: ['1.4'] },
]

/** Which stage screen a pathname belongs to (`/app/baki/:id` is the customer screen). */
export function screenKeyFor(pathname: string): ScreenKey {
  if (/^\/app\/baki\/[^/]+/.test(pathname)) return 'customer'
  const seg = pathname.split('/')[2] ?? ''
  return STAGE_SCREENS.find((s) => s.key === seg)?.key ?? 'home'
}
