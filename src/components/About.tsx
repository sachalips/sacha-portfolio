import Hairline from './Hairline'

const pillars = [
  {
    title: 'Marketing & Communication',
    body: 'Agence, brand, contenu, événementiel. Construire des marques qui parlent à des humains.',
    figure: 'tampon',
    label: 'Un tampon glisse sur une feuille et y laisse sa marque quand la main s’arrête.',
  },
  {
    title: 'Design & Web',
    body: 'Chartes, identités visuelles, sites e-commerce et vitrines. Du concept au pixel final.',
    figure: 'calques',
    label: 'Une page web en quatre calques, que le pointeur écarte et choisit.',
  },
  {
    title: 'AI-augmented workflow',
    body: 'J’intègre Claude, Claude Code, ChatGPT et Midjourney dans mes process pour aller plus vite et prototyper plus loin.',
    figure: 'tapis',
    label: 'Des blocs bruts passent sous une porte et ressortent finis ; le pointeur ralentit le tapis.',
  },
]

export default function About() {
  return (
    <section id="about" className="section section--l">
      <div className="container">
        <div className="head about__head">
          <h2>Je suis Sacha.</h2>
          <p className="lead about__lede">
            Étudiant en Master PGE Marketing &amp; Communication à l’ISG Paris, je construis des marques
            et des projets à la croisée du marketing et du design. J’ai cette double énergie : très
            opérationnel sur le digital et l’IA, et toujours proche de mes clients, du premier appel
            jusqu’au face-à-face. Je crois qu’un bon projet, c’est d’abord une bonne conversation.
          </p>
        </div>

        <ul className="pillars set">
          {pillars.map((p) => (
            <li key={p.title} className="pillar">
              <Hairline name={p.figure} label={p.label} />
              <div className="pillar__text">
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="about__sign">L’IA me fait gagner du temps. Je le passe avec mes clients.</p>
      </div>
    </section>
  )
}
