import { Bus } from 'lucide-react'

export default function ProjectCover({ project }) {
  // the bus tracker doesn't have a screenshot yet
  if (!project.image) {
    return (
      <div className="pcard__cover pcard__cover--placeholder" aria-hidden="true">
        <Bus size={40} strokeWidth={1.6} />
      </div>
    )
  }

  return (
    <div className="pcard__cover">
      <img className="img--light" src={project.image} alt={project.imageAlt} loading="lazy" />
      <img className="img--dark" src={project.imageDark} alt={project.imageAlt} loading="lazy" />
    </div>
  )
}
