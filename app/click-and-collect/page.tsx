import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Click & Collect',
  description: 'Shop Element Martial Arts merchandise and equipment.',
}

const categories = [
  {
    name: 'Apparel',
    description: 'Element branded gi, rashguards, and training wear',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2l-4 6h8l-4-6zm0 0v6m-4 0l-2 10h12l-2-10m-4 0v10" />
      </svg>
    ),
  },
  {
    name: 'Equipment',
    description: 'Gloves, shin guards, and protective gear',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    name: 'Accessories',
    description: 'Bags, water bottles, and training accessories',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
  },
]

export default function ClickAndCollectPage() {
  return (
    <>
      <Hero
        title="Click & Collect"
        description="Shop Element merchandise and training equipment"
        size="sm"
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          {/* Coming Soon Notice */}
          <div className="bg-dark-50 rounded-2xl border border-gray-800 p-8 md:p-12 text-center mb-12">
            <svg
              className="w-20 h-20 text-primary mx-auto mb-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>

            <h2 className="text-3xl font-bold text-white mb-6">Shop Coming Soon</h2>

            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Our online shop is currently being updated. In the meantime, you can purchase merchandise and
              equipment directly at our facility.
            </p>

            <div className="bg-primary/10 rounded-xl border border-primary/20 p-6 mb-8">
              <h3 className="text-white font-semibold mb-2">Visit Us In Person</h3>
              <p className="text-gray-400 mb-4">{SITE_CONFIG.address}</p>
              <Button href="/contact-us">Contact Us for Availability</Button>
            </div>
          </div>

          {/* Categories Preview */}
          <h3 className="text-2xl font-bold text-white mb-8 text-center">What We Offer</h3>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {categories.map((category) => (
              <div
                key={category.name}
                className="p-8 bg-dark-50 rounded-2xl border border-gray-800 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary mx-auto mb-4">
                  {category.icon}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{category.name}</h4>
                <p className="text-gray-400 text-sm">{category.description}</p>
              </div>
            ))}
          </div>

          {/* Contact for Orders */}
          <div className="text-center p-8 bg-dark-50 rounded-2xl border border-gray-800">
            <h3 className="text-xl font-bold text-white mb-4">Need Something Specific?</h3>
            <p className="text-gray-400 mb-6">
              Contact us if you need to order specific equipment or inquire about stock availability.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="/contact-us">Contact Us</Button>
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-secondary px-6 py-3">
                Call {SITE_CONFIG.phone}
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
