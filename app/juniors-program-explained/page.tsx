import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import CallToAction from '@/components/sections/CallToAction'

export const metadata: Metadata = {
  title: 'Juniors Program Explained',
  description: 'Learn about the Element Martial Arts juniors program structure, age groups, and curriculum for children from toddlers to teens.',
}

const ageGroups = [
  {
    name: 'Parents + Kids',
    ages: 'Toddlers+',
    description: 'This introductory level uses movement-based games and basic self-defense fundamentals to create positive associations with fitness and martial arts while strengthening parent-child bonding.',
    focus: ['Movement-based games', 'Basic self-defense fundamentals', 'Parent-child bonding', 'Positive fitness associations'],
  },
  {
    name: 'Mini Monkeys',
    ages: '3-6 years',
    description: 'Classes are divided into three 15-minute segments focusing on different developmental aspects.',
    focus: [
      'Attention and listening skills (15 mins)',
      'Motor and coordination skills through games (15 mins)',
      'Direct skill-based martial arts training (15 mins)',
    ],
  },
  {
    name: 'Tiny Tigers',
    ages: '6-9 years',
    description: 'Progressive martial arts training with continued focus on discipline, technique, and physical development.',
    focus: [
      'Attention and listening skills development',
      'Motor and coordination enhancement',
      'Foundational martial arts techniques',
      'Discipline and focus building',
    ],
  },
  {
    name: 'Little Lions',
    ages: '9-12 years',
    description: 'As students advance, class time increasingly emphasizes direct martial arts instruction.',
    focus: [
      'Advanced technique training',
      'Skill development and proficiency',
      'Increased martial arts focus',
      'Preparation for teen program',
    ],
  },
  {
    name: 'Teens',
    ages: '13+ years',
    description: 'The teens program serves as a bridge to adult classes, with access to both junior and adult beginner programs.',
    focus: [
      'Access to junior and adult beginner classes',
      'Advanced martial arts training',
      'Skill proficiency development',
      'Transition preparation to adult program',
    ],
  },
]

export default function JuniorsProgramPage() {
  return (
    <>
      <Hero
        title="Juniors Program Explained"
        description="Age-appropriate martial arts training from toddlers to teens"
        size="sm"
        ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Our Philosophy</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              We acknowledge individual differences, allowing advanced students to progress to higher-level classes earlier.
              Our program develops valuable life skills that extend beyond martial arts training, including transferable abilities
              applicable to other sports and everyday situations.
            </p>
          </div>

          <div className="space-y-8">
            {ageGroups.map((group) => (
              <div
                key={group.name}
                className="bg-dark-50 rounded-2xl border border-gray-800 overflow-hidden"
              >
                <div className="bg-primary/10 border-b border-gray-800 px-8 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h3 className="text-xl font-bold text-white">{group.name}</h3>
                    <span className="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-semibold">
                      {group.ages}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-gray-300 mb-6">{group.description}</p>
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Focus Areas</h4>
                  <ul className="space-y-2">
                    {group.focus.map((item, index) => (
                      <li key={index} className="flex items-start gap-3 text-gray-300">
                        <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="bg-dark-50 rounded-2xl border border-gray-800 p-8">
              <h3 className="text-xl font-bold text-white mb-4">Ready to Enroll Your Child?</h3>
              <p className="text-gray-400 mb-6">
                Book a free trial to see which class is the best fit for your child&apos;s age and skill level.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button href="/book-your-free-trial">Book a Free Trial</Button>
                <Button href="/juniors-pricing" variant="secondary">View Juniors Pricing</Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <CallToAction
        title="Start Your Child's Journey"
        description="Build confidence, discipline, and life skills through martial arts."
        ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
        ctaSecondary={{ text: 'View Timetable', href: '/element-juniors-timetable' }}
      />
    </>
  )
}
