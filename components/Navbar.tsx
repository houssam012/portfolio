'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projets' },
  { href: '/about', label: 'À propos' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 28px',
        height: '52px',
        background: 'var(--bg)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      <Link
        href="/"
        style={{
          fontFamily: "'Instrument Serif', serif",
          fontSize: '18px',
          color: 'var(--text)',
          textDecoration: 'none',
          letterSpacing: '-0.01em',
        }}
      >
        Houssam Najah
      </Link>

      <div style={{ display: 'flex', gap: '2px' }}>
        {links.map((l) => {
          const active =
            l.href === '/' ? pathname === '/' : pathname.startsWith(l.href)
          return (
            <Link
              key={l.href}
              href={l.href}
              style={{
                fontSize: '13px',
                color: active ? 'var(--text)' : 'var(--muted)',
                padding: '5px 12px',
                borderRadius: '5px',
                textDecoration: 'none',
                background: active ? 'var(--bg2)' : 'transparent',
                transition: 'all 0.12s',
                fontFamily: "'Geist', sans-serif",
              }}
            >
              {l.label}
            </Link>
          )
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span
          style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: 'var(--accent)',
            display: 'inline-block',
            animation: 'blink 2.4s infinite',
          }}
        />
        <span
          style={{
            fontSize: '11px',
            color: 'var(--muted)',
            fontFamily: "'Geist Mono', monospace",
          }}
        >
          disponible
        </span>
        <style>{`@keyframes blink{0%,100%{opacity:1;}50%{opacity:0.3;}}`}</style>
      </div>
    </nav>
  )
}
