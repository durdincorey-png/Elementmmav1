import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Functions and Birthday Parties',
  description: 'Host your next birthday party or event at Element Martial Arts. 2-hour packages available for up to 8 participants.',
}

const activities = [
  { name: 'Boxing Training', description: 'Learn the basics of boxing with fun pad work and games' },
  { name: 'Grappling Sessions', description: 'Safe and exciting grappling activities for all skill levels' },
  { name: 'Self-Defense Instruction', description: 'Age-appropriate self-defense techniques and confidence building' },
  { name: 'Fun and Games', description: 'Martial arts themed games and activities to keep everyone engaged' },
]

const features = [
  '2-hour block booking',
  'Up to 8 participants included',
  'Experienced instructors',
  'All equipment provided',
  'Customizable program',
  'Safe, supervised environment',
]

export default function FunctionsPage() {
  return (
    <>
      <Hero
        title="Functions and Birthday Parties"
        description="An unforgettable martial arts experience for your next celebration"
        size="sm"
        ctaPrimary={{ text: 'Contact Us', href: '/contact-us' }}
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          {/* Package Overview */}
          <div className="bg-dark-50 rounded-2xl border border-gray-800 overflow-hidden mb-12">
            <div className="bg-primary/10 border-b border-gray-800 px-8 py-6">
              <h2 className="text-2xl font-bold text-white text-center">Basic Package</h2>
              <p className="text-gray-400 text-center mt-2">2-hour block with up to 8 participants</p>
            </div>
            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-bold text-white mb-4">What&apos;s Included</h3>
                  <ul className="space-y-3">
                    {features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-3 text-gray-300">
                        <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-dark rounded-xl p-6 border border-gray-800">
                  <h3 className="text-lg font-bold text-white mb-4">Custom Packages</h3>
                  <p className="text-gray-400 mb-4">
                    Programs can be tailored to include different activities based on your preferences and the age group of participants.
                  </p>
                  <p className="text-gray-400">
                    Contact us for pricing and to discuss your requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Activities */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-8 text-center">Available Activities</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {activities.map((activity) => (
                <div
                  key={activity.name}
                  className="p-6 bg-dark-50 rounded-2xl border border-gray-800 hover:border-primary/50 transition-colors"
                >
                  <h3 className="text-lg font-bold text-white mb-2">{activity.name}</h3>
                  <p className="text-gray-400">{activity.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact CTA */}
          <div className="text-center p-8 bg-dark-50 rounded-2xl border border-gray-800">
            <svg
              className="w-16 h-16 text-primary mx-auto mb-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z"
              />
            </svg>
            <h3 className="text-2xl font-bold text-white mb-4">Book Your Event</h3>
            <p className="text-gray-400 mb-6 max-w-xl mx-auto">
              Contact us today to discuss your event requirements and get a customized quote.
              We&apos;ll work with you to create an unforgettable experience.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              <Button href="/contact-us">Contact Us</Button>
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-secondary px-6 py-3">
                Call {SITE_CONFIG.phone}
              </a>
            </div>
            <p className="text-gray-500 text-sm">
              Located at {SITE_CONFIG.address}
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
