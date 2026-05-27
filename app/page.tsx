import Link from 'next/link'
import { projects } from '@/data/projects'

const skills = {
  core: ['Python', 'SQL', 'LangGraph', 'ChromaDB', 'Ollama', 'FastAPI'],
  data: ['Apache Spark', 'Hadoop · HDFS', 'Dremio', 'Cloudera', 'Langfuse', 'n8n'],
  ml: ['Scikit-learn', 'TensorFlow', 'MongoDB', 'Neo4j', 'Power BI'],
  cloud: ['SAP UI5', 'SAP RAP', 'Azure', 'Google Cloud'],
}

const metrics = [
  { value: '845', label: 'documents indexés' },
  { value: '29/30', label: 'accuracy test' },
  { value: '12+', label: 'sources données' },
  { value: '100%', label: 'on-premise' },
]

const featured = projects.find((p) => p.featured)!

export default function Home() {
  return (
    <div style={{ maxWidth: '820px', margin: '0 auto', padding: '56px 28px 80px' }}>
      <div style={{ fontSize: '11px', fontFamily: "'Geist Mono', monospace", color: 'var(--muted)', letterSpacing: '0.06em', marginBottom: '20px' }}>
        UIR × inwi · Casablanca, Maroc · 2025
      </div>
      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(48px, 8vw, 72px)', lineHeight: '0.95', letterSpacing: '-0.02em', color: 'var(--text)', marginBottom: '24px' }}>
        Big Data<br />& <em style={{ fontStyle: 'italic', color: 'var(--muted)' }}>AI Engineer.</em>
      </h1>
      <p style={{ fontSize: '15px', color: 'var(--muted)', lineHeight: '1.75', maxWidth: '440px', marginBottom: '32px' }}>
        Ingénieur spécialisé en data engineering, systèmes agentiques et traitement de données à grande échelle. Actuellement en PFE chez{' '}
        <span style={{ color: 'var(--accent)', borderBottom: '1px solid currentColor' }}>inwi</span>{' '}
        — premier projet Agent IA on-premise de l&apos;entreprise.
      </p>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '64px' }}>
        <Link href="/projects" style={{ fontSize: '13px', fontWeight: 500, color: '#fff', background: 'var(--text)', padding: '9px 22px', borderRadius: '6px', textDecoration: 'none' }}>
          Voir les projets
        </Link>
        <Link href="/contact" style={{ fontSize: '13px', color: 'var(--muted)', background: 'var(--card)', padding: '9px 22px', borderRadius: '6px', textDecoration: 'none', border: '1px solid var(--border)' }}>
          Me contacter
        </Link>
        <a href="/cv_houssam%20(3)%20(1).pdf" download="CV_Houssam_Najah.pdf" style={{ fontSize: '13px', color: 'var(--muted)', background: 'var(--card)', padding: '9px 22px', borderRadius: '6px', textDecoration: 'none', border: '1px solid var(--border)' }}>
          Télécharger CV
        </a>
      </div>

      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '28px', marginBottom: '48px' }}>
        <div style={{ fontSize: '11px', fontFamily: "'Geist Mono', monospace", color: 'var(--muted2)', letterSpacing: '0.08em', marginBottom: '16px' }}>
          Métriques · Hyperion Agent
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'var(--border)', border: '1px solid var(--border)', borderRadius: '10px', overflow: 'hidden' }}>
          {metrics.map((m) => (
            <div key={m.label} style={{ background: 'var(--card)', padding: '18px 20px' }}>
              <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: '32px', color: 'var(--accent)', lineHeight: 1 }}>{m.value}</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '4px', fontFamily: "'Geist Mono', monospace", lineHeight: '1.4' }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '28px', marginBottom: '48px' }}>
        <div style={{ fontSize: '11px', fontFamily: "'Geist Mono', monospace", color: 'var(--muted2)', letterSpacing: '0.08em', marginBottom: '16px' }}>Compétences</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {skills.core.map((s) => (
            <span key={s} style={{ fontSize: '12px', fontFamily: "'Geist Mono', monospace", color: 'var(--accent)', border: '1px solid rgba(45,90,61,0.3)', background: 'var(--accent-light)', padding: '5px 12px', borderRadius: '20px' }}>{s}</span>
          ))}
          {[...skills.data, ...skills.ml, ...skills.cloud].map((s) => (
            <span key={s} style={{ fontSize: '12px', fontFamily: "'Geist Mono', monospace", color: 'var(--muted)', border: '1px solid var(--border)', background: 'var(--card)', padding: '5px 12px', borderRadius: '20px' }}>{s}</span>
          ))}
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '28px' }}>
        <div style={{ fontSize: '11px', fontFamily: "'Geist Mono', monospace", color: 'var(--muted2)', letterSpacing: '0.08em', marginBottom: '16px' }}>Projet vedette</div>
        <Link href="/projects" style={{ display: 'block', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '28px', textDecoration: 'none' }}>
          <div style={{ fontSize: '10px', fontFamily: "'Geist Mono', monospace", color: 'var(--accent)', background: 'var(--accent-light)', padding: '3px 10px', borderRadius: '3px', display: 'inline-block', marginBottom: '14px' }}>PFE · inwi · 2025</div>
          <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: '26px', letterSpacing: '-0.01em', color: 'var(--text)', marginBottom: '10px' }}>{featured.title}</div>
          <div style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: '1.7', marginBottom: '18px' }}>{featured.description}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
            {featured.highlightTags?.map((t) => (
              <span key={t} style={{ fontSize: '11px', fontFamily: "'Geist Mono', monospace", color: 'var(--accent)', border: '1px solid rgba(45,90,61,0.25)', background: 'var(--accent-light)', padding: '3px 9px', borderRadius: '3px' }}>{t}</span>
            ))}
            {featured.tags.map((t) => (
              <span key={t} style={{ fontSize: '11px', fontFamily: "'Geist Mono', monospace", color: 'var(--muted)', border: '1px solid var(--border)', padding: '3px 9px', borderRadius: '3px' }}>{t}</span>
            ))}
          </div>
        </Link>
      </div>
    </div>
  )
}
