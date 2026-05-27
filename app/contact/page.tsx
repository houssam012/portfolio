const contacts = [
  { icon: '✉', label: 'Email', value: 'houssamenaj91@gmail.com', href: 'mailto:houssamenaj91@gmail.com' },
  { icon: '☎', label: 'Téléphone', value: '+212 661 439 329', href: 'tel:+212661439329' },
  { icon: 'in', label: 'LinkedIn', value: 'Houssam Najah', href: 'https://linkedin.com/in/houssam-najah' },
  { icon: '⌖', label: 'Localisation', value: 'Casablanca, Maroc', href: undefined },
]

export default function ContactPage() {
  return (
    <div style={{ maxWidth: '520px', margin: '0 auto', padding: '48px 28px 80px' }}>
      <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: '40px', letterSpacing: '-0.02em', marginBottom: '6px' }}>
        Contact
      </h2>
      <p style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '28px' }}>
        Disponible pour des opportunités à Casablanca et au-delà.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {contacts.map((c) => {
          const inner = (
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', padding: '14px 18px', transition: 'border-color 0.12s', cursor: c.href ? 'pointer' : 'default' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '6px', background: 'var(--bg2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', color: 'var(--muted)', flexShrink: 0, fontFamily: "'Geist Mono', monospace" }}>
                {c.icon}
              </div>
              <div>
                <div style={{ fontSize: '10px', fontFamily: "'Geist Mono', monospace", color: 'var(--muted2)', marginBottom: '2px' }}>{c.label}</div>
                <div style={{ fontSize: '13px', color: 'var(--text)', fontWeight: 500 }}>{c.value}</div>
              </div>
            </div>
          )
          return c.href ? (
            <a key={c.label} href={c.href} style={{ textDecoration: 'none' }} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
              {inner}
            </a>
          ) : (
            <div key={c.label}>{inner}</div>
          )
        })}
      </div>
    </div>
  )
}
