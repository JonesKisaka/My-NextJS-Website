import { GitHubIcon, GlobeIcon, LinkedInIcon, MediumIcon } from './Icons'
import type { ProjectLink } from '../projects/data'

const ICONS = { site: GlobeIcon, github: GitHubIcon, linkedin: LinkedInIcon, medium: MediumIcon }

export default function ProjectLinks({ links }: { links: ProjectLink[] }) {
  return (
    <>
      {links.map((link) => {
        if (link.kind === 'private') {
          return (
            <span key={link.label} className="card-private">
              <GitHubIcon />
              <span>{link.label}</span>
            </span>
          )
        }
        const Icon = ICONS[link.kind]
        return (
          <a key={link.href} href={link.href} className="card-link-btn" target="_blank" rel="noopener noreferrer">
            <Icon />
            <span>{link.label}</span>
          </a>
        )
      })}
    </>
  )
}
