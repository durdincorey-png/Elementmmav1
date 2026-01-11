import { Metadata } from 'next'
import PricingPageLayout from '@/components/pricing/PricingPageLayout'
import { recoveryPricing } from '@/content/pricing/recovery'

export const metadata: Metadata = {
  title: 'Recovery Pricing',
  description: 'Premium recovery facilities including sauna, ice bath, and Normatec compression therapy at Element Martial Arts.',
}

export default function RecoveryPricingPage() {
  return (
    <PricingPageLayout
      title={recoveryPricing.title}
      description={recoveryPricing.description}
      tiers={recoveryPricing.tiers}
      additionalInfo={recoveryPricing.additionalInfo}
    />
  )
}
