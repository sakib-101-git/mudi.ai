import { Link } from 'react-router'
import { ChartBar, Receipt, Sparkle, type Icon } from '@phosphor-icons/react'
import { useT } from '../../../i18n/useT'
import { Section } from '../../components/Section'

/** Icon + short label links to the screens that aren't in the bottom nav. */
export function Shortcuts() {
  const { t } = useT()
  const items: { to: string; label: string; Icon: Icon }[] = [
    { to: '/app/scan', label: t.shortcut.scan, Icon: Receipt },
    { to: '/app/hisab', label: t.shortcut.hisab, Icon: ChartBar },
    { to: '/app/forecast', label: t.shortcut.forecast, Icon: Sparkle },
  ]
  return (
    <Section title={t.home.shortcuts} id="shortcuts">
      <ul className="grid grid-cols-3 gap-2">
        {items.map((i) => (
          <li key={i.to}>
            <Link
              to={i.to}
              className="flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-card px-2 py-3 text-center text-sm leading-tight font-semibold text-ink hover:bg-paper-2"
            >
              <span className="grid size-11 place-items-center rounded-full bg-lal/10 text-lal-deep">
                <i.Icon size={24} weight="duotone" aria-hidden="true" />
              </span>
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
