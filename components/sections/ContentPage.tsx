import Hero from '@/components/sections/Hero'
import Section from '@/components/ui/Section'
import CallToAction from '@/components/sections/CallToAction'

interface ContentPageProps {
  title: string
  subtitle?: string
  heroSize?: 'sm' | 'md'
  children: React.ReactNode
  showCTA?: boolean
  ctaTitle?: string
  ctaDescription?: string
}

export default function ContentPage({
  title,
  subtitle,
  heroSize = 'sm',
  children,
  showCTA = true,
  ctaTitle = 'Ready to Start Training?',
  ctaDescription = 'Book your obligation-free trial and experience what Element has to offer.',
}: ContentPageProps) {
  return (
    <>
      <Hero
        title={title}
        description={subtitle}
        size={heroSize}
        ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
      />

      <Section background="darker" padding="lg">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert prose-lg max-w-none">
            {children}
          </div>
        </div>
      </Section>

      {showCTA && (
        <CallToAction
          title={ctaTitle}
          description={ctaDescription}
          ctaPrimary={{ text: 'Book Your Free Trial', href: '/book-your-free-trial' }}
          ctaSecondary={{ text: 'Contact Us', href: '/contact-us' }}
        />
      )}
    </>
  )
}
