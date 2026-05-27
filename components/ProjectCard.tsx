'use client'

import { Project } from '@/data/projects'
import { GitBranch, ExternalLink } from 'lucide-react'

type Props = {
  project: Project
  span2?: boolean
}

export default function ProjectCard({ project, span2 }: Props) {
  return (
    <div
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: '10px',
        padding: '22px',
        transition: 'border-color 0.15s',
        display: 'flex',
        flexDirection: 'column',
        gap: '0',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement
        el.style.borderColor = 'var(--border2)'
        const hint = el.querySelector<HTMLElement>('[data-hint]')
        if (hint) hint.style.opacity = '1'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement
        el.style.borderColor = 'var(--border)'
        const hint = el.querySelector<HTMLElement>('[data-hint]')
        if (hint) hint.style.opacity = '0'
      }}
    >
      {/* Eyebrow */}
      <div
        style={{
          fontSize: '10px',
          fontFamily: "'Geist Mono', monospace",
          color: 'var(--muted2)',
          letterSpacing: '0.06em',
          marginBottom: '8px',
        }}
      >
        {project.categoryLabel}
      </div>

      {/* Title */}
      <div
        style={{
          fontFamily: "'Instrument Serif', serif",
          fontSize: span2 ? '22px' : '20px',
          letterSpacing: '-0.01em',
          color: 'var(--text)',
          marginBottom: '10px',
        }}
      >
        {project.title}
      </div>

      {/* Description */}
      <div
        style={{
          fontSize: '12px',
          color: 'var(--muted)',
          lineHeight: '1.75',
          marginBottom: '14px',
          flex: 1,
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {project.description}
      </div>

      {/* Metrics */}
      {project.metrics && (
        <div
          style={{
            display: 'flex',
            gap: '16px',
            marginBottom: '14px',
            flexWrap: 'wrap',
          }}
        >
          {project.metrics.map((m) => (
            <div
              key={m.label}
              style={{ fontSize: '11px', fontFamily: "'Geist Mono', monospace" }}
            >
              <span style={{ color: 'var(--accent)', fontWeight: 500 }}>
                {m.value}{' '}
              </span>
              <span style={{ color: 'var(--muted)' }}>{m.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Tags */}
      <div
        style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '14px' }}
      >
        {project.highlightTags?.map((t) => (
          <span
            key={t}
            style={{
              fontSize: '10px',
              fontFamily: "'Geist Mono', monospace",
              color: 'var(--accent)',
              border: '1px solid rgba(45,90,61,0.3)',
              background: 'var(--accent-light)',
              padding: '2px 7px',
              borderRadius: '3px',
            }}
          >
            {t}
          </span>
        ))}
        {project.tags.map((t) => (
          <span
            key={t}
            style={{
              fontSize: '10px',
              fontFamily: "'Geist Mono', monospace",
              color: 'var(--muted)',
              border: '1px solid var(--border)',
              padding: '2px 7px',
              borderRadius: '3px',
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div style={{ display: 'flex', gap: '6px', marginBottom: '10px' }}>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '11px',
              color: 'var(--muted)',
              border: '1px solid var(--border)',
              padding: '3px 10px',
              borderRadius: '4px',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontFamily: "'Geist Mono', monospace",
              transition: 'all 0.12s',
            }}
          >
            <GitBranch size={12} /> GitHub
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '11px',
              color: 'var(--muted)',
              border: '1px solid var(--border)',
              padding: '3px 10px',
              borderRadius: '4px',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontFamily: "'Geist Mono', monospace",
            }}
          >
            <ExternalLink size={12} /> Démo
          </a>
        )}
      </div>

      {/* Date */}
      <div
        style={{
          fontSize: '10px',
          color: 'var(--muted2)',
          fontFamily: "'Geist Mono', monospace",
        }}
      >
        {project.date} · {project.context}
      </div>

      {/* Click hint */}
      <div
        data-hint
        style={{
          marginTop: '12px',
          fontSize: '11px',
          color: 'var(--accent)',
          fontFamily: "'Geist Mono', monospace",
          opacity: 0,
          transition: 'opacity 0.15s',
        }}
      >
        Voir le projet →
      </div>
    </div>
  )
}
