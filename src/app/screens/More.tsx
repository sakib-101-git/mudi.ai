import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { Bank, BookOpenText, CaretRight, ChartBar, CloudCheck, Flask, House, Receipt, ShieldCheck, Sparkle, type Icon } from '@phosphor-icons/react'
import { LangToggle } from '../../components/LangToggle'
import { useT } from '../../i18n/useT'
import { rise, stagger } from '../../lib/motion'
import type { Dialect } from '../../types'
import { useApp } from '../state'
import { ScreenHeader } from '../components/ScreenHeader'

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <motion.section variants={rise}>
      <h2 className="mb-2 px-1 font-body text-base font-semibold text-ink-soft">{title}</h2>
      <div className="overflow-hidden rounded-card bg-paper-2/70 shadow-[inset_0_0_0_1px_var(--paper-line)]">{children}</div>
    </motion.section>
  )
}

function Row({ to, Icon, label }: { to: string; Icon: Icon; label: string }) {
  return (
    <Link to={to} className="flex min-h-14 items-center gap-3 border-b border-paper-line px-4 last:border-b-0 hover:bg-paper/60">
      <Icon size={22} weight="duotone" className="shrink-0 text-lal-deep" aria-hidden="true" />
      <span className="flex-1 font-semibold text-ink">{label}</span>
      <CaretRight size={16} className="text-ink-soft" aria-hidden="true" />
    </Link>
  )
}

export default function More() {
  const { t } = useT()
  const { dialect, setDialect } = useApp()
  return (
    <div className="pb-8">
      <ScreenHeader title={t.more.title} />
      <motion.div variants={stagger(0.06)} initial="hidden" animate="show" className="space-y-6 px-4 pt-4">
        <Group title={t.more.language}>
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="text-ink">{t.meta.langName}</span>
            <LangToggle />
          </div>
        </Group>

        <Group title={t.more.dialect}>
          <div role="radiogroup" aria-label={t.more.dialect}>
            {(['standard', 'dhakaiya', 'chatgaiya'] as Dialect[]).map((d) => (
              <button
                key={d}
                type="button"
                role="radio"
                aria-checked={dialect === d}
                onClick={() => setDialect(d)}
                className="flex min-h-14 w-full items-center gap-3 border-b border-paper-line px-4 text-left last:border-b-0 hover:bg-paper/60"
              >
                <span aria-hidden="true" className={`grid size-5 place-items-center rounded-full border-2 ${dialect === d ? 'border-lal' : 'border-ink-soft/60'}`}>
                  {dialect === d && <span className="size-2.5 rounded-full bg-lal" />}
                </span>
                <span className="flex-1">
                  <span className="block font-semibold text-ink">{t.dialect[d]}</span>
                  <span className="block text-sm text-ink-soft">{t.onboarding.dialectHint[d]}</span>
                </span>
              </button>
            ))}
          </div>
        </Group>

        <Group title={t.more.offline}>
          <div className="flex items-center gap-3 px-4 py-3.5">
            <CloudCheck size={28} weight="duotone" className="shrink-0 text-kochu" aria-hidden="true" />
            <div>
              <p className="font-semibold text-kochu">{t.more.offlineStatus}</p>
              <p className="text-sm text-ink-soft">{t.more.lastBackup}</p>
            </div>
          </div>
        </Group>

        <Group title={t.more.privacy}>
          <p className="flex gap-3 px-4 py-3.5 text-ink">
            <ShieldCheck size={24} weight="duotone" className="shrink-0 text-teal-ink" aria-hidden="true" />
            {t.more.privacyBody}
          </p>
        </Group>

        <Group title={t.more.shortcuts}>
          <Row to="/app/scan" Icon={Receipt} label={t.shortcut.scan} />
          <Row to="/app/hisab" Icon={ChartBar} label={t.shortcut.hisab} />
          <Row to="/app/forecast" Icon={Sparkle} label={t.shortcut.forecast} />
          <Row to="/app/onboarding" Icon={BookOpenText} label={t.more.onboarding} />
          <Row to="/" Icon={House} label={t.more.landing} />
          <Row to="/lender" Icon={Bank} label={t.more.lender} />
        </Group>

        <Group title={t.more.about}>
          <div className="space-y-2 px-4 py-3.5">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-haldi/25 px-2.5 py-0.5 text-xs font-semibold text-haldi-ink">
              <Flask size={14} weight="bold" aria-hidden="true" />
              {t.brand.prototype}
            </p>
            <p className="text-sm text-ink">{t.more.aboutBody}</p>
          </div>
        </Group>
      </motion.div>
    </div>
  )
}
