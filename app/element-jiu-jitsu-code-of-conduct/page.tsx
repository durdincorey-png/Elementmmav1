import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'

export const metadata: Metadata = {
  title: 'Code of Conduct',
  description: 'Element Martial Arts code of conduct. Our principles for a safe and respectful training environment.',
}

const principles = [
  {
    number: 1,
    title: 'Inclusive Environment',
    content: 'This Academy is a place to learn, laugh and grow strong; don\'t make anyone feel uncomfortable to be here.',
  },
  {
    number: 2,
    title: 'Equal Treatment',
    content: 'Equality and Respect; on the mats, everybody will be given equal opportunity, differentiated only by effort and attitude.',
  },
  {
    number: 3,
    title: 'Punctuality',
    content: 'Arrive early enough to be dressed and prepared when class begins. This shows respect for your coaches and training partners.',
  },
  {
    number: 4,
    title: 'Communication',
    content: 'Notify instructors in advance if you\'ll be late or need to leave early. Open communication helps us serve you better.',
  },
  {
    number: 5,
    title: 'Footwear',
    content: 'Remove shoes before entering the mat area. This keeps our training space clean and safe for everyone.',
  },
  {
    number: 6,
    title: 'Instructor Respect',
    content: 'Respect and listen to your coaches. They are only here for you. No talking whilst a technique is being demonstrated.',
  },
  {
    number: 7,
    title: 'Submission Protocol',
    content: 'Tap now, train tomorrow. Verbal or physical tap when put into a submission. There is no shame in tapping - it\'s how we learn safely.',
  },
  {
    number: 8,
    title: 'Partner Safety',
    content: 'Ensure training partners leave the gym safely and smiling; unsafe conduct is prohibited. We take care of each other.',
  },
  {
    number: 9,
    title: 'No Jewelry',
    content: 'Remove all objects, jewelry, piercings, and necklaces during training. This prevents injury to yourself and others.',
  },
  {
    number: 10,
    title: 'Appropriate Language',
    content: 'No purposely hurtful or inappropriate communications. We maintain a respectful environment for all ages and backgrounds.',
  },
  {
    number: 11,
    title: 'Community Support',
    content: 'Help others succeed while recognizing shared goals within the group. We rise by lifting others.',
  },
  {
    number: 12,
    title: 'Humility',
    content: 'Manage ego as you advance in skill level. Stay humble and continue to learn from everyone, regardless of rank.',
  },
  {
    number: 13,
    title: 'Hygiene Requirements',
    content: 'Clean/trimmed nails, neutral body odor, no infections, tied-back hair, clean training gear. Good hygiene protects everyone.',
  },
  {
    number: 14,
    title: 'Open Communication',
    content: 'Ask coaching staff questions freely. We\'re here to help you learn and grow. No question is too basic.',
  },
]

export default function CodeOfConductPage() {
  return (
    <>
      <Hero
        title="Code of Conduct"
        description="Our principles for a safe and respectful training environment"
        size="sm"
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              At Element Martial Arts, we are committed to maintaining a safe, respectful, and inclusive training environment.
              All members are expected to follow these principles.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {principles.map((principle) => (
              <div
                key={principle.number}
                className="bg-dark-50 rounded-2xl border border-gray-800 p-6 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 font-bold">
                    {principle.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{principle.title}</h3>
                    <p className="text-gray-400 text-sm">{principle.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-primary/10 rounded-2xl border border-primary/20 text-center">
            <h3 className="text-xl font-bold text-white mb-4">Training Together</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              By following this code of conduct, we create an environment where everyone can learn, grow, and enjoy
              their martial arts journey. Thank you for being part of our community.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
