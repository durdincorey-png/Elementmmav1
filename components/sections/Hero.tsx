import Image from 'next/image'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'

interface HeroProps {
  title: string
  subtitle?: string
  description?: string
  ctaPrimary?: {
    text: string
    href: string
  }
  ctaSecondary?: {
    text: string
    href: string
  }
  backgroundImage?: string
  className?: string
  centered?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export default function Hero({
  title,
  subtitle,
  description,
  ctaPrimary,
  ctaSecondary,
  backgroundImage,
  className,
  centered = true,
  size = 'lg',
}: HeroProps) {
  const heights = {
    sm: 'min-h-[50vh]',
    md: 'min-h-[70vh]',
    lg: 'min-h-[90vh]',
  }

  return (
    <section
      className={cn(
        'relative flex items-center overflow-hidden',
        heights[size],
        className
      )}
    >
      {/* Background */}
      {backgroundImage ? (
        <div className="absolute inset-0">
          <Image
            src={backgroundImage}
            alt=""
            fill
            className="object-cover"
            quality={90}
            priority
          />
          <div className="absolute inset-0 bg-dark/70" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark to-dark-900" />
      )}

      {/* Content */}
      <div className={cn(
        'relative z-10 container-custom py-20',
        centered && 'text-center'
      )}>
        <div className={cn('max-w-4xl', centered && 'mx-auto')}>
          {subtitle && (
            <p className="text-primary font-semibold text-lg mb-4 uppercase tracking-wider">
              {subtitle}
            </p>
          )}

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            {title}
          </h1>

          {description && (
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              {description}
            </p>
          )}

          {(ctaPrimary || ctaSecondary) && (
            <div className={cn(
              'flex flex-wrap gap-4',
              centered && 'justify-center'
            )}>
              {ctaPrimary && (
                <Button href={ctaPrimary.href} size="lg">
                  {ctaPrimary.text}
                </Button>
              )}
              {ctaSecondary && (
                <Button href={ctaSecondary.href} variant="secondary" size="lg">
                  {ctaSecondary.text}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
