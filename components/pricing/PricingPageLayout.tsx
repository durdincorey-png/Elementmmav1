import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import CallToAction from '@/components/sections/CallToAction'
import PricingCard, { PricingGrid } from './PricingCard'

interface PricingTier {
  name: string
  price: number
  period: string
  description: string
  features: string[]
  recommended?: boolean
}

interface PricingPageLayoutProps {
  title: string
  description: string
  tiers: PricingTier[]
  additionalInfo?: string[]
}

export default function PricingPageLayout({
  title,
  description,
  tiers,
  additionalInfo,
}: PricingPageLayoutProps) {
  return (
    <>
      <Hero
        title={title}
        description={description}
        size="sm"
        ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
      />

      <Section background="darker" padding="lg">
        <PricingGrid tiers={tiers} />

        {additionalInfo && additionalInfo.length > 0 && (
          <div className="mt-16 text-center">
            <h3 className="text-xl font-bold text-white mb-6">Additional Benefits</h3>
            <ul className="space-y-3 max-w-2xl mx-auto">
              {additionalInfo.map((info, index) => (
                <li key={index} className="flex items-center justify-center gap-3 text-gray-300">
                  <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {info}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Section>

      <CallToAction
        title="Ready to Get Started?"
        description="Book your obligation-free trial today and experience what Element has to offer."
        ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
        ctaSecondary={{ text: 'Contact Us', href: '/contact-us' }}
      />
    </>
  )
}
