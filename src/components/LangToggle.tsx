import { useT } from '../i18n/useT'

interface LangToggleProps {
  tone?: 'paper' | 'night'
  className?: string
}

/** বাংলা / EN switch. Each option is a real button with aria-pressed so screen readers announce state. */
export function LangToggle({ tone = 'paper', className = '' }: LangToggleProps) {
  const { lang, setLang, t } = useT()
  const base =
    tone === 'paper'
      ? 'bg-paper-2 text-ink-soft shadow-[inset_0_0_0_1px_var(--paper-line)]'
      : 'bg-night-2 text-night-soft shadow-[inset_0_0_0_1px_var(--night-line)]'
  const active = tone === 'paper' ? 'bg-lal text-paper' : 'bg-night-text text-night'
  return (
    <div role="group" aria-label={t.meta.toggleLabel} className={`inline-flex rounded-full p-1 ${base} ${className}`}>
      {(['bn', 'en'] as const).map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`min-h-10 min-w-12 rounded-full px-3 text-sm font-semibold transition-colors ${
            code === 'bn' ? 'font-bn' : 'font-ui'
          } ${lang === code ? active : 'hover:text-ink'}`}
        >
          {code === 'bn' ? 'বাংলা' : 'EN'}
        </button>
      ))}
    </div>
  )
}
