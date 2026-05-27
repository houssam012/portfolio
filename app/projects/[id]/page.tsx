import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/data/projects'

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)
  if (!project) return notFound()

  const description = project.longDescription || project.description

  return (
    <div style={{ maxWidth: '820px', margin: '0 auto', padding: '48px 28px 80px' }}>
      <div style={{ marginBottom: '18px' }}>
        <Link href="/projects" style={{ fontSize: '13px', color: 'var(--muted)', textDecoration: 'none' }}>← Retour aux projets</Link>
      </div>

      <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: '32px', marginBottom: '10px' }}>{project.title}</h1>

      <div style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: '1.7', marginBottom: '18px' }}>
        {description.split('\n\n').map((para, i) => (
          <p key={i} style={{ marginBottom: '12px' }}>{para}</p>
        ))}
      </div>

      {project.mediaType === 'video' && project.mediaUrls && project.mediaUrls.map((url, i) => (
        <div key={i} style={{ marginBottom: '18px' }}>
          <video controls style={{ width: '100%', borderRadius: '8px' }}>
            <source src={url} />
            Votre navigateur ne supporte pas la lecture vidéo.
          </video>
        </div>
      ))}

      {project.mediaType === 'image' && project.mediaUrls && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: project.mediaUrls.length > 1 ? '1fr 1fr' : '1fr',
          gap: '10px',
          marginBottom: '24px',
        }}>
          {project.mediaUrls.map((url, i) => (
            <img key={i} src={url} style={{ width: '100%', borderRadius: '8px', display: 'block' }} alt={`${project.title} ${i + 1}`} />
          ))}
        </div>
      )}

      <div style={{ fontSize: '11px', color: 'var(--muted2)', marginTop: '8px' }}>{project.date} · {project.context}</div>
    </div>
  )
}
