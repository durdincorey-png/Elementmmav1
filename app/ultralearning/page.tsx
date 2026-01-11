import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import CallToAction from '@/components/sections/CallToAction'

export const metadata: Metadata = {
  title: 'Element Ultra Learning Program',
  description: 'Accelerate your martial arts journey with the Element Ultra Learning Program.',
}

export default function UltralearningPage() {
  return (
    <>
      <Hero
        title="Element Ultra Learning Program"
        description="Accelerate your martial arts journey with focused, intensive training"
        size="sm"
        ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="bg-dark-50 rounded-2xl border border-gray-800 p-8 md:p-12 text-center">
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
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>

            <h2 className="text-3xl font-bold text-white mb-6">Accelerated Learning</h2>

            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              The Element Ultra Learning Program is designed for dedicated students who want to accelerate their martial arts development
              through focused, intensive training and personalized instruction.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8 text-left">
              <div className="p-6 bg-dark rounded-xl border border-gray-800">
                <h3 className="text-lg font-bold text-white mb-3">Intensive Training</h3>
                <p className="text-gray-400">Focused sessions designed to rapidly develop your skills and technique.</p>
              </div>
              <div className="p-6 bg-dark rounded-xl border border-gray-800">
                <h3 className="text-lg font-bold text-white mb-3">Personal Attention</h3>
                <p className="text-gray-400">Work closely with our experienced coaches for personalized feedback.</p>
              </div>
              <div className="p-6 bg-dark rounded-xl border border-gray-800">
                <h3 className="text-lg font-bold text-white mb-3">Goal-Oriented</h3>
                <p className="text-gray-400">Structured program with clear milestones and progression tracking.</p>
              </div>
              <div className="p-6 bg-dark rounded-xl border border-gray-800">
                <h3 className="text-lg font-bold text-white mb-3">Comprehensive Development</h3>
                <p className="text-gray-400">Cover all aspects of martial arts from technique to competition preparation.</p>
              </div>
            </div>

            <p className="text-gray-400 mb-8">
              Contact us to learn more about the Ultra Learning Program and how it can benefit your training.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button href="/contact-us">Contact Us for Details</Button>
              <Button href="/book-your-free-trial" variant="secondary">Book a Free Trial</Button>
            </div>
          </div>
        </div>
      </Section>

      <CallToAction
        title="Ready to Accelerate Your Training?"
        description="Contact us to learn more about the Ultra Learning Program."
        ctaPrimary={{ text: 'Contact Us', href: '/contact-us' }}
        ctaSecondary={{ text: 'View Pricing', href: '/premium-membership-pricing' }}
      />
    </>
  )
}
