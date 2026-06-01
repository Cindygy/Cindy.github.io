import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import {
  HOME_PROJECTS,
  IMAGES,
  STRENGTHS,
  WORK_EXPERIENCE,
} from '../utils/constants'
import { useClayCardReveal } from '../hooks/useClayCardReveal'
import '../styles/pages/Home.css'

function Home() {
  useClayCardReveal('.home .clay-card')

  return (
    <div className="home page-enter">
      <section className="home-hero page-container">
        <div className="home-hero__blob home-hero__blob--1 floating" />
        <div
          className="home-hero__blob home-hero__blob--2 floating"
          style={{ animationDelay: '-2s' }}
        />

        <div className="home-hero__grid">
          <div className="home-hero__text">
            <h1 className="home-hero__name">葛洋</h1>
            <p className="home-hero__title">高级 AI 产品经理 · 工信部职业能力认证</p>
            <p className="home-hero__subtitle body-md">
              12 年医疗信息化 + AI 医疗复合背景 · 北京理工大学生物医学工程本硕
            </p>
            <div className="home-hero__actions">
              <Link to="/projects" className="clay-button-primary">
                查看作品
                <Icon name="arrow_forward" size={20} />
              </Link>
              <Link to="/contact" className="clay-button-outline">
                联系我
              </Link>
            </div>
          </div>

          <div className="home-hero__visual">
            <div className="home-hero__ring home-hero__ring--outer" />
            <div className="home-hero__ring home-hero__ring--inner" />
            <div className="home-hero__avatar">
              <img src={IMAGES.avatar} alt="葛洋" />
            </div>
            <span className="home-hero__dot home-hero__dot--1" />
            <span className="home-hero__dot home-hero__dot--2" />
            <span className="home-hero__dot home-hero__dot--3" />
          </div>
        </div>
      </section>

      <section className="home-section page-container">
        <h2 className="home-section__title headline-lg">个人优势</h2>
        <div className="home-strengths">
          {STRENGTHS.map((item) => (
            <article key={item.title} className="clay-card home-strengths__card">
              <div className="home-strengths__icon">
                <Icon name={item.icon} filled size={32} />
              </div>
              <h3 className="headline-md">{item.title}</h3>
              <p className="body-md">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section page-container">
        <h2 className="home-section__title headline-lg">工作履历</h2>
        <p className="home-section__subtitle body-md">
          深耕医疗信息化多年，在多家头部医疗科技企业担任核心产品负责人。
        </p>
        <div className="home-timeline">
          <div className="home-timeline__track" aria-hidden="true">
            <div className="home-timeline__track-line" />
          </div>
          <div className="home-timeline__items">
            {WORK_EXPERIENCE.map((job) => (
              <div key={job.period} className="home-timeline__item">
                <span
                  className={`home-timeline__dot home-timeline__dot--${job.highlight}`}
                  aria-hidden="true"
                />
                <time className="home-timeline__period label-sm">{job.period}</time>
                <p className="home-timeline__company body-md">{job.company}</p>
                <div className={`home-timeline__card home-timeline__card--${job.highlight}`}>
                  <h4 className="headline-md">{job.role}</h4>
                  <p className="body-md">{job.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section page-container">
        <h2 className="home-section__title headline-lg">核心作品展示</h2>
        <p className="home-section__subtitle body-md">
          从实验室走向手术室，让 AI 真正赋能临床决策与精准治疗。
        </p>
        <Link to="/projects" className="home-projects__all">
          查看全部作品
          <Icon name="arrow_forward" size={18} />
        </Link>
        <div className="home-projects">
          {HOME_PROJECTS.map((project) => (
            <article key={project.id} className="clay-card home-projects__card">
              <div className="home-projects__media">
                <img src={project.image} alt={project.title} />
                <span className={`home-projects__badge ${project.badgeClass}`}>
                  {project.badge}
                </span>
              </div>
              <div className="home-projects__body">
                <h3 className="headline-md">{project.title}</h3>
                <p className="body-md">{project.desc}</p>
                <div className="home-projects__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="home-projects__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
