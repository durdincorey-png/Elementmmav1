import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import CallToAction from '@/components/sections/CallToAction'

export const metadata: Metadata = {
  title: 'Affiliations',
  description: 'Learn about Element Martial Arts affiliations with Elevate Academy and Wrestling South Australia.',
}

const affiliations = [
  {
    name: 'Elevate Academy',
    description: 'Element Jiu Jitsu maintains an affiliation with Elevate Academy, co-founded by brothers Dylan Resnekov (World Muay Thai Champion) and Liam Resnekov (Black Belt in Gracie Humaitá Jiu-Jitsu under Royler Gracie).',
    benefits: [
      'Access to world-class coaching knowledge',
      'Additional training resources and techniques',
      'Connection to international martial arts community',
      'Seminar opportunities with elite instructors',
    ],
    website: 'https://www.elevateacademies.com/',
  },
  {
    name: 'Wrestling South Australia',
    description: 'Element partners with Wrestling South Australia to promote wrestling in the region. Our wrestling instruction features Commonwealth Games medalist Tayla Ford as a regular instructor.',
    benefits: [
      'Commonwealth Games medalist instruction',
      'Official wrestling curriculum',
      'Competition pathway support',
      'State-level training opportunities',
    ],
  },
]

export default function AffiliationsPage() {
  return (
    <>
      <Hero
        title="Our Affiliations"
        description="Partnering with world-class organizations to bring you the best training"
        size="sm"
        ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto space-y-12">
          {affiliations.map((affiliation) => (
            <div
              key={affiliation.name}
              className="bg-dark-50 rounded-2xl border border-gray-800 overflow-hidden"
            >
              <div className="p-8 md:p-12">
                <h2 className="text-2xl font-bold text-white mb-4">{affiliation.name}</h2>
                <p className="text-gray-300 text-lg mb-8">{affiliation.description}</p>

                <h3 className="text-lg font-semibold text-white mb-4">What This Means for You</h3>
                <ul className="space-y-3 mb-8">
                  {affiliation.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-300">
                      <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {benefit}
                    </li>
                  ))}
                </ul>

                {affiliation.website && (
                  <p className="text-gray-400">
                    Learn more at{' '}
                    <span className="text-primary">{affiliation.website.replace('https://', '').replace('/', '')}</span>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CallToAction
        title="Train With the Best"
        description="Experience world-class instruction through our elite affiliations."
        ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
        ctaSecondary={{ text: 'View Timetable', href: '/element-jj-hq-timetable' }}
      />
    </>
  )
}
