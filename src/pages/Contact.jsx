import { useState } from 'react'
import Icon from '../components/Icon'
import { CONTACT_METHODS, IMAGES } from '../utils/constants'
import '../styles/pages/Contact.css'

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    window.setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="contact page-enter">
      <main className="contact__main page-container">
        <section className="contact__profile">
          <div className="contact__avatar-wrap">
            <div className="contact__avatar-halo" />
            <div className="contact__avatar clay-orb avatar-glow">
              <img src={IMAGES.avatar} alt="Cindy 头像" />
            </div>
          </div>

          <div className="contact__intro">
            <h1 className="display-lg">
              让我们开始
              <br />
              <span className="contact__accent">新的合作</span>
            </h1>
            <p className="body-lg">
              无论是项目咨询、技术交流还是简单的问候，我随时准备聆听您的想法。
            </p>
          </div>

          <div className="contact__orbs">
            {CONTACT_METHODS.map((method) => (
              <a
                key={method.label}
                href={
                  method.icon === 'mail'
                    ? `mailto:${method.value}`
                    : method.icon === 'call'
                      ? `tel:${method.value.replace(/\s/g, '')}`
                      : '#'
                }
                className="contact__orb-item"
                title={method.value}
              >
                <div className="contact__orb clay-orb">
                  <Icon name={method.icon} size={32} />
                </div>
                <span className="label-sm">{method.label}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="contact__form-section">
          <div className="clay-card clay-card--static contact__form-card">
            <div className="contact__form-glow" />
            <div className="contact__form-inner">
              <div>
                <h2 className="headline-lg">发送消息</h2>
                <p className="body-md">请填写下方表单，我会在 24 小时内回复您。</p>
              </div>

              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label className="label-sm">您的姓名</label>
                    <input
                      className="recessed-input"
                      type="text"
                      placeholder="如何称呼您？"
                      required
                    />
                  </div>
                  <div className="contact__field">
                    <label className="label-sm">联系邮箱</label>
                    <input
                      className="recessed-input"
                      type="email"
                      placeholder="example@mail.com"
                      required
                    />
                  </div>
                </div>

                <div className="contact__field">
                  <label className="label-sm">主题</label>
                  <select className="recessed-input" defaultValue="项目开发合作">
                    <option>项目开发合作</option>
                    <option>设计咨询</option>
                    <option>工作机会</option>
                    <option>其他事务</option>
                  </select>
                </div>

                <div className="contact__field">
                  <label className="label-sm">您的留言</label>
                  <textarea
                    className="recessed-input contact__textarea"
                    rows={5}
                    placeholder="描述您的想法或需求..."
                    required
                  />
                </div>

                <div className="contact__submit-wrap">
                  <button type="submit" className="clay-button-submit">
                    <span>{submitted ? '消息已发送！' : '发送消息'}</span>
                    <Icon name="send" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Contact
