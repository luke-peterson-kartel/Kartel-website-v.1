interface FeatureCardProps {
  image: string
  alt: string
  title: string
  subtitle: string
  onClick?: () => void
  className?: string
}

export function FeatureCard({ image, alt, title, subtitle, onClick, className = '' }: FeatureCardProps) {
  return (
    <button
      onClick={onClick}
      className={`flex-shrink-0 w-56 bg-white/[0.04] border border-white/[0.08] rounded-xl overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:border-white/15 text-left ${className}`}
    >
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={image}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-3.5">
        <div className="text-sm font-medium text-white mb-0.5">{title}</div>
        <div className="text-[11px] text-white/40 font-mono tracking-wide">{subtitle}</div>
      </div>
    </button>
  )
}
