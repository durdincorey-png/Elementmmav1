import { Metadata } from 'next'
import Image from 'next/image'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Sponsors',
  description: 'Learn about sponsorship opportunities with Element Martial Arts + Fitness.',
}

export default function SponsorsPage() {
  return (
    <>
      <Hero
        title="Sponsors"
        description="Partner with Element Martial Arts and support our growing community"
        size="sm"
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          {/* Current Sponsors */}
          <div className="bg-dark-50 rounded-2xl border border-gray-800 overflow-hidden mb-12">
            <div className="bg-primary/10 border-b border-gray-800 px-8 py-4">
              <h2 className="text-xl font-bold text-white text-center">Our Sponsors</h2>
            </div>
            <div className="p-8">
              <div className="relative w-full">
                <Image
                  src="/assets/images/sponsors/Sponsors.png"
                  alt="Element Martial Arts Sponsors"
                  width={1024}
                  height={600}
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Become a Sponsor */}
          <div className="bg-dark-50 rounded-2xl border border-gray-800 p-12 text-center">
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
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>

            <h2 className="text-3xl font-bold text-white mb-6">Interested in joining our sponsors group?</h2>

            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              We offer various sponsorship opportunities for businesses looking to support our martial arts community and gain exposure to our growing membership base.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Button href="/contact-us">Contact Us for Details</Button>
              <a
                href="/downloads/Element-Sponsorship-1.pdf"
                download
                className="btn-secondary px-6 py-3"
              >
                Download Sponsorship Info
              </a>
            </div>

            <div className="pt-8 border-t border-gray-800">
              <h3 className="text-lg font-semibold text-white mb-4">Benefits of Sponsorship</h3>
              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div>
                  <h4 className="text-primary font-semibold mb-2">Brand Exposure</h4>
                  <p className="text-gray-400 text-sm">Get your brand in front of our active community of martial artists and fitness enthusiasts.</p>
                </div>
                <div>
                  <h4 className="text-primary font-semibold mb-2">Community Support</h4>
                  <p className="text-gray-400 text-sm">Support local athletes and help grow the martial arts community in Adelaide.</p>
                </div>
                <div>
                  <h4 className="text-primary font-semibold mb-2">Event Presence</h4>
                  <p className="text-gray-400 text-sm">Showcase your brand at our competitions, seminars, and community events.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
