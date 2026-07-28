"use client";

import { useState } from "react";

const guideData: Record<string, { intent: string; answer: string; checks: string[]; action: string }> = {
  "kit-solaire-200w": { intent: "Dimensionner sans surcoût", answer: "Calculez l'autonomie attendue avant d'acheter : % couverts = (capacité Wh × autonomie) / consommation quotidienne. Une marge de sécurité est obligatoire.", checks: ["Lister les besoins", "Calculer l'autonomie", "Ajouter la marge"], action: "Lire le guide du kit" },
  "mppt-vs-pwm": { intent: "Choisir le rendement", answer: "Le MPPT affiche ~95–98 % de rendement contre moins pour le PWM. Pour un panneau de puissance et une batterie 12/24V, le MPPT est généralement le meilleur choix.", checks: ["Noter la puissance", "Comparer les rendements", "Vérifier le coût"], action: "Comparer MPPT / PWM" },
  "batterie-lifepo4": { intent: "Sécuriser la batterie", answer: "La LiFePO4 offre 2000–4000 cycles et une chimie sûre, à condition d'un BMS intégré et d'une protection contre la décharge profonde.", checks: ["Choisir les cycles", "Vérifier le BMS", "Éviter la décharge"], action: "Lire le guide batterie" },
};

export function ArticleEnhancements({ slug, title, description }: { slug: string; title: string; description: string }) {
  const data = guideData[slug] ?? { intent: "Obtenir une réponse fiable", answer: description, checks: ["Comprendre le besoin", "Vérifier les contraintes", "Passer à l'action"], action: "Recevoir les conseils adaptés" };
  const [speaking, setSpeaking] = useState(false);
  function listen() { if (speaking) { speechSynthesis.cancel(); setSpeaking(false); return; } const utterance = new SpeechSynthesisUtterance(`${title}. ${data.answer}`); utterance.lang = "fr-FR"; utterance.onend = () => setSpeaking(false); setSpeaking(true); speechSynthesis.speak(utterance); }
  function capture() { window.dispatchEvent(new Event("aquaguide:lead")); }
  return <><section className="quick-answer"><div><span className="intent-label">Votre besoin</span><strong>{data.intent}</strong></div><div className="answer-copy"><span className="intent-label">La réponse courte</span><p>{data.answer}</p><button onClick={listen}>{speaking ? "Arrêter la lecture" : "Écouter la réponse (audio)"}</button></div></section><section className="process-visual" aria-label="Méthode en trois étapes"><div className="water-gauge" aria-hidden="true"><i /><i /><i /></div>{data.checks.map((check, index) => <div key={check}><span>{index + 1}</span><strong>{check}</strong></div>)}</section><aside className="intent-cta"><div><small>Prochaine étape recommandée</small><strong>{data.action}</strong><p>Un repère pratique aujourd'hui, puis nos sélections adaptées au moment où vous serez prêt à vous équiper.</p></div><button onClick={capture}>M'envoyer les recommandations →</button></aside></>;
}
