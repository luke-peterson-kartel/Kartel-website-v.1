import type { ReactNode } from 'react'

interface FeatureStripProps {
  title?: string
  subtitle?: string
  children: ReactNode
  className?: string
}

export function FeatureStrip({ title, subtitle, children, className = '' }: FeatureStripProps) {
  return (
    <div className={`mt-16 ${className}`}>
      {(title || subtitle) && (
        <div className="mb-6 px-1">
          {title && (
            <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/30 mb-1">
              {title}
            </div>
          )}
          {subtitle && (
            <div className="text-[13px] text-white/40">
              {subtitle}
            </div>
          )}
        </div>
      )}
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {children}
      </div>
    </div>
  )
}
