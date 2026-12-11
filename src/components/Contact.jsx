import { PROFILE } from '../data'
import './Contact.css'

export default function Contact() {
  return (
    <>
      <figure className="footer-art reveal" aria-hidden="true">
        <picture>
          <source srcSet="/laputa-robot-still.webp" media="(prefers-reduced-motion: reduce)" />
          <img src="/laputa-robot.webp" alt="" width="540" height="216" loading="lazy" />
        </picture>
      </figure>

      <footer className="footer">
        <p className="footer__contact">
          Reach out to me <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        </p>
        <p className="footer__copyright">
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
      </footer>
    </>
  )
}
