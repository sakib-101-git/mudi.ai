import { ChatCircleText } from '@phosphor-icons/react'
import { shop } from '../../../data/shop'
import type { Customer } from '../../../types'
import { useT } from '../../../i18n/useT'

/** SMS preview: a polite Bangla reminder that includes the shop's (fake) bKash number. */
export function ReminderBubble({ c, balance }: { c: Customer; balance: number }) {
  const { t, l, f, money, digits } = useT()
  const text = f(t.customer.reminderText, {
    name: l(c.name),
    shop: l(shop.name),
    amount: money(balance),
    bkash: digits(shop.bkash),
    owner: l(shop.owner),
  })
  return (
    <figure className="rounded-card bg-ink/[.035] p-3">
      <figcaption className="mb-2 flex items-center gap-2 text-xs text-ink-soft">
        <ChatCircleText size={16} weight="duotone" aria-hidden="true" />
        <span className="figures">{digits(c.phone)}</span>
        <span aria-hidden="true">·</span>
        <span>{t.customer.smsMeta}</span>
      </figcaption>
      <blockquote className="relative ml-auto max-w-[92%] rounded-2xl rounded-br-md bg-teal px-4 py-3 text-[0.95rem] leading-relaxed text-white shadow-slip">
        {text}
      </blockquote>
    </figure>
  )
}
