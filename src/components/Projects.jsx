import { TbBrandGithub } from 'react-icons/tb'
import { PROJECTS } from '../data'
import Block from './Block'
import ProjectCover from './ProjectCover'
import './Projects.css'

export default function Projects() {
  return (
    <Block id="projects" title="Projects">
      <div className="gallery">
        {PROJECTS.map((p) => (
          <article className="pcard reveal" key={p.title}>
            <ProjectCover project={p} />
            <div className="pcard__body">
              <h3 className="pcard__title">{p.title}</h3>
              <p className="pcard__summary">{p.description}</p>
              <div className="pcard__tags">
                {p.stack.map((tech) => (
                  <span className="tag" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
              <a
                className="n-btn pcard__link"
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                aria-label={`${p.title} code on GitHub`}
              >
                <TbBrandGithub /> Code
              </a>
            </div>
          </article>
        ))}
      </div>
    </Block>
  )
}
