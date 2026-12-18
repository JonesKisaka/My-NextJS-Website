import type { Metadata } from 'next'
import Link from 'next/link'
import SiteNav from '../components/SiteNav'
import ProjectCover from '../components/ProjectCover'
import ProjectLinks from '../components/ProjectLinks'
import RevealOnScroll from '../components/RevealOnScroll'
import { GROUPS, projects, type Project } from './data'

export const metadata: Metadata = {
  title: 'Projects — Jones Kisaka',
  description: 'Web platform, CI/CD, GitOps and infrastructure-as-code work, plus Linux driver bring-up, RTOS firmware and hardware.',
}

const MAX_TAGS = 5

export default function ProjectsPage() {
  return (
    <>
      <SiteNav active="projects" />
      <RevealOnScroll />

      <section id="projects">
        <div className="section-inner section-inner--wide">
          <div className="section-label">{'// Featured Work'}</div>
          <h2 className="section-title">Projects</h2>
          <p className="projects-intro">
            Two tracks of work. On the software side: a production web platform for LyfeyTech and
            the CI/CD, GitOps and infrastructure-as-code that ships it. On the systems side:
            Linux device-driver bring-up, RISC-V gateways, RTOS firmware and protocol decoding.
            Each project has its own page with the full technical breakdown.
          </p>

          <div className="group-jump">
            <a href="#software">Software &amp; DevOps</a>
            <a href="#embedded">Embedded &amp; Systems</a>
          </div>

          {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((group) => (
            <div className="project-group" id={group} key={group}>
              <div className="project-group-head">
                <h3>{GROUPS[group].title}</h3>
                <span>{GROUPS[group].meta}</span>
              </div>
              <div className="pgrid">
                {projects
                  .filter((p) => p.group === group)
                  .map((p, i) => (
                    <ProjectCard key={p.slug} project={p} priority={group === 'software' && i < 2} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <p>&copy; 2026 Jones Kisaka — Built with Next.js.</p>
      </footer>
    </>
  )
}

function ProjectCard({ project: p, priority }: { project: Project; priority: boolean }) {
  const href = `/projects/${p.slug}`
  const extra = p.tags.length - MAX_TAGS
  return (
    <article className={p.featured ? 'pcard pcard--featured reveal' : 'pcard reveal'} id={p.slug}>
      <Link href={href} className="pcard-cover" tabIndex={-1} aria-hidden="true">
        <ProjectCover cover={p.cover} priority={priority} sizes={p.featured ? '(max-width: 900px) 100vw, 640px' : '(max-width: 760px) 100vw, 540px'} />
      </Link>
      <div className="pcard-body">
        <div className="pcard-meta">
          <span>{p.kind}</span>
          {p.org && <><span className="org-sep">/</span><span>{p.org.name}</span></>}
          <span className={`project-status status-${p.status.tone}`}>{p.status.label}</span>
        </div>
        <h3><Link href={href}>{p.title}</Link></h3>
        <p>{p.summary}</p>
        <div className="tech-tags">
          {p.tags.slice(0, MAX_TAGS).map((t) => <span className="tech-tag" key={t}>{t}</span>)}
          {extra > 0 && <span className="tech-tag tech-tag--more">+{extra}</span>}
        </div>
        <div className="card-links">
          <Link href={href} className="card-link-btn card-link-btn--primary">
            <span>Details</span><span aria-hidden="true">→</span>
          </Link>
          <ProjectLinks links={p.links} />
        </div>
      </div>
    </article>
  )
}
