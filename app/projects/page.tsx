'use client'

import { useState } from 'react'
import Link from 'next/link'
import { projects, categories } from '@/data/projects'
import ProjectCard from '@/components/ProjectCard'

export default function ProjectsPage() {
  const [active, setActive] = useState('all')

  const filtered = active === 'all' ? projects : projects.filter((p) => p.category === active)

  return (
    <div style={{ maxWidth: '820px', margin: '0 auto', padding: '48px 28px 80px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h2
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: '40px',
            letterSpacing: '-0.02em',
            marginBottom: '6px',
          }}
        >
          Projets
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--muted)' }}>
          Académiques, professionnels et personnels.
        </p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '24px' }}>
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActive(cat.key)}
            style={{
              fontSize: '12px',
              padding: '4px 13px',
              borderRadius: '4px',
              border: '1px solid var(--border)',
              background: active === cat.key ? 'var(--text)' : 'none',
              color: active === cat.key ? '#fff' : 'var(--muted)',
              cursor: 'pointer',
              fontFamily: "'Geist', sans-serif",
              transition: 'all 0.12s',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '10px',
        }}
      >
        {filtered.map((project, i) => {
          const isFirst = i === 0 && active === 'all'
          return (
            <Link key={project.id} href={`/projects/${project.id}`} style={{ textDecoration: 'none', gridColumn: isFirst ? '1 / -1' : undefined }}>
              <ProjectCard project={project} span2={isFirst} />
            </Link>
          )
        })}
      </div>
    </div>
  )
}
