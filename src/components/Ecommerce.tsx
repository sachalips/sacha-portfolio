const processWords = [
  'Sourcing',
  'Identité',
  'Catalogue',
  'Mise en ligne',
  'Parcours d’achat',
  'Stocks',
  'Client',
]

export default function Ecommerce() {
  return (
    <section className="section section--s band">
      <div className="container">
        <div className="shop">
          <h2 className="shop__head">J’ai aussi lancé ma propre boutique.</h2>
          <div className="shop__text">
            <p>
              Mon premier vrai laboratoire entrepreneurial&nbsp;: de l’idée au panier client, en autonomie
              complète. Sourcing, identité, catalogue, parcours d’achat, mise en ligne, gestion fournisseurs.
              Plus qu’un business, une école accélérée du marketing opérationnel et de la décision quotidienne.
            </p>
            <p className="meta">Sur Shopify</p>
          </div>
        </div>

        <ol className="process">
          {processWords.map((word) => (
            <li key={word}>{word}</li>
          ))}
        </ol>
      </div>
    </section>
  )
}
