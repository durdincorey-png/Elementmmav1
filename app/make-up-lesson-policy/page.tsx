import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Make Up Lesson Policy',
  description: 'Element Martial Arts make-up lesson policy. Learn about scheduling requirements, timing constraints, and frequency limits.',
}

const policyPoints = [
  {
    title: 'Scheduling Requirements',
    content: 'Contact us to arrange a make-up lesson in an age-appropriate class. Please contact us in advance to confirm availability.',
  },
  {
    title: 'Timing Constraints',
    content: 'Missed classes must be made up within 1 month of the original class date.',
  },
  {
    title: 'Frequency Limits',
    content: 'There is a maximum of 2 make-up classes per quarter per member to preserve class quality and fairness.',
  },
  {
    title: 'Notification',
    content: 'Please notify the facility before the scheduled class if you are unable to attend.',
  },
  {
    title: 'No Backdating',
    content: 'We do not backdate make-up lessons. Please do not request a month\'s worth of make-up lessons because you haven\'t attended classes for an extended period.',
  },
]

export default function MakeUpLessonPolicyPage() {
  return (
    <>
      <Hero
        title="Make Up Lesson Policy"
        description="Guidelines for rescheduling missed classes"
        size="sm"
      />

      <Section background="darker" padding="lg">
        <div className="max-w-3xl mx-auto">
          <div className="bg-dark-50 rounded-2xl border border-gray-800 overflow-hidden">
            <div className="p-8 md:p-12">
              <p className="text-gray-300 text-lg mb-8">
                Element Martial Arts offers the following guidelines for members who need to reschedule missed classes.
                This policy is designed to accommodate occasional absences rather than prolonged non-attendance.
              </p>

              <div className="space-y-8">
                {policyPoints.map((point) => (
                  <div key={point.title} className="border-b border-gray-800 pb-8 last:border-0 last:pb-0">
                    <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-3">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      {point.title}
                    </h3>
                    <p className="text-gray-400 ml-8">{point.content}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-6 bg-primary/10 rounded-xl border border-primary/20">
                <h3 className="text-lg font-bold text-white mb-2">Need to Arrange a Make-Up Lesson?</h3>
                <p className="text-gray-400 mb-4">
                  Contact us to schedule your make-up class. We recommend advance notification to help manage class capacity.
                </p>
                <Button href="/contact-us">Contact Us</Button>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
