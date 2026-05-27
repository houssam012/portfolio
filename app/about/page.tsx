const formation = [
  { year: '2023–2026', title: 'Cycle Ingénieur — Big Data & IA', sub: 'École Supérieure d\'Informatique et du Numérique · UIR, Rabat' },
  { year: '2021–2023', title: 'Classe Préparatoire Intégrée', sub: 'Université Internationale de Rabat · UIR' },
  { year: '2019–2021', title: 'Expérience Académique Internationale', sub: 'Escuela Técnica Superior de Ingeniería · Séville' },
  { year: '2018–2019', title: 'Baccalauréat Sciences Physiques — Mention Bien', sub: 'Maroc' },
]

const experiences = [
  { year: '2025', title: 'Agent IA Hyperion — PFE · inwi', sub: 'Agentic RAG system on-premise · Casablanca' },
  { year: '2025', title: 'Projet de Fin d\'Année · Inetum Maroc', sub: 'SAP Fiori + LLM Chatbots · Casablanca' },
  { year: '2024', title: 'Stage · Finatech Systems', sub: 'File d\'attente Al Barid Bank · Casablanca' },
  { year: '2023', title: 'Stage d\'observation · Supdata', sub: 'Processus IT · Casablanca' },
]

const langues = [
  { name: 'Français', level: 'Avancé' },
  { name: 'Anglais', level: 'Avancé' },
  { name: 'Arabe', level: 'Avancé' },
  { name: 'Espagnol', level: 'B1 certifié' },
]

const asso = [
  { year: '2024–25', title: 'Chef Commission Int. & Ext.', sub: 'Rotaract UIR' },
  { year: '2023–24', title: 'Chef Commission Internationale', sub: 'Rotaract UIR' },
]

const card = {
  background: 'var(--card)',
  border: '1px solid var(--border)',
  borderRadius: '10px',
  padding: '22px',
}

const sectionLabel = {
  fontSize: '11px',
  fontFamily: "'Geist Mono', monospace" as const,
  color: 'var(--muted2)',
  letterSpacing: '0.08em',
  marginBottom: '16px',
}

function Timeline({ items }: { items: { year: string; title: string; sub: string }[] }) {
  return (
    <div>
      {items.map((item, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            gap: '14px',
            padding: '10px 0',
            borderBottom: i < items.length - 1 ? '1px solid var(--border)' : 'none',
          }}
        >
          <div style={{ fontSize: '10px', fontFamily: "'Geist Mono', monospace", color: 'var(--muted2)', minWidth: '68px', paddingTop: '2px' }}>
            {item.year}
          </div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text)', marginBottom: '2px' }}>{item.title}</div>
            <div style={{ fontSize: '12px', color: 'var(--muted)' }}>{item.sub}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function AboutPage() {
  return (
    <div style={{ maxWidth: '820px', margin: '0 auto', padding: '48px 28px 80px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{ fontFamily: "'Instrument Serif', serif", fontSize: '40px', letterSpacing: '-0.02em', marginBottom: '6px' }}>
          À propos
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--muted)' }}>Parcours, formations et expériences.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>

        <div style={{ ...card, gridColumn: '1 / -1' }}>
          <div style={sectionLabel}>Formation</div>
          <Timeline items={formation} />
        </div>

        <div style={{ ...card, gridColumn: '1 / -1' }}>
          <div style={sectionLabel}>Expériences professionnelles</div>
          <Timeline items={experiences} />
        </div>

        <div style={card}>
          <div style={sectionLabel}>Langues</div>
          {langues.map((l, i) => (
            <div
              key={l.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '9px 0',
                borderBottom: i < langues.length - 1 ? '1px solid var(--border)' : 'none',
              }}
            >
              <span style={{ fontSize: '13px', color: 'var(--text)' }}>{l.name}</span>
              <span style={{ fontSize: '11px', color: 'var(--muted)', fontFamily: "'Geist Mono', monospace" }}>{l.level}</span>
            </div>
          ))}
        </div>

        <div style={card}>
          <div style={sectionLabel}>Associatif · Rotaract UIR</div>
          <Timeline items={asso} />
        </div>

      </div>
    </div>
  )
}
