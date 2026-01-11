import { type ClassValue, clsx } from 'clsx'

// Simple classname merger (avoiding twMerge dependency for now)
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

// Format currency
export function formatPrice(amount: number): string {
  return `$${amount}`
}

// Format phone number
export function formatPhone(phone: string): string {
  return phone.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2 $3')
}

// Generate metadata helper
export function generateMetadata(title: string, description: string) {
  const siteName = 'Element Martial Arts + Fitness'
  return {
    title: `${title} | ${siteName}`,
    description,
    openGraph: {
      title: `${title} | ${siteName}`,
      description,
      siteName,
      type: 'website',
    },
  }
}
