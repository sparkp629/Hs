"use client";

export function Newsletter() {
  function open() { window.dispatchEvent(new Event("aquaguide:lead")); }
  return <section className="newsletter"><div><span className="eyebrow">La note ExtremeGuide</span><h2>Un conseil utile. Une fois par mois.</h2><p>Entretien saisonnier, erreurs à éviter et nouveaux guides. Pas de bruit inutile.</p></div><div className="newsletter-action"><button onClick={open}>Recevoir le mémo et les conseils →</button><small>Prénom et e-mail uniquement. Désinscription à tout moment.</small></div></section>;
}
