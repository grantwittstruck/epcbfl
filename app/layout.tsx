import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'EPCBFL - Everything Panama City Beach',
  description: 'Discover local businesses and beach rentals in Panama City Beach',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
