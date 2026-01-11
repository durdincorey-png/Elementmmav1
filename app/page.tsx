import Image from 'next/image'
import Hero from '@/components/sections/Hero'
import Features from '@/components/sections/Features'
import Testimonial from '@/components/sections/Testimonial'
import CallToAction from '@/components/sections/CallToAction'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import { SITE_CONFIG } from '@/lib/constants'

const disciplines = [
  'BJJ',
  'MMA',
  'BOXING',
  'SELF DEFENCE',
  'WRESTLING',
  'KICKBOXING',
]

const features = [
  {
    title: 'Experienced Coaches',
    description: 'Learn from multi-discipline coaches with national and international competition experience.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Modern Facilities',
    description: 'Train in state-of-the-art facilities with showers and gender-specific change rooms.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: 'Welcoming Culture',
    description: 'Join a friendly community that supports your martial arts journey from day one.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: 'Beginner Friendly',
    description: 'Over 8 beginner-friendly classes each week designed for those just starting out.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Dedicated Kids Team',
    description: 'Specialized coaching team focused on developing young martial artists.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    title: 'Competition Team',
    description: 'Active competition team for those looking to test their skills at the highest level.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
]

const stats = [
  { value: '45+', label: 'Classes Per Week' },
  { value: '10+', label: 'Years Experience' },
  { value: '6', label: 'Martial Arts Disciplines' },
  { value: '5', label: 'Age Groups' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        subtitle="Combat-tested training in a friendly environment"
        title="FRIENDLY PEOPLE. REAL TRAINING."
        description="Over 45 adult and juniors classes each week. Experience martial arts training with qualified coaches in a welcoming environment."
        ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
        ctaSecondary={{ text: 'View Timetable', href: '/element-jj-hq-timetable' }}
        backgroundImage="/assets/images/backgrounds/hero-training.jpeg"
      />

      {/* Disciplines Bar */}
      <div className="bg-primary py-6">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {disciplines.map((discipline) => (
              <span key={discipline} className="text-white font-bold text-sm md:text-base tracking-wider">
                {discipline}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <Section background="dark" padding="md">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Features */}
      <Features
        subtitle="Why Train With Us"
        title="Everything You Need to Succeed"
        features={features}
        columns={3}
      />

      {/* About Section */}
      <section className="relative overflow-hidden py-16 md:py-24 lg:py-32">
        {/* Background Image */}
        <Image
          src="/assets/images/backgrounds/about-facility.jpeg"
          alt=""
          fill
          className="object-cover"
          quality={90}
        />
        <div className="absolute inset-0 bg-dark/80" />

        <div className="container-custom relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary font-semibold mb-4 uppercase tracking-wider">
                Established {SITE_CONFIG.established}
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Your Journey Starts Here
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  Element Martial Arts has been serving everyone from enthusiastic beginners to world-class athletes since 2007. Our members range from 3 years old through to adults of all ages.
                </p>
                <p>
                  We believe in the transformative power of martial arts and fitness as paths to achieving balance, discipline, and resilience in life.
                </p>
                <p>
                  Whether you&apos;re looking to learn self-defence, get fit, try something new, or compete at the highest level, our qualified and enthusiastic coaches are here to support your journey.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/sample-page">Learn More About Us</Button>
                <Button href="/contact-us" variant="secondary">Contact Us</Button>
              </div>
            </div>
            <div className="bg-dark-50/90 backdrop-blur-sm rounded-2xl border border-gray-800 p-8 lg:p-12">
              <h3 className="text-2xl font-bold text-white mb-6">Programs for Everyone</h3>
              <ul className="space-y-4">
                {['Parents + Kids (Toddlers+)', 'Mini Monkeys (3-6 years)', 'Tiny Tigers (6-9 years)', 'Little Lions (9-12 years)', 'Teens', 'Adults (All Levels)'].map((program) => (
                  <li key={program} className="flex items-center gap-3 text-gray-300">
                    <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {program}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href="/juniors-program-explained" variant="secondary" className="w-full">
                  View Juniors Program
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <Section background="darker">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold mb-4 uppercase tracking-wider">
            See Us In Action
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Experience the Element Difference
          </h2>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-gray-800 shadow-2xl shadow-primary/10">
            <iframe
              src="https://www.youtube-nocookie.com/embed/koJQGEuBTC8?rel=0"
              title="Element Martial Arts"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
              loading="lazy"
            />
          </div>
        </div>
      </Section>

      {/* Testimonial */}
      <Testimonial
        quote="I felt welcomed from day one. The coaches are incredible, the community is supportive, and I've never felt more confident. My only regret was not joining sooner."
        author="Jacob"
        role="Element Member"
        imageSrc="/assets/images/testimonial/jacob.jpeg"
      />

      {/* CTA Section */}
      <CallToAction
        title="Ready to Start Your Journey?"
        description="Book your obligation-free trial today and experience what makes Element Martial Arts different."
        ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
        ctaSecondary={{ text: 'View Pricing', href: '/adults-pricing' }}
        backgroundImage="/assets/images/backgrounds/cta-group.jpeg"
      />
    </>
  )
}
