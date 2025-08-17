import './globals.css'
import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'Nirman - AI Powered Web Agency | Fast, Affordable Websites',
  description: 'Nirman creates blazing-fast, AI-powered websites at unbeatable prices. Founded by IIT grads & Microsoft employees. Get your website built faster than traditional agencies.',
  keywords: 'web development, AI websites, fast website development, affordable web design, Next.js, React',
  authors: [{ name: 'Nirman' }],
  creator: 'Nirman',
  publisher: 'Nirman',
  metadataBase: new URL('https://nirman.dev'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nirman.dev',
    title: 'Nirman - AI Powered Web Agency',
    description: 'Blazing-fast, AI-powered websites at unbeatable prices. Founded by IIT grads & Microsoft employees.',
    siteName: 'Nirman',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nirman - AI Powered Web Agency',
    description: 'Blazing-fast, AI-powered websites at unbeatable prices.',
    creator: '@nirman',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
