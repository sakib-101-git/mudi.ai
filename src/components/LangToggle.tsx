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
          lang={code}
          type="button"
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          // Both labels use Anek Bangla (it has Latin glyphs): on the Bangla page "EN" alone would
          // otherwise download a second font before first paint.
          className={`min-h-10 min-w-12 rounded-full px-3 font-bn text-sm font-semibold transition-colors ${
            lang === code ? active : 'hover:text-ink'
          }`}
        >
          {code === 'bn' ? 'বাংলা' : 'EN'}
        </button>
      ))}
    </div>
  )
}
