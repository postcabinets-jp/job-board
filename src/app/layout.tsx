import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: "Job Board | POSTCABINETS",
  description: "Post jobs on a careers page and move applicants through a hiring pipeline. 求人を載せ、応募者を選考の段階ごとに管理するアプリです。",
  openGraph: {
    title: "Job Board",
    description: "Post jobs on a careers page and move applicants through a hiring pipeline. 求人を載せ、応募者を選考の段階ごとに管理するアプリです。",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
