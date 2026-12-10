const xps = [
  {
    date: '3 mois',
    title: 'Chef de projet',
    company: 'Agence de communication',
    type: 'Stage',
    body: "Organisation et logistique d'événements de marque, coordination des prestataires et équipes internes, création de supports (présentations, briefs, scripts, visuels), suivi des plannings et livrables.",
    tags: ['Brand', 'événementiel', 'coordination', 'content'],
  },
  {
    date: '3 mois',
    title: 'Chargé de contenu & communication',
    company: 'Agence de communication',
    type: 'Stage',
    body: "Création de contenus pour des marques, coordination avec créatifs et clients, production de supports digitaux et social media, veille tendances et benchmark concurrentiel.",
    tags: ['Content', 'social', 'brand', 'créatifs'],
  },
]

export default function Experiences() {
  return (
    <div id="experiences" className="field">
      <h2>Sur le terrain.</h2>
      <ul className="set field__list">
        {xps.map((xp) => (
          <li key={xp.title} className="field__row">
            <h3>{xp.title}</h3>
            <p className="meta">{xp.type}, {xp.date}, {xp.company.toLowerCase()}</p>
            <p className="field__body">{xp.body}</p>
            <p className="field__tags">{xp.tags.join(', ')}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
