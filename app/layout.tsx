import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import TopNav from '@/components/TopNav'
import ContactMeFooter from '@/components/ContactMeFooter'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'Michelle Hadfield',
    template: '%s | Michelle Hadfield',
  },
  description:
    'Full Stack Software Engineer and AI Adoption Leader. Portfolio, blog, and more.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-neon-green focus:text-black focus:font-mono focus:font-bold focus:text-sm"
        >
          Skip to main content
        </a>
        <Header />
        <TopNav />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <ContactMeFooter />
      </body>
    </html>
  )
}
