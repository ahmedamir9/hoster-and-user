import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'StayHub — Find Your Perfect Stay',
  description: 'Discover and book unique accommodations across Egypt',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
