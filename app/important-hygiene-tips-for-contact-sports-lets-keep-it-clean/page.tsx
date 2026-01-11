import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'

export const metadata: Metadata = {
  title: 'Hygiene Tips for Contact Sports',
  description: 'Important hygiene guidelines for martial arts training. Keep yourself and your training partners safe.',
}

const hygieneCategories = [
  {
    title: 'Cleanliness',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3l1.664 1.664M21 21l-1.5-1.5m-5.485-1.242L12 17.25 4.5 21V8.742m.164-4.078a2.15 2.15 0 113.04 3.04L5.25 10.5" />
      </svg>
    ),
    tips: [
      'Shower immediately after each training session (within 30 minutes)',
      'Pay special attention to areas with sweat buildup and skin contact',
      'Use antibacterial soap (Roll Clean or similar brands recommended)',
      'Shower before training if coming from physical work',
      'Never share towels, clothing, or personal items',
      'Wear footwear off the mat, especially in restrooms',
      'Avoid touching your face during sessions to reduce bacterial/fungal risk',
    ],
  },
  {
    title: 'Training Gear',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    tips: [
      'Always wear fresh gear—don\'t reuse clothes for multiple days',
      'Own personal protective equipment (gloves, shin guards)',
      'Clean equipment with antibacterial spray after use',
      'Store used gear separately in a wet bag',
      'Wash gear separately using antibacterial/antifungal laundry treatments',
      'Wash velcro items in delicates bags to protect rashguards',
    ],
  },
  {
    title: 'Skin Protection',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    tips: [
      'Keep skin clean and dry to prevent bacterial growth',
      'Trim nails regularly and keep them clean',
      'Skip shaving and exfoliating before or on training days',
      'Clean open wounds with appropriate solutions during showers',
      'Avoid training with any open wounds unless covered with waterproof bandages',
      'Consider wearing long-sleeve rashguards and tights for extra protection',
    ],
  },
  {
    title: 'Health Monitoring',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    tips: [
      'Watch for infection signs: redness, itching, rashes, unusual sores',
      'Don\'t train with suspected skin infections or ringworm until fully healed',
      'Get medical clearance before returning to training after an infection',
      'Notify staff of any skin infections (kept anonymous)',
      'Coaches may require medical assessment if suspicious marks appear',
    ],
  },
]

export default function HygieneTipsPage() {
  return (
    <>
      <Hero
        title="Hygiene Tips for Contact Sports"
        description="Let's keep it clean - Essential guidelines for all martial artists"
        size="sm"
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Good hygiene is essential in martial arts training. Following these guidelines helps protect
              yourself and your training partners from infections and keeps our training environment safe for everyone.
            </p>
          </div>

          <div className="space-y-8">
            {hygieneCategories.map((category) => (
              <div
                key={category.title}
                className="bg-dark-50 rounded-2xl border border-gray-800 overflow-hidden"
              >
                <div className="bg-primary/10 border-b border-gray-800 px-8 py-4 flex items-center gap-4">
                  <div className="text-primary">{category.icon}</div>
                  <h2 className="text-xl font-bold text-white">{category.title}</h2>
                </div>
                <div className="p-8">
                  <ul className="space-y-3">
                    {category.tips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-3 text-gray-300">
                        <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Important Notice */}
          <div className="mt-12 p-8 bg-yellow-500/10 rounded-2xl border border-yellow-500/20">
            <div className="flex items-start gap-4">
              <svg className="w-8 h-8 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Important</h3>
                <p className="text-gray-300">
                  If you notice any signs of a skin infection or are feeling unwell, please stay home and consult a healthcare
                  professional. Your health and the health of your training partners is our top priority.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
