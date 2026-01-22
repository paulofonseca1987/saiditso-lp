import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Saidit - They said it. Now prove it.',
  description: 'Conversation insurance for professionals. Aggregate all your messages, build relationship context, and generate verifiable proof of what was said.',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'Saidit - They said it. Now prove it.',
    description: 'Conversation insurance for professionals. Generate verifiable proof of what was said.',
    url: 'https://saidit.so',
    siteName: 'Saidit',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saidit - They said it. Now prove it.',
    description: 'Conversation insurance for professionals. Generate verifiable proof of what was said.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
