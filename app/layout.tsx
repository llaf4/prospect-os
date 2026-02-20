import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Prospect-os | Miami Real Estate Leads',
  description: 'Off-market Miami real estate leads delivered daily',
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
