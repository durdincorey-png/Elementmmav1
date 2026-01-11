import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Pause/Cancellation Policy',
  description: 'Element Martial Arts pause and cancellation policy. Learn about pausing or cancelling your membership.',
}

export default function PauseCancellationPolicyPage() {
  return (
    <>
      <Hero
        title="Pause/Cancellation Policy"
        description="Flexible options for managing your membership"
        size="sm"
      />

      <Section background="darker" padding="lg">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Paused Memberships */}
          <div className="bg-dark-50 rounded-2xl border border-gray-800 overflow-hidden">
            <div className="bg-primary/10 border-b border-gray-800 px-8 py-4">
              <h2 className="text-xl font-bold text-white">Paused Memberships</h2>
            </div>
            <div className="p-8">
              <div className="space-y-4 text-gray-300">
                <p>
                  Members can pause their accounts <strong className="text-white">twice annually at no cost</strong> by emailing{' '}
                  <span className="text-primary">{SITE_CONFIG.email}</span> with desired dates.
                </p>
                <ul className="space-y-3 mt-4">
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span><strong className="text-white">Minimum pause duration:</strong> 2 weeks</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span><strong className="text-white">Maximum pause period:</strong> 1 month</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span><strong className="text-white">Additional pauses:</strong> $50 fee per pause beyond the two complimentary ones</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Cancelling Memberships */}
          <div className="bg-dark-50 rounded-2xl border border-gray-800 overflow-hidden">
            <div className="bg-primary/10 border-b border-gray-800 px-8 py-4">
              <h2 className="text-xl font-bold text-white">Cancelling Memberships</h2>
            </div>
            <div className="p-8">
              <div className="space-y-4 text-gray-300">
                <p>
                  The gym operates <strong className="text-white">without long-term contracts</strong>. To terminate membership:
                </p>
                <ul className="space-y-3 mt-4">
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Send a <strong className="text-white">written 14-day cancellation notice</strong> to {SITE_CONFIG.email}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Continue attending classes through the cancellation effective date (14 days from notice received)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Remain obligated to pay any accumulated fees</span>
                  </li>
                </ul>
                <p className="mt-4">
                  If a membership is paused when cancellation is requested, the pause automatically ends during the notice period.
                  Members cannot maintain an active pause while a cancellation is pending.
                </p>
              </div>
            </div>
          </div>

          {/* Processing Timeline */}
          <div className="bg-dark-50 rounded-2xl border border-gray-800 overflow-hidden">
            <div className="bg-primary/10 border-b border-gray-800 px-8 py-4">
              <h2 className="text-xl font-bold text-white">Processing Timeline</h2>
            </div>
            <div className="p-8">
              <p className="text-gray-300">
                Please allow <strong className="text-white">3-5 business days</strong> for pauses/cancellations to process
                and notification to be received.
              </p>
              <p className="text-gray-400 mt-4">
                Former members are always welcome to return to training in the future.
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="text-center p-8 bg-dark-50 rounded-2xl border border-gray-800">
            <h3 className="text-xl font-bold text-white mb-4">Questions About Your Membership?</h3>
            <p className="text-gray-400 mb-6">
              Contact us at <span className="text-primary">{SITE_CONFIG.email}</span> for any membership enquiries.
            </p>
            <Button href="/contact-us">Contact Us</Button>
          </div>
        </div>
      </Section>
    </>
  )
}
