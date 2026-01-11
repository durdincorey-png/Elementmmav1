import { Metadata } from 'next'
import PricingPageLayout from '@/components/pricing/PricingPageLayout'
import { juniorsPricing } from '@/content/pricing/juniors'

export const metadata: Metadata = {
  title: 'Juniors Pricing',
  description: 'Flexible membership options for young martial artists at Element Martial Arts. Classes for all age groups from 3 years and up.',
}

export default function JuniorsPricingPage() {
  return (
    <PricingPageLayout
      title={juniorsPricing.title}
      description={juniorsPricing.description}
      tiers={juniorsPricing.tiers}
      additionalInfo={juniorsPricing.additionalInfo}
    />
  )
}
