import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Student Application Platform - Study in the Philippines',
  description: 'Apply to multiple universities in the Philippines with one simple application. We help Chinese students find their ideal masters program.',
  keywords: 'study in philippines, masters degree, chinese students, university application, visa services',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Self-hosted fonts for China accessibility - no Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  )
}
