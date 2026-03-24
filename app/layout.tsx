import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'

import './globals.css'

const _inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Baron Holdings (K) Ltd - Real Estate & Property Management',
  description: 'Baron Holdings (K) Ltd is a premier real estate and property management company based in Ongata Rongai, Kenya. We offer luxury residential and commercial properties.',
  keywords: ['real estate', 'property management', 'Kenya', 'Ongata Rongai', 'Baron Holdings', 'apartments', 'commercial property'],
}

export const viewport: Viewport = {
  themeColor: '#3B82F6',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
