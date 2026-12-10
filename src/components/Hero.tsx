import Image from 'next/image'

/*
 * The hero: the headline set on its own construction. The orange guides sit
 * on Hedvig Letters Serif's real metrics (units of 1000): cap height 700,
 * x-height 520, baseline 0. Their offsets in globals.css follow from the
 * font's ascent 1020 and descent 320 at a line-height of 1.04.
 */
export default function Hero() {
  return (
    <header id="top" className="hero proof">
      <div className="container hero__grid">
        <div className="hero__text">
          <span className="readouts" aria-hidden="true">
            <span className="readout" style={{ '--y': '0.17em' } as React.CSSProperties}><span>Capitale 700</span></span>
            <span className="readout readout--below" style={{ '--y': '0.35em' } as React.CSSProperties}><span>Hauteur d’x 520</span></span>
            <span className="readout" style={{ '--y': '0.87em' } as React.CSSProperties}><span>Ligne de base 0</span></span>
          </span>
          <h1 className="hero__head">
            <span className="guided">Marketing × design,</span>
            <span className="guided">augmentés par l’IA.</span>
          </h1>
          <p className="lead hero__lede">Marketing, contenu et brand à Paris, ouvert aux nouveaux projets et collaborations.</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="mailto:sacha.alips@gmail.com">Écrire à Sacha</a>
            <a className="btn" href="#projets">Voir les projets</a>
          </div>
        </div>

        <figure className="hero__figure">
          <div className="crop">
          <div className="sheet hero__photo" data-slot="portrait" data-alt="Portrait de Sacha, de face">
            <Image
              src="/sacha-portrait.jpg"
              alt="Sacha Alips, portrait de face"
              fill
              sizes="(min-width: 60rem) 32vw, 90vw"
              priority
              style={{ objectPosition: '50% 35%' }}
            />
          </div>
          </div>
          <figcaption className="hero__caption">
            <span>Sacha, Paris, 2026</span>
            <span className="num">5:8</span>
          </figcaption>
        </figure>
      </div>
    </header>
  )
}
