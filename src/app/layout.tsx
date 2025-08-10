import './global.css'
import { Whisper, Commissioner } from 'next/font/google'
import { Header } from '@/frontend/components/header'

const whisper = Whisper({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-whisper',
})

const commissioner = Commissioner({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-commissioner',
})

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${whisper.variable} ${commissioner.variable}`}>
        <Header />
        <main>
          {children}
        </main>
      </body>
    </html>
  )
}
