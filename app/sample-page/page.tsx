import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import CallToAction from '@/components/sections/CallToAction'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Element Martial Arts + Fitness. Established in 2007, serving martial artists from beginners to world-class athletes.',
}

const disciplines = [
  { name: 'Jiu Jitsu', description: 'Ground-based grappling and submissions' },
  { name: 'MMA', description: 'Mixed Martial Arts combining all disciplines' },
  { name: 'Kickboxing', description: 'Striking with hands and feet' },
  { name: 'Boxing', description: 'The sweet science of punching' },
  { name: 'Wrestling', description: 'Takedowns and control techniques' },
  { name: 'Karate', description: 'Traditional striking martial art' },
]

export default function AboutPage() {
  return (
    <>
      <Hero
        subtitle={`Established ${SITE_CONFIG.established}`}
        title="About Element Martial Arts"
        description="Serving everyone from enthusiastic beginners to world-class athletes"
        size="sm"
        ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
        backgroundImage="/assets/images/backgrounds/about-facility.jpeg"
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8 text-gray-300 text-lg">
            <p>
              Element Martial Arts has been in operation for over 10 years, providing comprehensive martial arts training across multiple disciplines. Our members range from 3 years old through to adults of all ages.
            </p>
            <p>
              We believe in the transformative power of martial arts and fitness as paths to achieving balance, discipline, and resilience in life. Our academy serves everyone from enthusiastic beginners to world-class athletes.
            </p>
            <p>
              Whether you&apos;re looking to learn self-defence, get fit, try something new, or compete at the highest level, our qualified and enthusiastic coaches are here to support your journey.
            </p>
          </div>
        </div>
      </Section>

      <Section background="dark" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Our Disciplines</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Train across multiple martial arts disciplines with expert instructors
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {disciplines.map((discipline) => (
            <div
              key={discipline.name}
              className="p-6 bg-dark-50 rounded-2xl border border-gray-800 hover:border-primary/50 transition-colors"
            >
              <h3 className="text-xl font-bold text-white mb-2">{discipline.name}</h3>
              <p className="text-gray-400">{discipline.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">What Makes Us Different</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-dark-50 rounded-2xl border border-gray-800">
              <h3 className="text-xl font-bold text-white mb-4">Experienced Coaches</h3>
              <p className="text-gray-400">
                Learn from multi-discipline coaches with national and international competition experience. Our team is dedicated to your development.
              </p>
            </div>
            <div className="p-8 bg-dark-50 rounded-2xl border border-gray-800">
              <h3 className="text-xl font-bold text-white mb-4">Modern Facilities</h3>
              <p className="text-gray-400">
                Train in state-of-the-art facilities with showers, gender-specific change rooms, and premium recovery amenities.
              </p>
            </div>
            <div className="p-8 bg-dark-50 rounded-2xl border border-gray-800">
              <h3 className="text-xl font-bold text-white mb-4">Welcoming Community</h3>
              <p className="text-gray-400">
                Join a friendly community that supports your martial arts journey from day one. We pride ourselves on our inclusive culture.
              </p>
            </div>
            <div className="p-8 bg-dark-50 rounded-2xl border border-gray-800">
              <h3 className="text-xl font-bold text-white mb-4">Programs for All Ages</h3>
              <p className="text-gray-400">
                From toddlers to adults, we have age-appropriate programs designed to develop skills and build confidence at every stage.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <CallToAction
        title="Ready to Start Your Journey?"
        description="Book your obligation-free trial and experience what makes Element Martial Arts different."
        ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
        ctaSecondary={{ text: 'View Pricing', href: '/adults-pricing' }}
      />
    </>
  )
}
