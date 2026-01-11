import { Metadata } from 'next'
import PricingPageLayout from '@/components/pricing/PricingPageLayout'
import { adultsPricing } from '@/content/pricing/adults'

export const metadata: Metadata = {
  title: 'Adults Pricing',
  description: 'Flexible membership options for adult martial artists at Element Martial Arts. Full access to MMA, Jiu Jitsu, Boxing, Kickboxing, and Wrestling.',
}

export default function AdultsPricingPage() {
  return (
    <PricingPageLayout
      title={adultsPricing.title}
      description={adultsPricing.description}
      tiers={adultsPricing.tiers}
      additionalInfo={adultsPricing.additionalInfo}
    />
  )
}
