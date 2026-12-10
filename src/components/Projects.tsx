import Image from 'next/image'

const projects = [
  {
    id: '01',
    name: 'Projet 01',
    tags: 'Identité et site vitrine',
    desc: 'Création d’un univers de marque et développement d’un site vitrine pour un consultant indépendant : hiérarchisation des expertises, mise en avant des offres, parcours de prise de contact optimisé et identité visuelle professionnelle cohérente.',
    img: '/projects/project-01.jpg',
    w: 2880,
    h: 1624,
    alt: 'Aperçu du projet 01, identité visuelle et site vitrine',
  },
  {
    id: '02',
    name: 'Projet 02',
    tags: 'Identité et site vitrine',
    desc: 'Création d’un univers de marque et conception d’un site vitrine : structuration des contenus, valorisation des services, parcours utilisateur fluide et identité visuelle harmonisée.',
    img: '/projects/project-02.jpg',
    w: 1895,
    h: 921,
    alt: 'Aperçu du projet 02, identité visuelle et site vitrine',
  },
]

export default function Projects() {
  return (
    <section id="projets" className="section section--l">
      <div className="container">
        <div className="head head--split">
          <h2>Web design &amp; identité.</h2>
          <p className="lead">Deux projets de design digital et d’identité visuelle, conçus en freelance.</p>
        </div>

        <div className="work">
          {projects.map((p) => (
            <article key={p.id} className={`work__item work__item--${p.id}`}>
              <div className="crop">
              <div className="sheet work__shot" data-slot={`projet-${p.id}`} data-kind="product" data-alt={p.alt} style={{ aspectRatio: `${p.w} / ${p.h}` }}>
                <Image
                  src={p.img}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  sizes={p.id === '01' ? '(min-width: 60rem) 56vw, 100vw' : '(min-width: 60rem) 40vw, 100vw'}
                />
              </div>
              </div>
              <div className="work__text">
                <h3>{p.name}</h3>
                <p className="meta">{p.tags}</p>
                <p className="work__desc">{p.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
