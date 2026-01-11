import { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import ContactForm from '@/components/forms/ContactForm'
import { SITE_CONFIG } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Element Martial Arts + Fitness. Call, text, or fill out our contact form.',
}

const contactMethods = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: 'Phone',
    content: SITE_CONFIG.phone,
    href: `tel:${SITE_CONFIG.phoneRaw}`,
    note: 'We operate mostly in the afternoon',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
    title: 'Text/SMS',
    content: SITE_CONFIG.sms,
    href: `sms:${SITE_CONFIG.sms}`,
    note: 'Quick way to reach us',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Location',
    content: SITE_CONFIG.address,
    href: `https://maps.google.com/?q=${encodeURIComponent(SITE_CONFIG.address)}`,
    note: 'Click for directions',
  },
]

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Contact Us"
        description="Get in touch with our team"
        size="sm"
      />

      <Section background="darker" padding="lg">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Get in Touch</h2>
                <p className="text-gray-400">
                  We operate mostly in the afternoon and can&apos;t always answer in the morning.
                  Leave a voicemail or use the enquiry form and we&apos;ll get back to you as soon as possible.
                </p>
              </div>

              <div className="space-y-6">
                {contactMethods.map((method) => (
                  <a
                    key={method.title}
                    href={method.href}
                    target={method.title === 'Location' ? '_blank' : undefined}
                    rel={method.title === 'Location' ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-4 p-4 bg-dark-50 rounded-xl border border-gray-800 hover:border-primary/50 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      {method.icon}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{method.title}</h3>
                      <p className="text-gray-300">{method.content}</p>
                      {method.note && <p className="text-gray-500 text-sm mt-1">{method.note}</p>}
                    </div>
                  </a>
                ))}
              </div>

              {/* Business Hours Note */}
              <div className="p-6 bg-primary/10 rounded-xl border border-primary/20">
                <h3 className="text-white font-semibold mb-2">Response Time</h3>
                <p className="text-gray-400 text-sm">
                  We typically respond within 24 hours. For urgent enquiries, please call or text during afternoon hours.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-dark-50 rounded-2xl border border-gray-800 p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
