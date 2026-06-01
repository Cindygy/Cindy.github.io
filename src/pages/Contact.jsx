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
      <section className="contact__hero page-container">
        <h1 className="contact__hero-title display-lg">让我们开始新的合作</h1>
        <p className="contact__hero-sub body-lg">
          欢迎咨询医疗 AI 产品合作。无论是技术交流、项目合作还是职业机会，我都很乐意与您探讨。
        </p>
      </section>

      <main className="contact__main page-container">
        <aside className="contact__profile clay-card clay-card--static">
          <div className="contact__avatar-wrap">
            <div className="contact__avatar-ring contact__avatar-ring--outer" />
            <div className="contact__avatar-ring contact__avatar-ring--inner" />
            <div className="contact__avatar">
              <img src={IMAGES.avatar} alt="葛洋" />
            </div>
          </div>
          <h2 className="contact__name headline-lg">葛洋</h2>
          <p className="contact__role">高级 AI 产品经理</p>
          <div className="contact__quick">
            {CONTACT_METHODS.map((method) => (
              <a
                key={method.label}
                href={method.href}
                className="contact__quick-btn"
                title={method.label}
                aria-label={method.label}
              >
                <Icon name={method.icon} size={22} />
              </a>
            ))}
          </div>
        </aside>

        <section className="contact__form-section">
          <div className="clay-card clay-card--static contact__form-card">
            <h2 className="headline-lg">发送消息</h2>
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__form-row">
                <div className="contact__field">
                  <label className="label-sm">您的姓名</label>
                  <input
                    className="recessed-input"
                    type="text"
                    placeholder="输入您的姓名"
                    required
                  />
                </div>
                <div className="contact__field">
                  <label className="label-sm">电子邮箱</label>
                  <input
                    className="recessed-input"
                    type="email"
                    placeholder="email@example.com"
                    required
                  />
                </div>
              </div>

              <div className="contact__field">
                <label className="label-sm">合作主题</label>
                <select className="recessed-input" defaultValue="">
                  <option value="" disabled>
                    请选择一个主题
                  </option>
                  <option>医疗 AI 产品合作</option>
                  <option>技术交流</option>
                  <option>职业机会</option>
                  <option>其他</option>
                </select>
              </div>

              <div className="contact__field">
                <label className="label-sm">留言内容</label>
                <textarea
                  className="recessed-input contact__textarea"
                  rows={5}
                  placeholder="描述您的需求或想法..."
                  required
                />
              </div>

              <button type="submit" className="clay-button-submit contact__submit">
                <span>{submitted ? '消息已发送！' : '发送消息'}</span>
                <Icon name="send" />
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Contact
