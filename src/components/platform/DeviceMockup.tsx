interface DeviceMockupProps {
  image: string
  alt: string
  variant?: 'single' | 'dual'
  secondaryImage?: string
  secondaryAlt?: string
  glowColor?: string
  className?: string
}

export function DeviceMockup({
  image,
  alt,
  variant = 'single',
  secondaryImage,
  secondaryAlt,
  glowColor = 'rgba(30,77,183,0.15)',
  className = '',
}: DeviceMockupProps) {
  return (
    <div className={`relative flex items-end justify-center ${className}`}>
      {/* Glow effect */}
      <div
        className="absolute inset-0 rounded-[40px] blur-[80px] opacity-60 pointer-events-none"
        style={{ background: glowColor }}
      />

      {/* iMac frame */}
      <div className="relative bg-[#1a1a2e] rounded-xl border border-white/10 overflow-hidden shadow-2xl">
        {/* Screen bezel */}
        <div className="p-1">
          <img
            src={image}
            alt={alt}
            className="w-full block rounded-lg"
            loading="lazy"
          />
        </div>
        {/* Stand */}
        <div className="h-4 bg-gradient-to-b from-[#2a2a3e] to-[#1a1a2e] flex items-center justify-center">
          <div className="w-12 h-1 bg-white/10 rounded-full" />
        </div>
      </div>

      {/* Secondary device (iPhone) for dual variant */}
      {variant === 'dual' && secondaryImage && (
        <div className="absolute -right-8 -bottom-4 w-[28%] bg-[#1a1a2e] rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
          <div className="p-0.5">
            <img
              src={secondaryImage}
              alt={secondaryAlt ?? alt}
              className="w-full block rounded-xl"
              loading="lazy"
            />
          </div>
        </div>
      )}
    </div>
  )
}
