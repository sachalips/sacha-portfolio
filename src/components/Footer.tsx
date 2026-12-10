import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="footer proof">
      <div className="container">
        <div className="footer__mast">
          <Logo guides title={null} />
        </div>
        <div className="footer__base">
          <p>© 2026 Sacha Alips. Crafted in Bordeaux with coffee &amp; Claude Code.</p>
          <p>Built with Next.js, Tailwind &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  )
}
