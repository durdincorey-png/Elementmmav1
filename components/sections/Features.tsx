import Section from '@/components/ui/Section'
import { cn } from '@/lib/utils'

interface Feature {
  title: string
  description: string
  icon?: React.ReactNode
}

interface FeaturesProps {
  title?: string
  subtitle?: string
  features: Feature[]
  columns?: 2 | 3 | 4
  className?: string
}

export default function Features({
  title,
  subtitle,
  features,
  columns = 3,
  className,
}: FeaturesProps) {
  const gridCols = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
  }

  return (
    <Section background="darker" className={className}>
      {(title || subtitle) && (
        <div className="text-center mb-16">
          {subtitle && (
            <p className="text-primary font-semibold mb-4 uppercase tracking-wider">
              {subtitle}
            </p>
          )}
          {title && (
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              {title}
            </h2>
          )}
        </div>
      )}

      <div className={cn('grid gap-8', gridCols[columns])}>
        {features.map((feature, index) => (
          <div
            key={index}
            className="p-8 rounded-2xl bg-dark-50 border border-gray-800 hover:border-primary/50 transition-all duration-300"
          >
            {feature.icon && (
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary mb-6">
                {feature.icon}
              </div>
            )}
            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
            <p className="text-gray-400">{feature.description}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
