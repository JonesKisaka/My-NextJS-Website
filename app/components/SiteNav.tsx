import Link from 'next/link'

export default function SiteNav({ active }: { active?: 'projects' }) {
  return (
    <nav>
      <div className="nav-inner">
        <Link href="/" className="brand">
          jones<span>.</span>kisaka
        </Link>
        <ul>
          <li>
            <Link href="/projects" className={active === 'projects' ? 'active' : undefined}>
              Projects
            </Link>
          </li>
          <li><Link href="/#skills">Skills</Link></li>
          <li><Link href="/#experience">Experience</Link></li>
          <li><Link href="/#writing">Writing</Link></li>
          <li><Link href="/#contact" className="nav-cta">Contact</Link></li>
        </ul>
      </div>
    </nav>
  )
}
