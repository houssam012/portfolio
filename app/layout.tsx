import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Houssam Najah — Big Data & AI Engineer',
  description:
    'Portfolio de Houssam Najah, ingénieur Big Data & IA spécialisé en data engineering, systèmes agentiques et traitement de données à grande échelle.',
  keywords: ['Big Data', 'AI', 'LangGraph', 'Agentic RAG', 'inwi', 'UIR', 'Casablanca'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <footer
          style={{
            borderTop: '1px solid var(--border)',
            padding: '20px 28px',
            textAlign: 'center',
            marginTop: '80px',
          }}
        >
          <p
            style={{
              fontSize: '11px',
              color: 'var(--muted2)',
              fontFamily: "'Geist Mono', monospace",
            }}
          >
            Houssam Najah · Big Data & AI Engineer · UIR 2026
          </p>
        </footer>
      </body>
    </html>
  )
}
