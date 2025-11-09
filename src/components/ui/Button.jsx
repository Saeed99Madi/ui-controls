import { Loader2 } from 'lucide-react'
import { cn } from '../../lib/utils'

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'default',
  loading = false,
  disabled = false,
  className,
  ...props 
}) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 rounded font-medium transition-all duration-[250ms] disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'
  
  const variants = {
    primary: 'bg-primary text-primary-foreground hover:opacity-90',
    secondary: 'bg-muted text-foreground hover:bg-muted/80',
    outline: 'border border-border bg-background hover:bg-muted',
    ghost: 'hover:bg-muted',
    destructive: 'bg-error text-white hover:opacity-90',
  }
  
  const sizes = {
    sm: 'h-9 px-3 text-xs',
    default: 'touch-target px-4 text-sm',
    lg: 'h-12 px-6 text-base',
  }
  
  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  )
}
