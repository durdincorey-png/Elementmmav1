import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import CallToAction from '@/components/sections/CallToAction'

export const metadata: Metadata = {
  title: 'Private and Group Training',
  description: 'Personalized martial arts training with experienced instructors. Private sessions from $60 for 30 minutes.',
}

const pricingOptions = [
  { duration: '30 minutes', price: 60 },
  { duration: '45 minutes', price: 80 },
  { duration: '60 minutes', price: 100 },
]

const benefits = [
  'Personalized attention from experienced instructors',
  'Training tailored to your specific goals',
  'Flexible scheduling to fit your lifestyle',
  'Suitable for beginners and experienced martial artists',
  'Focus on self-defense, competition, or personal development',
  'Progress at your own pace',
]

export default function PrivateTrainingPage() {
  return (
    <>
      <Hero
        title="Private and Group Training"
        description="Personalized training programs led by experienced instructors"
        size="sm"
        ctaPrimary={{ text: 'Book Your Session', href: '/contact-us' }}
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Achieve Your Goals Faster</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Element offers personalized training programs led by experienced instructors.
              Whether you&apos;re a beginner or experienced martial artist, our training is tailored to
              your individual needs and goals.
            </p>
          </div>

          {/* Pricing Table */}
          <div className="bg-dark-50 rounded-2xl border border-gray-800 overflow-hidden mb-12">
            <div className="bg-primary/10 border-b border-gray-800 px-8 py-4">
              <h3 className="text-xl font-bold text-white text-center">Session Pricing</h3>
            </div>
            <div className="p-8">
              <div className="grid md:grid-cols-3 gap-6">
                {pricingOptions.map((option) => (
                  <div
                    key={option.duration}
                    className="text-center p-6 bg-dark rounded-xl border border-gray-800 hover:border-primary/50 transition-colors"
                  >
                    <p className="text-gray-400 mb-2">{option.duration}</p>
                    <p className="text-4xl font-bold text-white">${option.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="bg-dark-50 rounded-2xl border border-gray-800 p-8 mb-12">
            <h3 className="text-xl font-bold text-white mb-6">Why Choose Private Training?</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 text-gray-300">
                  <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {benefit}
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center p-8 bg-dark-50 rounded-2xl border border-gray-800">
            <h3 className="text-xl font-bold text-white mb-4">Ready to Get Started?</h3>
            <p className="text-gray-400 mb-6">
              Contact us to book your first session or ask any questions about our private training programs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="/contact-us">Book Your Session</Button>
              <Button href="/book-your-free-trial" variant="secondary">Try a Free Class First</Button>
            </div>
          </div>
        </div>
      </Section>

      <CallToAction
        title="Personalized Training Awaits"
        description="Take your training to the next level with one-on-one instruction."
        ctaPrimary={{ text: 'Contact Us', href: '/contact-us' }}
        ctaSecondary={{ text: 'View All Pricing', href: '/adults-pricing' }}
      />
    </>
  )
}
