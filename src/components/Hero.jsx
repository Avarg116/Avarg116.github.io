import { useEffect, useRef, useState } from 'react'
import { PROFILE, EDUCATION } from '../data'
import { Check, FileText, GraduationCap, Laptop, Mail } from 'lucide-react'
import { TbBrandGithub, TbBrandLinkedin } from 'react-icons/tb'
import './Hero.css'

export default function Hero() {
  const [copied, setCopied] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  const copyEmail = () => {
    navigator.clipboard
      ?.writeText(PROFILE.email)
      .then(() => {
        setCopied(true)
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setCopied(false), 2000)
      })
      .catch(() => {})
  }

  return (
    <section id="top" className="hero">
      <div className="hero__cover" aria-hidden="true">
        <img
          src={PROFILE.cover}
          srcSet={`${PROFILE.coverSmall} 1200w, ${PROFILE.cover} 2000w`}
          sizes="100vw"
          alt=""
        />
      </div>

      <div className="page">
        <figure className="photo-card reveal">
          <img src={PROFILE.photo} alt={`Portrait of ${PROFILE.name}`} width="160" height="160" />
        </figure>
        <h1 className="hero__title reveal">{PROFILE.name}</h1>
        <p className="hero__tagline reveal">{PROFILE.tagline}</p>
        <div className="hero__info reveal">
          <p className="hero__line">
            <Laptop size={16} strokeWidth={2} />
            <span>
              {PROFILE.role} · {PROFILE.city}
            </span>
          </p>
          <p className="hero__line">
            <GraduationCap size={16} strokeWidth={2} />
            <span>
              {EDUCATION.degree}, {EDUCATION.schoolFull} ({EDUCATION.year})
            </span>
          </p>
        </div>

        <div className="hero__links reveal">
          <a className="n-btn" href={PROFILE.github} target="_blank" rel="noreferrer">
            <TbBrandGithub size={16} /> GitHub
          </a>
          <a className="n-btn" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            <TbBrandLinkedin size={16} /> LinkedIn
          </a>
          <a
            className="n-btn"
            href={`mailto:${PROFILE.email}`}
            onClick={copyEmail}
            title={PROFILE.email}
            aria-label={`Email ${PROFILE.email}`}
          >
            {copied ? (
              <>
                <Check size={16} strokeWidth={2} /> Copied!
              </>
            ) : (
              <>
                <Mail size={16} strokeWidth={2} /> Email
              </>
            )}
          </a>
          <span className="sr-only" aria-live="polite">
            {copied ? 'Email address copied to clipboard' : ''}
          </span>
          <a className="n-btn" href={PROFILE.resume} target="_blank" rel="noreferrer">
            <FileText size={16} strokeWidth={2} /> Resume
          </a>
        </div>
      </div>
    </section>
  )
}
