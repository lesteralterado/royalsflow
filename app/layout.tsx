import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Royalsflow - AI YouTube Ad Analyzer for B2B Brands',
  description: 'Turn YouTube Ads Into Your Biggest Competitive Advantage. Royalsflow uses AI to analyze competitor ads and generates actionable brand ideas.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
