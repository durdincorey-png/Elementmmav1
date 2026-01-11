import { cn } from '@/lib/utils'
import Container from './Container'

interface SectionProps {
  children: React.ReactNode
  className?: string
  containerClassName?: string
  containerSize?: 'default' | 'narrow' | 'wide'
  background?: 'dark' | 'darker' | 'gradient' | 'none'
  padding?: 'sm' | 'md' | 'lg' | 'none'
  id?: string
}

export default function Section({
  children,
  className,
  containerClassName,
  containerSize = 'default',
  background = 'none',
  padding = 'lg',
  id,
}: SectionProps) {
  const backgrounds = {
    dark: 'bg-dark',
    darker: 'bg-dark-900',
    gradient: 'bg-gradient-to-b from-dark to-dark-900',
    none: '',
  }

  const paddings = {
    none: '',
    sm: 'py-8 md:py-12',
    md: 'py-12 md:py-16',
    lg: 'py-16 md:py-24 lg:py-32',
  }

  return (
    <section id={id} className={cn(backgrounds[background], paddings[padding], className)}>
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </section>
  )
}
