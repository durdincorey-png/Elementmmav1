import { cn } from '@/lib/utils'
import Link from 'next/link'

interface CardProps {
  children: React.ReactNode
  className?: string
  href?: string
  hover?: boolean
}

export default function Card({ children, className, href, hover = true }: CardProps) {
  const baseStyles = cn(
    'bg-dark-50 rounded-2xl border border-gray-800 overflow-hidden',
    hover && 'transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10',
    className
  )

  if (href) {
    return (
      <Link href={href} className={cn(baseStyles, 'block')}>
        {children}
      </Link>
    )
  }

  return <div className={baseStyles}>{children}</div>
}

interface CardHeaderProps {
  children: React.ReactNode
  className?: string
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return <div className={cn('p-6 border-b border-gray-800', className)}>{children}</div>
}

interface CardBodyProps {
  children: React.ReactNode
  className?: string
}

export function CardBody({ children, className }: CardBodyProps) {
  return <div className={cn('p-6', className)}>{children}</div>
}

interface CardFooterProps {
  children: React.ReactNode
  className?: string
}

export function CardFooter({ children, className }: CardFooterProps) {
  return <div className={cn('p-6 pt-0', className)}>{children}</div>
}
