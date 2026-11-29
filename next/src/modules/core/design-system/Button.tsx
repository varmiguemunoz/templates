import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { LocalizedLink } from '@/modules/core/components/LocalizedLink'
import { Spinner } from '@/modules/core/design-system/Spinner'
import { cn } from '@/modules/core/utils/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'rail'
type ButtonSize = 'sm' | 'md'

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-ui font-medium whitespace-nowrap transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-55'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-ink hover:bg-accent-hover',
  secondary: 'border border-line-strong bg-surface text-ink hover:bg-sunken',
  ghost: 'text-ink hover:bg-sunken',
  rail: 'text-rail-ink hover:bg-rail-raised',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
}

function buttonClasses(variant: ButtonVariant, size: ButtonSize, className?: string) {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], className)
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  icon?: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  className,
  children,
  disabled,
  type = 'button',
  ...buttonProps
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      {...buttonProps}
    >
      {isLoading ? <Spinner /> : icon}
      {children}
    </button>
  )
}

interface ButtonLinkProps {
  href: string
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  className?: string
}

export function ButtonLink({ href, variant = 'primary', size = 'md', icon, className, children }: ButtonLinkProps) {
  return (
    <LocalizedLink href={href} className={buttonClasses(variant, size, className)}>
      {icon}
      {children}
    </LocalizedLink>
  )
}
