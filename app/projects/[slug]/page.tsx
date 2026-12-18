import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SiteNav from '../../components/SiteNav'
import ArchDiagram from '../../components/ArchDiagram'
import ProjectCover from '../../components/ProjectCover'
import ProjectLinks from '../../components/ProjectLinks'
import { getProject, projects } from '../data'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug)
  if (!p) return {}
  return { title: `${p.title} — Jones Kisaka`, description: p.summary }
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug)
  if (!p) notFound()

  const index = projects.indexOf(p)
  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  return (
    <>
      <SiteNav active="projects" />

      <section className="pd">
        <div className="section-inner">
          <Link href={`/projects#${p.slug}`} className="pd-back">← All projects</Link>

          <header className="pd-head">
            <div className="pcard-meta">
              <span>{p.kind}</span>
              {p.org && <><span className="org-sep">/</span><span>{p.org.name}</span></>}
              {p.org?.tag && <span className={`org-tag ${p.org.tag.tone}`}>{p.org.tag.label}</span>}
              <span className={`project-status status-${p.status.tone}`}>{p.status.label}</span>
            </div>
            <h1>{p.title}</h1>
            <p className="pd-lead">{p.overview}</p>
            {p.links.length > 0 && (
              <div className="pd-links">
                <ProjectLinks links={p.links} />
              </div>
            )}
          </header>

          <div className="pd-hero">
            <ProjectCover cover={p.cover} priority sizes="(max-width: 960px) 100vw, 900px" />
          </div>

          <div className="pd-layout">
            <article className="pd-body">
              {p.diagram && (
                <figure className="pd-figure">
                  <div className="cover cover--diagram">
                    <ArchDiagram name={p.diagram} />
                  </div>
                  <figcaption>Architecture overview</figcaption>
                </figure>
              )}
              {p.body}
            </article>

            <aside className="pd-aside">
              <h2>Stack</h2>
              <div className="tech-tags">
                {p.tags.map((t) => <span className="tech-tag" key={t}>{t}</span>)}
              </div>
            </aside>
          </div>

          {p.gallery && p.gallery.length > 0 && (
            <div className="pd-gallery-wrap">
              <h2>Gallery</h2>
              <div className="pd-gallery">
                {p.gallery.map((img) => (
                  <figure key={img.src}>
                    <a href={img.src} target="_blank" rel="noopener noreferrer" className="pd-gallery-img">
                      <Image src={img.src} alt={img.alt} fill sizes="(max-width: 700px) 100vw, 300px" className="cover-img" />
                    </a>
                    <figcaption>{img.alt}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          <div className="pd-pager" role="navigation" aria-label="More projects">
            <Link href={`/projects/${prev.slug}`}>
              <span>← Previous</span>
              <strong>{prev.title}</strong>
            </Link>
            <Link href={`/projects/${next.slug}`} className="pd-pager-next">
              <span>Next →</span>
              <strong>{next.title}</strong>
            </Link>
          </div>
        </div>
      </section>

      <footer>
        <p>&copy; 2026 Jones Kisaka — Built with Next.js.</p>
      </footer>
    </>
  )
}
