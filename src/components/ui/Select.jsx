import { cn } from '../../lib/utils'

export function Select({ label, error, children, className, ...props }) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-xs font-medium text-muted-foreground">
          {label}
        </label>
      )}
      <select
        className={cn(
          "w-full touch-target px-3 py-2 text-sm rounded border bg-background transition-colors duration-[250ms]",
          "focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          error ? "border-error" : "border-border",
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs text-error">{error}</p>}
    </div>
  )
}
