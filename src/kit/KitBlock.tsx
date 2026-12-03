import type { ReactNode } from 'react'

/** Labelled block on the internal /kit review page. */
export function KitBlock({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`space-y-4 ${className}`}>
      <h3 className="figures border-b border-paper-line pb-2 text-sm text-lal-deep">{title}</h3>
      {children}
    </section>
  )
}
