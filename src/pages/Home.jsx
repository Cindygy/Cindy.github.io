import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import { IMAGES, SKILLS } from '../utils/constants'
import { useClayCardReveal } from '../hooks/useClayCardReveal'
import '../styles/pages/Home.css'

function Home() {
  useClayCardReveal('.home .clay-card')

  return (
    <div className="home page-enter">
      <section className="home-hero">
        <div className="home-hero__blob home-hero__blob--1 floating" />
        <div
          className="home-hero__blob home-hero__blob--2 floating"
          style={{ animationDelay: '-2s' }}
        />
        <div
          className="home-hero__blob home-hero__blob--3 floating"
          style={{ animationDelay: '-4s' }}
        />

        <div className="home-hero__content">
          <h1 className="display-lg text-gradient-hero">HI THIS IS CINDY</h1>
          <p className="headline-md home-hero__subtitle">
            跨界生物医学工程与 AI 医疗，深耕医疗信息化 12 年，致力于用科技重塑生命健康。
          </p>
          <div className="home-hero__actions">
            <Link to="/contact" className="clay-button-primary">
              Contact Me
            </Link>
            <Link to="/projects" className="clay-button-secondary">
              View Works
            </Link>
          </div>
        </div>
      </section>

      <section className="home-bento page-container">
        <div className="home-bento__grid">
          <article className="clay-card home-bento__card home-bento__card--large">
            <div className="home-bento__glow" />
            <div className="home-bento__card-inner">
              <span className="badge-pill">AI Medical Expert</span>
              <h2 className="headline-xl">4 年 AI 医疗先锋探索</h2>
              <p className="body-lg">
                在人工智能与医疗场景的深度融合中，我主导了多项智慧医疗解决方案的落地，涵盖医学影像辅助诊断与临床决策支持系统（CDSS）。
              </p>
              <Link to="/projects" className="home-bento__link">
                <span>了解更多 AI 案例</span>
                <Icon name="arrow_forward" />
              </Link>
            </div>
          </article>

          <article className="clay-card home-bento__card home-bento__card--stat">
            <div className="home-bento__icon-wrap clay-card clay-card--static">
              <Icon name="medical_information" filled size={48} className="home-bento__icon" />
            </div>
            <h3 className="headline-lg">8 年</h3>
            <p className="body-md">
              深厚医疗信息化背景
              <br />
              从核心业务系统到全院级集成
            </p>
          </article>

          <article className="clay-card home-bento__card home-bento__card--edu">
            <div>
              <h3 className="headline-md home-bento__edu-label">学术根基</h3>
              <p className="headline-lg">北京理工大学</p>
              <p className="body-md">生物医学工程 · 本科 & 硕士</p>
            </div>
            <div className="home-bento__progress">
              <div className="home-bento__progress-fill" />
            </div>
          </article>

          <article className="clay-card home-bento__card home-bento__card--skills">
            <h3 className="headline-md">核心领域</h3>
            <div className="home-bento__pills">
              {SKILLS.map((skill) => (
                <span key={skill} className="home-bento__pill clay-card clay-card--static">
                  {skill}
                </span>
              ))}
            </div>
          </article>

          <article className="clay-card home-bento__card home-bento__card--visual">
            <img src={IMAGES.homeVisual} alt="智慧医疗与 AI 科技视觉" />
            <div className="home-bento__visual-overlay">
              <p className="headline-md">
                智慧科技
                <br />
                守护健康
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}

export default Home
