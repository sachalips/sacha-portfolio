const entries = [
  {
    period: '2026 à 2028',
    place: 'ISG Paris',
    desc: 'Master PGE, spécialité Marketing & Communication.',
    current: true,
  },
  {
    period: '2025 à 2026',
    place: 'ISG Bordeaux + EAE Barcelone',
    desc: '3ᵉ année Business & Management. Semestre international en Finance à l’EAE Business School, Barcelone.',
    current: false,
  },
  {
    period: '2023 à 2025',
    place: 'ISEG Bordeaux',
    desc: '1ʳᵉ et 2ᵉ années Marketing & Communication, majeure Digital.',
    current: false,
  },
  {
    period: '2023',
    place: 'Lycée Saint-Paul, Angoulême',
    desc: 'Baccalauréat SES / HGGSP.',
    current: false,
  },
]

export default function Parcours() {
  return (
    <div id="parcours" className="path">
      <h2>Le chemin.</h2>
      <ol className="set path__list">
        {entries.map((e) => (
          <li key={e.place} className="path__row">
            <p className="path__period num">{e.period}{e.current && <span className="path__now">en cours</span>}</p>
            <div>
              <h3>{e.place}</h3>
              <p className="path__desc">{e.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
