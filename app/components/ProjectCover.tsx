import Image from 'next/image'
import ArchDiagram from './ArchDiagram'
import type { ProjectCover as Cover } from '../projects/data'

export default function ProjectCover({ cover, priority, sizes }: { cover: Cover; priority?: boolean; sizes: string }) {
  if (cover.kind === 'diagram') {
    return (
      <div className="cover cover--diagram">
        <ArchDiagram name={cover.diagram} />
      </div>
    )
  }

  if (cover.kind === 'screenshot') {
    return (
      <div className="cover cover--screenshot">
        <Image src={cover.image.src} alt={cover.image.alt} fill priority={priority} sizes={sizes} className="cover-img" />
      </div>
    )
  }

  return (
    <div className="cover cover--photos">
      {cover.images.slice(0, 2).map((img) => (
        <div className="cover-photo" key={img.src}>
          <Image src={img.src} alt={img.alt} fill priority={priority} sizes={sizes} className="cover-img" />
        </div>
      ))}
    </div>
  )
}
