import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'quiet'
type Size = 'md' | 'lg'

const VARIANTS: Record<ButtonVariant, string> = {
  // sindoor: the single most important action on a screen
  primary:
    'bg-sindoor text-white shadow-[inset_0_-3px_0_rgba(110,15,18,.45),0_10px_20px_-12px_rgba(217,56,30,.9)] hover:bg-[color-mix(in_srgb,var(--sindoor)_88%,var(--lal-deep))] active:translate-y-px active:shadow-[inset_0_-1px_0_rgba(110,15,18,.45)]',
  secondary:
    'bg-paper-2 text-lal-deep shadow-[inset_0_0_0_1.5px_color-mix(in_srgb,var(--lal)_45%,transparent),inset_0_-2px_0_var(--paper-line)] hover:bg-[color-mix(in_srgb,var(--paper-2)_80%,var(--lal)_8%)] active:translate-y-px',
  ghost: 'text-lal-deep hover:bg-lal/8 active:bg-lal/12',
  quiet: 'bg-ink/5 text-ink hover:bg-ink/10',
}

const SIZES: Record<Size, string> = {
  md: 'min-h-12 px-4 text-base gap-2',
  lg: 'min-h-14 px-6 text-lg gap-2.5',
}

function classes(variant: ButtonVariant, size: Size, block: boolean, extra = '') {
  return `inline-flex items-center justify-center rounded-full font-semibold transition-[background-color,transform,box-shadow] duration-150 disabled:pointer-events-none disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${block ? 'w-full' : ''} ${extra}`
}

interface CommonProps {
  variant?: ButtonVariant
  size?: Size
  icon?: ReactNode
  iconEnd?: ReactNode
  block?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  iconEnd,
  block = false,
  className,
  children,
  type = 'button',
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={classes(variant, size, block, className)} {...rest}>
      {icon}
      <span>{children}</span>
      {iconEnd}
    </button>
  )
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  icon,
  iconEnd,
  block = false,
  className,
  children,
  ...rest
}: CommonProps & LinkProps) {
  return (
    <Link className={classes(variant, size, block, className)} {...rest}>
      {icon}
      <span>{children}</span>
      {iconEnd}
    </Link>
  )
}
