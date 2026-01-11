import { Metadata } from 'next'
import PricingPageLayout from '@/components/pricing/PricingPageLayout'
import { premiumPricing } from '@/content/pricing/premium'

export const metadata: Metadata = {
  title: 'Premium Membership Pricing',
  description: 'The ultimate training experience with recovery facilities and personal training at Element Martial Arts.',
}

export default function PremiumPricingPage() {
  return (
    <PricingPageLayout
      title={premiumPricing.title}
      description={premiumPricing.description}
      tiers={premiumPricing.tiers}
      additionalInfo={premiumPricing.additionalInfo}
    />
  )
}
