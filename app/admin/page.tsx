'use client'

import { useState } from 'react'
import { projects } from '@/data/projects'

const ADMIN_PASSWORD = 'hyperion2025'

export default function AdminPage() {
  const [auth, setAuth] = useState(false)
  const [pwd, setPwd] = useState('')
  const [error, setError] = useState(false)

  const login = () => {
    if (pwd === ADMIN_PASSWORD) {
      setAuth(true)
      setError(false)
    } else {
      setError(true)
    }
  }

  if (!auth) {
    return (
      <div style={{ maxWidth: '360px', margin: '80px auto', padding: '0 28px' }}>
        <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: '28px', marginBottom: '6px' }}>Admin</div>
        <p style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '24px' }}>Accès restreint.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="password"
            placeholder="Mot de passe"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && login()}
            style={{
              fontSize: '14px',
              padding: '10px 14px',
              borderRadius: '6px',
              border: `1px solid ${error ? '#c0392b' : 'var(--border)'}`,
              background: 'var(--card)',
              color: 'var(--text)',
              fontFamily: "'Geist', sans-serif",
              outline: 'none',
            }}
          />
          {error && <p style={{ fontSize: '12px', color: '#c0392b', fontFamily: "'Geist Mono', monospace" }}>Mot de passe incorrect</p>}
          <button
            onClick={login}
            style={{ fontSize: '13px', fontWeight: 500, color: '#fff', background: 'var(--text)', padding: '10px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontFamily: "'Geist', sans-serif" }}
          >
            Connexion
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '820px', margin: '0 auto', padding: '48px 28px 80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: '36px', letterSpacing: '-0.02em', marginBottom: '4px' }}>Dashboard Admin</h2>
          <p style={{ fontSize: '13px', color: 'var(--muted)' }}>{projects.length} projets · données depuis data/projects.ts</p>
        </div>
        <button
          style={{ fontSize: '13px', color: 'var(--muted)', background: 'var(--card)', padding: '8px 16px', borderRadius: '6px', border: '1px solid var(--border)', cursor: 'pointer', fontFamily: "'Geist', sans-serif" }}
          onClick={() => setAuth(false)}
        >
          Déconnexion
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {projects.map((p) => (
          <div
            key={p.id}
            style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text)', marginBottom: '2px' }}>{p.title}</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)', fontFamily: "'Geist Mono', monospace" }}>
                {p.category} · {p.date} · {p.context}
              </div>
            </div>
            {p.featured && (
              <span style={{ fontSize: '10px', fontFamily: "'Geist Mono', monospace", color: 'var(--accent)', background: 'var(--accent-light)', padding: '2px 8px', borderRadius: '3px' }}>
                featured
              </span>
            )}
            <div style={{ display: 'flex', gap: '6px' }}>
              <button style={{ fontSize: '11px', color: 'var(--muted)', border: '1px solid var(--border)', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', background: 'none', fontFamily: "'Geist Mono', monospace" }}>
                Modifier
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '24px', padding: '20px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '8px' }}>
        <div style={{ fontSize: '12px', color: 'var(--muted)', fontFamily: "'Geist Mono', monospace" }}>
          → Pour ajouter un projet : modifier <code>data/projects.ts</code><br />
          → Supabase integration coming soon
        </div>
      </div>
    </div>
  )
}
