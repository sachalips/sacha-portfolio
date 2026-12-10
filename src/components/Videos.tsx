'use client'
import { useRef, useState } from 'react'

function VideoFrame({
  src,
  ratio,
  poster,
  label,
  withSound = false,
  loopStart,
  loopEnd,
}: {
  src: string
  ratio: '16/9' | '9/16'
  poster?: string
  label: string
  withSound?: boolean
  loopStart?: number
  loopEnd?: number
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)
  const [paused, setPaused] = useState(false)
  const hasSegment = loopStart !== undefined && loopEnd !== undefined

  // Son coupé : boucle sur un extrait (loopStart → loopEnd), comme un aperçu
  const keepInSegment = () => {
    const v = videoRef.current
    if (!v || !hasSegment || !v.muted) return
    if (v.currentTime >= loopEnd! || v.currentTime < loopStart! - 0.1) {
      v.currentTime = loopStart!
    }
  }

  const onLoaded = () => {
    const v = videoRef.current
    if (v && hasSegment) v.currentTime = loopStart!
  }

  // Son activé : la vidéo complète repart du début avec le son.
  // Son coupé : retour à la boucle de l'extrait.
  const toggleSound = () => {
    const v = videoRef.current
    if (!v) return
    const next = !muted
    v.muted = next
    v.currentTime = next && hasSegment ? loopStart! : 0
    v.play().catch(() => {})
    setMuted(next)
  }

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) { v.play().catch(() => {}); setPaused(false) }
    else { v.pause(); setPaused(true) }
  }

  return (
    <div className="crop">
    <div className="sheet clip" style={{ aspectRatio: ratio }} data-kind="product">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={label}
        onLoadedMetadata={onLoaded}
        onTimeUpdate={keepInSegment}
        className="clip__video"
      />
      <div className="clip__controls">
        <button type="button" onClick={togglePlay} className="chip" aria-pressed={paused}>
          {paused ? 'Lecture' : 'Pause'}
        </button>
        {withSound && (
          <button type="button" onClick={toggleSound} className="chip" aria-pressed={!muted}>
            {muted ? 'Activer le son' : 'Couper le son'}
          </button>
        )}
      </div>
    </div>
    </div>
  )
}

function VideoCard({
  tag,
  src,
  ratio,
  title,
  desc,
  badge,
  poster,
  withSound,
  loopStart,
  loopEnd,
  className = '',
}: {
  tag: string
  src: string
  ratio: '16/9' | '9/16'
  title: string
  desc: string
  badge?: string
  poster?: string
  withSound?: boolean
  loopStart?: number
  loopEnd?: number
  className?: string
}) {
  return (
    <article className={`reel ${className}`}>
      <VideoFrame
        src={src}
        ratio={ratio}
        poster={poster}
        label={title}
        withSound={withSound}
        loopStart={loopStart}
        loopEnd={loopEnd}
      />
      <div className="reel__text">
        <h3>{title}</h3>
        <p className="meta">
          {tag}
          {badge && <span className="reel__fact">{badge}</span>}
        </p>
        <p className="reel__desc">{desc}</p>
      </div>
    </article>
  )
}

export default function Videos() {
  return (
    <section id="videos" className="section band">
      <div className="container">
        <div className="reels__lead">
          <div className="head">
            <h2>La vidéo aussi.</h2>
            <p className="lead">Du long format YouTube aux formats verticaux TikTok et Reels : les codes de chaque plateforme.</p>
          </div>
          <VideoCard
            className="reel--wide"
            tag="Personal brand, YouTube"
            src="/videos/video-01.mp4"
            poster="/videos/video-01-poster.jpg"
            ratio="16/9"
            title="Format personal brand YouTube"
            desc="Format prise de parole long, sous-titres dynamiques, zoom rythmé. L’identité posée à la caméra."
          />
        </div>

        <div className="reels">
          <VideoCard
            tag="Edit, contenu viral"
            src="/videos/video-02.mp4"
            poster="/videos/video-02-poster.jpg"
            ratio="9/16"
            title="Contenu viral TikTok"
            desc="Edit sport rythmé pour TikTok : cuts secs, motion design léger, codes natifs de la plateforme."
          />
          <VideoCard
            tag="Trend, community growth"
            src="/videos/video-03.mp4"
            poster="/videos/video-03-poster.jpg"
            ratio="9/16"
            title="Utilisation de trends virales"
            desc="Lecture des trends en temps réel, déclinaison rapide. Comprendre les codes d’une plateforme avant de produire."
            badge="60K+ vues, 2 posts"
          />
          <VideoCard
            tag="Reel Instagram, brand content"
            src="/videos/video-04.mp4"
            poster="/videos/video-04-poster.jpg"
            ratio="9/16"
            title="Reel créatif × IA"
            desc="Écriture, tournage et montage d’un Reel : hook en 3 secondes, humour et effet IA qui transforme la voiture."
            badge="Script, tournage et montage"
          />
        </div>
      </div>
    </section>
  )
}
