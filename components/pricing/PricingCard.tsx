import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'

interface PricingTier {
  name: string
  price: number
  period: string
  description: string
  features: string[]
  recommended?: boolean
  ctaText?: string
  ctaHref?: string
}

interface PricingCardProps {
  tier: PricingTier
  className?: string
}

export default function PricingCard({ tier, className }: PricingCardProps) {
  return (
    <div
      className={cn(
        'relative bg-dark-50 rounded-2xl border overflow-hidden transition-all duration-300',
        tier.recommended
          ? 'border-primary shadow-lg shadow-primary/20 scale-105'
          : 'border-gray-800 hover:border-primary/50',
        className
      )}
    >
      {tier.recommended && (
        <div className="absolute top-0 left-0 right-0 bg-primary text-white text-center py-2 text-sm font-semibold">
          Recommended
        </div>
      )}

      <div className={cn('p-8', tier.recommended && 'pt-14')}>
        {/* Header */}
        <div className="text-center mb-8">
          <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
          <p className="text-gray-400 text-sm mb-4">{tier.description}</p>
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-4xl font-bold text-white">${tier.price}</span>
            <span className="text-gray-400">/{tier.period}</span>
          </div>
        </div>

        {/* Features */}
        <ul className="space-y-4 mb-8">
          {tier.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <svg
                className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className="text-gray-300 text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Button
          href={tier.ctaHref || '/book-your-free-trial'}
          variant={tier.recommended ? 'primary' : 'secondary'}
          className="w-full"
        >
          {tier.ctaText || 'Get Started'}
        </Button>
      </div>
    </div>
  )
}

interface PricingGridProps {
  tiers: PricingTier[]
  className?: string
}

export function PricingGrid({ tiers, className }: PricingGridProps) {
  return (
    <div className={cn('grid gap-8', {
      'md:grid-cols-2 lg:grid-cols-3': tiers.length === 3,
      'md:grid-cols-2': tiers.length === 2,
      'md:grid-cols-2 lg:grid-cols-4': tiers.length === 4,
    }, className)}>
      {tiers.map((tier) => (
        <PricingCard key={tier.name} tier={tier} />
      ))}
    </div>
  )
}
