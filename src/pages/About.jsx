import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import { TIMELINE, SKILLS } from '../utils/constants'
import { useClayCardReveal } from '../hooks/useClayCardReveal'
import '../styles/pages/About.css'

function About() {
  useClayCardReveal('.about .clay-card')

  return (
    <div className="about page-enter">
      <main className="about__main page-container">
        <header className="about__header">
          <h1 className="display-lg">
            About <span className="text-gradient-pink">Me</span>
          </h1>
          <p className="body-lg about__intro">
            北京理工大学生物医学工程本硕背景，2013 年起深耕医疗信息化与 AI 医疗，专注 toB
            临床方向与跨模态、跨 AI 技术栈产品研发。
          </p>
        </header>

        <div className="about__layout">
          <section className="about__timeline">
            {TIMELINE.map((item) => (
              <article key={item.year} className="clay-card about__timeline-item">
                <span className="about__year label-sm">{item.year}</span>
                <h2 className="headline-md">{item.title}</h2>
                <p className="body-md">{item.desc}</p>
              </article>
            ))}
          </section>

          <aside className="about__aside">
            <div className="clay-card clay-card--static about__skills-card">
              <h3 className="headline-md">核心领域</h3>
              <div className="about__pills">
                {SKILLS.map((skill) => (
                  <span key={skill} className="about__pill">
                    {skill}
                  </span>
                ))}
              </div>
              <Link to="/projects" className="about__cta">
                <span>查看作品</span>
                <Icon name="arrow_forward" />
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default About
