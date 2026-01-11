import Image from 'next/image'
import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import CallToAction from '@/components/sections/CallToAction'
import Link from 'next/link'

interface TimetableLink {
  label: string
  href: string
  active?: boolean
}

interface TimetablePageLayoutProps {
  title: string
  description: string
  timetableImageSrc?: string
  timetableImageAlt?: string
  programInfo?: {
    title: string
    items: string[]
  }
  links?: TimetableLink[]
}

const defaultLinks: TimetableLink[] = [
  { label: 'Juniors Timetable', href: '/element-juniors-timetable' },
  { label: 'Teens Timetable', href: '/element-teens-timetable' },
  { label: 'Beginner Friendly Adults', href: '/element-beginners-timetable' },
  { label: 'Full Timetable', href: '/element-jj-hq-timetable' },
]

export default function TimetablePageLayout({
  title,
  description,
  timetableImageSrc,
  timetableImageAlt,
  programInfo,
  links = defaultLinks,
}: TimetablePageLayoutProps) {
  return (
    <>
      <Hero
        title={title}
        description={description}
        size="sm"
        ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
      />

      {/* Timetable Navigation */}
      <div className="bg-dark-50 border-y border-gray-800">
        <div className="container-custom py-4">
          <div className="flex flex-wrap justify-center gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  link.active
                    ? 'bg-primary text-white'
                    : 'text-gray-300 hover:text-white hover:bg-dark-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Section background="darker" padding="lg">
        <div className="max-w-5xl mx-auto">
          {/* Timetable Image */}
          <div className="bg-dark-50 rounded-2xl border border-gray-800 overflow-hidden mb-12">
            {timetableImageSrc ? (
              <div className="relative w-full aspect-[16/10]">
                <Image
                  src={timetableImageSrc}
                  alt={timetableImageAlt || `${title} Schedule`}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 1024px"
                />
              </div>
            ) : (
              <div className="aspect-[16/9] flex items-center justify-center text-gray-400 p-8">
                <div className="text-center">
                  <svg
                    className="w-16 h-16 mx-auto mb-4 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-lg">Timetable Coming Soon</p>
                  <p className="text-sm mt-2">Contact us for the latest schedule</p>
                </div>
              </div>
            )}
          </div>

          {/* Program Info */}
          {programInfo && (
            <div className="bg-dark-50 rounded-2xl border border-gray-800 p-8 mb-8">
              <h3 className="text-xl font-bold text-white mb-6">{programInfo.title}</h3>
              <ul className="space-y-3">
                {programInfo.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-300">
                    <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Not Sure Section */}
          <div className="text-center p-8 bg-dark-50 rounded-2xl border border-gray-800">
            <h3 className="text-xl font-bold text-white mb-4">Not sure which class to attend?</h3>
            <p className="text-gray-400 mb-6">
              Contact us and we&apos;ll help you find the perfect class for your skill level and goals.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="/book-your-free-trial">Book Your Free Trial</Button>
              <Button href="/contact-us" variant="secondary">Contact Us</Button>
            </div>
          </div>
        </div>
      </Section>

      <CallToAction
        title="Ready to Start Training?"
        description="Book your obligation-free trial and experience our world-class training."
        ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
        ctaSecondary={{ text: 'View Pricing', href: '/adults-pricing' }}
      />
    </>
  )
}
