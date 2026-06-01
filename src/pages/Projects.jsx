import { useEffect, useState } from 'react'
import Icon from '../components/Icon'
import { PROJECTS } from '../utils/constants'
import { useClayCardReveal } from '../hooks/useClayCardReveal'
import '../styles/pages/Projects.css'

function Projects() {
  useClayCardReveal('.projects .clay-card')
  const [fabHidden, setFabHidden] = useState(false)
  const [lastScroll, setLastScroll] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const current = window.pageYOffset
      if (current > lastScroll && current > 200) {
        setFabHidden(true)
      } else {
        setFabHidden(false)
      }
      setLastScroll(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [lastScroll])

  return (
    <div className="projects page-enter">
      <main className="projects__main page-container">
        <header className="projects__header">
          <h1 className="display-lg projects__title">作品展示</h1>
          <p className="body-lg projects__intro">
            深耕医疗信息化与 AI 医疗，以下是代表性产品实践
          </p>
        </header>

        <div className="projects__grid">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`clay-card projects__card projects__card--${project.span}`}
            >
              {project.span === 'featured' && (
                <>
                  <div className="projects__featured-content">
                    <div className="projects__tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag tag-chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="headline-lg">{project.title}</h3>
                    <p className="body-md">{project.desc}</p>
                    <span className="projects__accent-dot" aria-hidden="true" />
                  </div>
                  <div className="projects__media projects__media--featured">
                    <img src={project.image} alt={project.title} />
                  </div>
                </>
              )}

              {project.span === 'medium' && (
                <>
                  <div className="projects__media">
                    <img src={project.image} alt={project.title} />
                  </div>
                  <div className="projects__card-body">
                    <div className="projects__tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag tag-chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="headline-md">{project.title}</h3>
                    <p className="body-md">{project.desc}</p>
                  </div>
                </>
              )}

              {project.span === 'compact' && (
                <div className="projects__compact">
                  <div className={`projects__compact-icon ${project.iconClass}`}>
                    <Icon name={project.icon} size={28} />
                  </div>
                  <div>
                    <h3 className="headline-md">{project.title}</h3>
                    <p className="body-md">{project.desc}</p>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Projects
