import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'InterviewSync — Automatically schedule interviews across time zones',
  description: 'Coordinates interview scheduling between multiple interviewers and candidates with timezone optimization. Perfect for HR teams and engineering managers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="355be8b1-c6f6-4478-8e0c-42ef38172ac2"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
