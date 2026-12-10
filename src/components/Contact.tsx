'use client'
import { useState } from 'react'

export default function Contact() {
  const [hovered, setHovered] = useState(false)

  return (
    <section id="contact" className="section section--l contact">
      <div className="container">
        <h2 className="contact__head">On en parle ?</h2>
        <p className="lead">Contenu, marque, site web : un projet en tête ?</p>

        <div className="contact__mail">
          <a
            href="mailto:sacha.alips@gmail.com"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            className="contact__link"
          >
            sacha.alips@gmail.com
          </a>
          <svg className={`contact__underline${hovered ? ' is-on' : ''}`} viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true">
            <path d="M 2 6 C 60 3, 150 9, 240 5 C 320 2, 375 8, 398 6" pathLength={1} />
          </svg>
        </div>

        <a
          href="https://www.linkedin.com/in/sacha-alips-a50593294/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          LinkedIn
        </a>
      </div>
    </section>
  )
}
