import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ReviewReply Pro — Optimized Responses to Google & Yelp Reviews',
  description: 'Automatically generate professional responses to Google and Yelp reviews. Improve local SEO and save hours every week.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d5d5c553-4ac2-473f-a173-08de4df267ff"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
