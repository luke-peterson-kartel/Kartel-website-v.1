import { useEffect, useCallback } from 'react'
import { Tag } from '@/components/ui/Tag'

interface FeatureModalProps {
  isOpen: boolean
  onClose: () => void
  image: string
  alt: string
  platform: string
  title: string
  description: string
  tags: string[]
}

export function FeatureModal({
  isOpen,
  onClose,
  image,
  alt,
  platform,
  title,
  description,
  tags,
}: FeatureModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose],
  )

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, handleKeyDown])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-navy-deep border border-white/10 rounded-2xl max-w-5xl w-[90vw] max-h-[85vh] overflow-hidden grid grid-cols-1 md:grid-cols-[1.4fr_1fr]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 text-white/50 hover:text-white transition-colors cursor-pointer border-none z-10"
        >
          ✕
        </button>

        {/* Image side */}
        <div className="bg-[#0d1520] flex items-center justify-center p-8">
          <img
            src={image}
            alt={alt}
            className="w-full rounded-lg shadow-2xl"
          />
        </div>

        {/* Content side */}
        <div className="p-10 flex flex-col justify-center">
          <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#4d8fff] mb-4">
            {platform}
          </div>
          <h3 className="text-2xl font-medium text-white mb-4">{title}</h3>
          <p className="text-sm text-white/50 leading-relaxed mb-6">{description}</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Tag key={tag} variant="modal">
                {tag}
              </Tag>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
