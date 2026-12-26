import { ContactSection } from "../../assets/styles"

const Contact = () => {
  return (
    <ContactSection id="contact">
      <div className="contact-card">
        <span className="contact-ring" aria-hidden="true" />
        <span className="contact-dot" aria-hidden="true" />

        <p className="contact-eyebrow">Let&rsquo;s talk</p>
        <h2>Hiring, collaborating or inviting me to speak?</h2>
        <p className="contact-text">
          I&rsquo;m always glad to hear about research collaborations, roles and speaking
          invitations. Email is the quickest way to reach me.
        </p>

        <div className="contact-actions">
          <a className="contact-btn contact-btn-solid" href="mailto:adebesinaramide@gmail.com">
            Email me <span aria-hidden="true">→</span>
          </a>
          <a
            className="contact-btn contact-btn-ghost"
            href="https://www.linkedin.com/in/aramide-adebesin/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect on LinkedIn
          </a>
          <a
            className="contact-btn contact-btn-ghost"
            href="https://drive.google.com/file/d/1zfo1qMiF0SwVEHC4IYKH-d2EmVARPGu3/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            View my CV
          </a>
        </div>

        <p className="contact-email">adebesinaramide@gmail.com</p>
      </div>
    </ContactSection>
  )
}

export default Contact