const skills = [
  'Marketing de marque & communication',
  'Construction d\'univers de marque & chartes visuelles',
  'Coordination de projets multi-interlocuteurs',
  'Création de contenus : présentations, briefs, social, vidéo',
  'Web design & e-commerce : identité, vitrine, conversion',
  'Sales & relationnel client, business développé en face-à-face',
  'Intégration de l\'IA dans les workflows : prompt, automation, prototypage',
]

const tools = [
  'Microsoft Office',
  'PowerPoint',
  'Suite Adobe',
  'Photoshop',
  'Illustrator',
  'InDesign',
  'Figma',
  'Framer',
  'Shopify',
  'Notion',
  'DaVinci Resolve',
  'ChatGPT',
  'Claude',
  'Claude Code',
  'Midjourney',
  'Perplexity',
]

const aiTools = ['ChatGPT', 'Claude', 'Claude Code', 'Midjourney', 'Perplexity']

export default function Skills() {
  return (
    <section id="competences" className="section">
      <div className="container">
        <div className="tools">
          <h2 className="tools__head">La boîte à outils.</h2>

          <div className="tools__skills">
            <h3>Compétences</h3>
            <ul className="set">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>

          <div className="tools__kit">
            <h3>Outils</h3>
            <ul className="kit">
              {tools.filter((t) => !aiTools.includes(t)).map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
            <h3 className="tools__ai">IA</h3>
            <ul className="kit">
              {aiTools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        </div>

        <blockquote className="quote">
          <p>
            «&nbsp;Claude Code est aujourd’hui un de mes leviers les plus puissants : prototyper un site, un
            script ou un outil en quelques heures au lieu de plusieurs jours.&nbsp;»
          </p>
        </blockquote>
      </div>
    </section>
  )
}
