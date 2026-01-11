import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import CallToAction from '@/components/sections/CallToAction'

export const metadata: Metadata = {
  title: 'Personal Optimisation Coaching',
  description: 'Personalized coaching sessions integrating martial arts principles with evidence-based practices for life improvement.',
}

const areas = [
  { name: 'Health & Fitness', description: 'Develop sustainable habits for physical wellbeing' },
  { name: 'Productivity', description: 'Optimize your daily routines and work habits' },
  { name: 'Focus & Discipline', description: 'Build mental strength and concentration' },
  { name: 'Work-Life Balance', description: 'Create harmony between personal and professional life' },
]

const principles = [
  'Small, incremental changes for big results',
  'Evidence-based practices from positive psychology',
  'Martial arts teachings applied to daily life',
  'Mindfulness and mental resilience training',
  'Personalized strategies for lasting change',
]

export default function PersonalCoachingPage() {
  return (
    <>
      <Hero
        title="Personal Optimisation Coaching"
        description="Achieve balance, focus, and growth in all areas of your life"
        size="sm"
        ctaPrimary={{ text: 'Contact Us', href: '/contact-us' }}
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          {/* Overview */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">Transform Your Life</h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Element Martial Arts offers personalized coaching sessions designed to help you identify improvement areas
              and develop growth strategies across multiple life domains.
            </p>
          </div>

          {/* Areas of Focus */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {areas.map((area) => (
              <div
                key={area.name}
                className="p-8 bg-dark-50 rounded-2xl border border-gray-800 hover:border-primary/50 transition-colors"
              >
                <h3 className="text-xl font-bold text-white mb-3">{area.name}</h3>
                <p className="text-gray-400">{area.description}</p>
              </div>
            ))}
          </div>

          {/* Our Approach */}
          <div className="bg-dark-50 rounded-2xl border border-gray-800 p-8 md:p-12 mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Our Approach</h2>
            <p className="text-gray-300 text-lg mb-8">
              Our coaching methodology integrates martial arts principles with evidence-based practices.
              We draw on martial arts teachings and ground our approach in the latest research on human behavior,
              positive psychology, and mindfulness.
            </p>
            <div className="space-y-4">
              {principles.map((principle, index) => (
                <div key={index} className="flex items-start gap-3 text-gray-300">
                  <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {principle}
                </div>
              ))}
            </div>
          </div>

          {/* Philosophy */}
          <div className="bg-primary/10 rounded-2xl border border-primary/20 p-8 md:p-12 mb-12 text-center">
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
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
            <blockquote className="text-xl text-white font-medium mb-4">
              &ldquo;Small, incremental changes can achieve big results and create lasting change.&rdquo;
            </blockquote>
            <p className="text-gray-400">Our Coaching Philosophy</p>
          </div>

          {/* Get Started */}
          <div className="text-center p-8 bg-dark-50 rounded-2xl border border-gray-800">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Optimize Your Life?</h3>
            <p className="text-gray-400 mb-6 max-w-xl mx-auto">
              Contact us today to learn more about our personal optimization coaching services.
            </p>
            <Button href="/contact-us">Contact Us Today</Button>
          </div>
        </div>
      </Section>

      <CallToAction
        title="Start Your Transformation"
        description="Take the first step towards a more balanced, focused life."
        ctaPrimary={{ text: 'Contact Us', href: '/contact-us' }}
        ctaSecondary={{ text: 'Learn About Us', href: '/sample-page' }}
      />
    </>
  )
}
