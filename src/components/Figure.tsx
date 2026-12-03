import { useT } from '../i18n/useT'

interface FigureProps {
  /** Already-formatted text, e.g. from money() or num(). */
  children: string
  /** Fixed-width digit slots so Bangla numbers line up in columns. */
  tabular?: boolean
  className?: string
}

const BN_DIGIT = /[০-৯]/

/**
 * Renders a formatted number. In Bangla mode with `tabular`, each Bangla digit sits in a fixed
 * 0.68em slot (Anek/Tiro Bangla have no tabular-figure feature). Screen readers get the plain string.
 */
export function Figure({ children, tabular = false, className = '' }: FigureProps) {
  const { lang } = useT()
  if (!tabular || lang !== 'bn') return <span className={`figures ${className}`}>{children}</span>
  return (
    <span className={`figures whitespace-nowrap ${className}`}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {Array.from(children).map((ch, i) =>
          BN_DIGIT.test(ch) ? (
            <span key={i} className="tdigit">
              {ch}
            </span>
          ) : (
            ch
          ),
        )}
      </span>
    </span>
  )
}
