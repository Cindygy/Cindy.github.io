import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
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
          <h1 className="display-lg">
            Selected <span className="text-gradient-pink">Works</span>
          </h1>
          <p className="body-lg projects__intro">
            融合前沿科技与人文关怀，探索 AI 驱动下的数字化产品体验边界。以下是我在医疗、工业与跨模态交互领域的深度实践。
          </p>
        </header>

        <div className="projects__grid">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`clay-card projects__card projects__card--${project.span}`}
            >
              <div className="projects__card-body">
                <div className="projects__tags">
                  {project.tags.map((tag) => (
                    <span key={tag.label} className={`tag ${tag.className}`}>
                      {tag.label}
                    </span>
                  ))}
                </div>
                <h3 className={project.span === 'large' ? 'headline-xl' : 'headline-md'}>
                  {project.title}
                </h3>
                {project.desc && <p className={project.span === 'large' ? 'body-lg' : 'body-md'}>{project.desc}</p>}
              </div>

              {project.image && (
                <div
                  className={`projects__media ${
                    project.span === 'square' ? 'projects__media--square' : ''
                  }`}
                >
                  <img src={project.image} alt={project.title} />
                </div>
              )}

              {project.icon && project.span === 'compact' && (
                <div className="projects__icon-panel">
                  <Icon name={project.icon} size={96} className="projects__icon-large" />
                </div>
              )}

              {project.icon && project.span === 'mobile' && (
                <div className="projects__phone">
                  <div className="projects__phone-inner">
                    <div className="projects__phone-mic">
                      <Icon name={project.icon} size={40} className="projects__mic-icon" />
                    </div>
                  </div>
                </div>
              )}

              {project.span === 'mobile' && (
                <Icon name="arrow_outward" className="projects__arrow" size={28} />
              )}
            </article>
          ))}
        </div>
      </main>

      <Link
        to="/contact"
        className={`contact-fab${fabHidden ? ' contact-fab--hidden' : ''}`}
        aria-label="联系我"
      >
        <Icon name="mail" size={32} />
      </Link>
    </div>
  )
}

export default Projects
