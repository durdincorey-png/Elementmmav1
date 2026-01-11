import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import TrialForm from '@/components/forms/TrialForm'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Book Your Free Trial',
  description: 'Book your obligation-free trial at Element Martial Arts + Fitness. Experience our world-class training.',
}

const benefits = [
  'No commitment required',
  'Experience our training firsthand',
  'Meet our coaches and community',
  'See our facilities',
  'All equipment provided',
  'Suitable for all fitness levels',
]

export default function BookTrialPage() {
  return (
    <>
      <Hero
        title="Book Your Free Trial"
        description="Experience Element Martial Arts with an obligation-free trial"
        size="sm"
      />

      <Section background="darker" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Info Section */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Start Your Journey</h2>
                <p className="text-gray-400">
                  Not sure which class to attend? Fill out the form and we&apos;ll help you find the perfect
                  class for your skill level and goals.
                </p>
              </div>

              {/* Benefits */}
              <div className="bg-dark-50 rounded-2xl border border-gray-800 p-6">
                <h3 className="text-lg font-bold text-white mb-4">What&apos;s Included</h3>
                <ul className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-300">
                      <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Location */}
              <div className="bg-dark-50 rounded-2xl border border-gray-800 p-6">
                <h3 className="text-lg font-bold text-white mb-4">Our Location</h3>
                <p className="text-gray-300 mb-4">{SITE_CONFIG.address}</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(SITE_CONFIG.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary-light transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Get Directions
                </a>
              </div>

              {/* Prefer to call */}
              <div className="p-6 bg-primary/10 rounded-xl border border-primary/20">
                <h3 className="text-white font-semibold mb-2">Prefer to Call?</h3>
                <p className="text-gray-400 text-sm mb-4">
                  Give us a call and we&apos;ll help you book your trial over the phone.
                </p>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="inline-flex items-center gap-2 text-primary hover:text-primary-light transition-colors font-semibold"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </div>

            {/* Trial Form */}
            <div className="lg:col-span-3">
              <div className="bg-dark-50 rounded-2xl border border-gray-800 p-8">
                <h2 className="text-2xl font-bold text-white mb-2">Book Your Trial</h2>
                <p className="text-gray-400 mb-6">Fill out the form below and we&apos;ll be in touch to confirm your session.</p>
                <TrialForm />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
