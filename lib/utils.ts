import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount)
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export function generateApplicationNumber(): string {
  const year = new Date().getFullYear()
  const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0')
  return `APP-${year}-${random}`
}

export function getPackageDetails(tier: string) {
  const packages = {
    BASIC: {
      name: 'Basic Package',
      price: 175,
      minPrice: 150,
      maxPrice: 200,
      universities: 3,
      features: [
        'Apply to 3 universities',
        'Basic document translation',
        'Application tracking dashboard',
        'Email support',
      ],
    },
    STANDARD: {
      name: 'Standard Package',
      price: 350,
      minPrice: 300,
      maxPrice: 400,
      universities: 5,
      features: [
        'Apply to 5 universities',
        'English test requirement filter',
        'Priority document processing',
        'WhatsApp/WeChat support',
        '1 university interview prep session',
      ],
    },
    PREMIUM: {
      name: 'Premium Package',
      price: 600,
      minPrice: 500,
      maxPrice: 700,
      universities: 8,
      features: [
        'Apply to 8 universities',
        'Full school matching based on profile',
        'Visa document preparation included',
        'Dedicated counselor',
        '3 interview prep sessions',
      ],
    },
    VIP_GUARANTEE: {
      name: 'VIP Guarantee Package',
      price: 1250,
      minPrice: 1000,
      maxPrice: 1500,
      universities: 999,
      features: [
        'Unlimited applications until accepted',
        'Guaranteed acceptance to at least 1 school (or refund)',
        'Premium visa processing',
        'Personal counselor on-call',
        'Pre-arrival concierge services',
      ],
      guarantee: true,
      refundPolicy: 'Full refund minus $200 administrative fee if zero acceptances after 60 days',
    },
  }

  return packages[tier as keyof typeof packages] || packages.BASIC
}

export function calculateMatchScore(
  student: any,
  program: any
): number {
  let score = 0
  let factors = 0

  // Academic background matching (40 points)
  if (program.minimumGPA && student.gpa) {
    const studentGPA = parseFloat(student.gpa)
    const requiredGPA = program.minimumGPA
    if (studentGPA >= requiredGPA) {
      score += 40
    } else if (studentGPA >= requiredGPA - 0.5) {
      score += 20 // Close to requirement
    }
    factors++
  }

  // Work experience matching (30 points)
  if (program.workExperienceRequired && student.yearsOfExperience !== null) {
    if (student.yearsOfExperience >= program.workExperienceRequired) {
      score += 30
    } else if (student.yearsOfExperience >= program.workExperienceRequired - 1) {
      score += 15
    }
    factors++
  }

  // Field of interest matching (30 points)
  if (student.fieldOfInterest && program.field) {
    if (student.fieldOfInterest.toLowerCase().includes(program.field.toLowerCase()) ||
        program.field.toLowerCase().includes(student.fieldOfInterest.toLowerCase())) {
      score += 30
    }
    factors++
  }

  // If no factors to compare, return neutral score
  if (factors === 0) return 50

  // Normalize to 100
  const maxPossibleScore = factors * (100 / 3) // Each factor worth ~33.3 points
  return Math.min(100, (score / maxPossibleScore) * 100)
}
