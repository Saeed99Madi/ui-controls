import { cn } from '../../lib/utils'

export function Badge({ children, variant = 'default', className }) {
  const variants = {
    default: 'bg-muted text-foreground',
    primary: 'bg-primary text-primary-foreground',
    success: 'bg-success text-white',
    error: 'bg-error text-white',
    warning: 'bg-warning text-white',
  }

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-1 rounded text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
