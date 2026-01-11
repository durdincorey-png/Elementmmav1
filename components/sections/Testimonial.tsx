import Image from 'next/image'
import Section from '@/components/ui/Section'

interface TestimonialProps {
  quote: string
  author: string
  role?: string
  imageSrc?: string
  className?: string
}

export default function Testimonial({ quote, author, role, imageSrc, className }: TestimonialProps) {
  return (
    <Section background="gradient" className={className}>
      <div className="max-w-4xl mx-auto text-center">
        <svg
          className="w-12 h-12 text-primary mx-auto mb-8"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>

        <blockquote className="text-2xl md:text-3xl text-white font-medium mb-8 leading-relaxed">
          &ldquo;{quote}&rdquo;
        </blockquote>

        <div className="flex flex-col items-center gap-4">
          {imageSrc && (
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-primary">
              <Image
                src={imageSrc}
                alt={author}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div>
            <p className="text-white font-semibold text-lg">{author}</p>
            {role && <p className="text-gray-400">{role}</p>}
          </div>
        </div>
      </div>
    </Section>
  )
}
