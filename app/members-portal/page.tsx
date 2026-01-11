import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Members Portal',
  description: 'Access your Element Martial Arts membership account and manage your classes.',
}

const features = [
  {
    title: 'View Timetable',
    description: 'Check class schedules and plan your training week',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Book Classes',
    description: 'Reserve your spot in upcoming classes',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
    ),
  },
  {
    title: 'Manage Account',
    description: 'Update your details and payment information',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    title: 'View History',
    description: 'Track your attendance and training progress',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
]

export default function MembersPortalPage() {
  return (
    <>
      <Hero
        title="Members Portal"
        description="Access your account and manage your membership"
        size="sm"
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          {/* Info Card */}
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
                d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>

            <h2 className="text-3xl font-bold text-white mb-6">Member Access</h2>

            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Our members portal allows you to manage your membership, book classes, and track your training progress.
              Access is provided to all active members.
            </p>

            <div className="bg-primary/10 rounded-xl border border-primary/20 p-6 mb-8">
              <h3 className="text-white font-semibold mb-2">Need Help Accessing Your Account?</h3>
              <p className="text-gray-400 text-sm mb-4">
                If you&apos;re having trouble accessing your member account, please contact us and we&apos;ll help you get set up.
              </p>
              <Button href="/contact-us">Contact Support</Button>
            </div>
          </div>

          {/* Features Grid */}
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Portal Features</h3>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 bg-dark-50 rounded-2xl border border-gray-800"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary mb-4">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{feature.title}</h4>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Not a member */}
          <div className="text-center p-8 bg-dark-50 rounded-2xl border border-gray-800">
            <h3 className="text-xl font-bold text-white mb-4">Not a Member Yet?</h3>
            <p className="text-gray-400 mb-6">
              Start your martial arts journey with a free trial.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="/book-your-free-trial">Book Your Free Trial</Button>
              <Button href="/adults-pricing" variant="secondary">View Pricing</Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
