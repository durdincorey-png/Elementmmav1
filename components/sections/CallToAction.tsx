import Image from 'next/image'
import Button from '@/components/ui/Button'
import Section from '@/components/ui/Section'
import { cn } from '@/lib/utils'

interface CallToActionProps {
  title: string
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
}

export default function CallToAction({
  title,
  description,
  ctaPrimary,
  ctaSecondary,
  backgroundImage,
  className,
}: CallToActionProps) {
  return (
    <Section background="none" padding="lg" className={cn('relative overflow-hidden', className)}>
      {/* Background */}
      {backgroundImage ? (
        <>
          <Image
            src={backgroundImage}
            alt=""
            fill
            className="object-cover"
            quality={90}
            priority
          />
          <div className="absolute inset-0 bg-dark/60" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary-light/20" />
          <div className="absolute inset-0 bg-dark/80" />
        </>
      )}

      <div className="relative text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
          {title}
        </h2>

        {description && (
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            {description}
          </p>
        )}

        <div className="flex flex-wrap gap-4 justify-center">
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
      </div>
    </Section>
  )
}
