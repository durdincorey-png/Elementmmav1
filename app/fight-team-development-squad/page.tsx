import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import CallToAction from '@/components/sections/CallToAction'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Fight Team + Development Squad',
  description: 'Join the Element Martial Arts fight team and development squad. Tryouts held twice annually.',
}

const programDetails = [
  {
    title: 'Recruitment Philosophy',
    content: 'We recruit for heart and attitude, everything else can be taught. We look for dedicated individuals who are willing to put in the work and represent our academy with integrity.',
  },
  {
    title: 'Selection Process',
    content: 'Tryouts are held twice annually. This structured entry point ensures we find the right fit for our team culture and competitive program.',
  },
  {
    title: 'Commitment Level',
    content: 'Participation involves serious expectations regarding both behavior and training attendance. The program is a gradual process rather than a quick path to competition.',
  },
  {
    title: 'Support Structure',
    content: 'Our coaching team commits to comprehensive support for those who meet the selection criteria. This includes dedicated mentorship, training plans, and competition preparation.',
  },
]

const expectations = [
  'Regular attendance at designated training sessions',
  'Professional conduct and positive attitude',
  'Commitment to personal development',
  'Team-first mentality',
  'Adherence to our code of conduct',
  'Willingness to represent Element at competitions',
]

export default function FightTeamPage() {
  return (
    <>
      <Hero
        title="Fight Team + Development Squad"
        description="For athletes who want to compete at the highest level"
        size="sm"
        ctaPrimary={{ text: 'Contact Us', href: '/contact-us' }}
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          {/* Quote Section */}
          <div className="bg-primary/10 rounded-2xl border border-primary/20 p-8 md:p-12 text-center mb-12">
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
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            <blockquote className="text-2xl text-white font-bold mb-4">
              &ldquo;We recruit for heart and attitude, everything else can be taught.&rdquo;
            </blockquote>
            <p className="text-gray-400">Our Team Philosophy</p>
          </div>

          {/* Program Details */}
          <div className="space-y-6 mb-12">
            {programDetails.map((detail) => (
              <div
                key={detail.title}
                className="bg-dark-50 rounded-2xl border border-gray-800 p-8"
              >
                <h3 className="text-xl font-bold text-white mb-3">{detail.title}</h3>
                <p className="text-gray-400">{detail.content}</p>
              </div>
            ))}
          </div>

          {/* Expectations */}
          <div className="bg-dark-50 rounded-2xl border border-gray-800 overflow-hidden mb-12">
            <div className="bg-primary/10 border-b border-gray-800 px-8 py-4">
              <h3 className="text-xl font-bold text-white">Team Expectations</h3>
            </div>
            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-4">
                {expectations.map((expectation, index) => (
                  <div key={index} className="flex items-start gap-3 text-gray-300">
                    <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {expectation}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="text-center p-8 bg-dark-50 rounded-2xl border border-gray-800">
            <h3 className="text-2xl font-bold text-white mb-4">Interested in Joining?</h3>
            <p className="text-gray-400 mb-6 max-w-xl mx-auto">
              Contact us to learn more about upcoming tryouts and what it takes to join the Element fight team.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              <Button href="/contact-us">Contact Us</Button>
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="btn-secondary px-6 py-3">
                Call {SITE_CONFIG.phone}
              </a>
            </div>
            <p className="text-gray-500 text-sm">
              Tryouts are held twice annually
            </p>
          </div>
        </div>
      </Section>

      <CallToAction
        title="Join Our Competition Team"
        description="Take your training to the competitive level with dedicated coaching and support."
        ctaPrimary={{ text: 'Contact Us', href: '/contact-us' }}
        ctaSecondary={{ text: 'View Timetable', href: '/element-jj-hq-timetable' }}
      />
    </>
  )
}
