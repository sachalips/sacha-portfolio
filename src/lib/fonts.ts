import { Hedvig_Letters_Serif, Geist } from 'next/font/google'

export const fontDisplay = Hedvig_Letters_Serif({
  subsets: ['latin', 'latin-ext'],
  axes: ['opsz'],
  variable: '--font-hedvig',
  display: 'swap',
})

export const fontBody = Geist({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-geist',
  display: 'swap',
})
