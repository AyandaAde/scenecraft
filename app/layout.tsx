import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Scenecraft — Prompt to video studio',
  description:
    'Upload a sample clip, shape it with a creative prompt, and render a downloadable video in your browser with Remotion.',
  icons: { icon: '/icon.svg' },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F5F7FA' },
    { media: '(prefers-color-scheme: dark)', color: '#172033' },
  ],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" data-astryx-theme="gothic" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
