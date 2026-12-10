import type { Metadata } from 'next'
import { fontDisplay, fontBody } from '@/lib/fonts'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://sacha-alips.vercel.app'),
  title: 'Sacha Alips, marketing et design augmentés par l’IA',
  description:
    'Portfolio de Sacha Alips : marketing, création de contenu, brand et web design, augmentés par l\'IA.',
  openGraph: {
    title: 'Sacha Alips, portfolio marketing et communication',
    description:
      'Marketing, création de contenu, brand et web design, augmentés par l\'IA.',
    type: 'website',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sacha Alips, portfolio marketing et communication',
    description: 'Marketing, contenu, brand et IA.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${fontDisplay.variable} ${fontBody.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
