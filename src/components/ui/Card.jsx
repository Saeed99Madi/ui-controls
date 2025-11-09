import { cn } from '../../lib/utils'

export function Card({ children, className, ...props }) {
  return (
    <div
      className={cn("glass-surface rounded-lg border border-border p-4", className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className }) {
  return <div className={cn("space-y-1 mb-4", className)}>{children}</div>
}

export function CardTitle({ children, className }) {
  return <h3 className={cn("text-sm font-semibold text-foreground", className)}>{children}</h3>
}

export function CardDescription({ children, className }) {
  return <p className={cn("text-xs text-muted-foreground", className)}>{children}</p>
}

export function CardContent({ children, className }) {
  return <div className={cn("space-y-3", className)}>{children}</div>
}

export function CardFooter({ children, className }) {
  return <div className={cn("mt-4 flex items-center gap-2", className)}>{children}</div>
}
