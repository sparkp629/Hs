"use client";

import { useState } from "react";

const guideData: Record<string, { intent: string; answer: string; checks: string[]; action: string }> = {
  "eau-aquarium-trouble": { intent: "Résoudre un problème maintenant", answer: "Identifiez d’abord la couleur du trouble et l’âge du bac. Une eau blanche dans un bac récent demande généralement de patienter ; une eau verte indique surtout trop de lumière ou de nutriments.", checks: ["Observer la couleur", "Tester NO₂ et NH₃", "Agir sur la cause"], action: "Faire le diagnostic en 3 minutes" },
  "cycle-azote-aquarium": { intent: "Comprendre avant d’introduire des poissons", answer: "Attendez que les nitrites montent puis reviennent durablement à zéro. Le cycle prend généralement plusieurs semaines et se réalise sans poisson.", checks: ["Mettre le bac en eau", "Tester les nitrites", "Attendre zéro durable"], action: "Voir les tests utiles" },
  "materiel-aquarium-debutant": { intent: "Préparer son premier achat", answer: "Pour commencer : un bac de 60 à 100 L, un filtre dimensionné à 4–5 fois son volume par heure, un chauffage si nécessaire, un éclairage et des tests en gouttes.", checks: ["Choisir le volume", "Dimensionner le filtre", "Vérifier les tests"], action: "Recevoir la checklist d’achat" },
  "meilleur-filtre-aquarium": { intent: "Comparer avant d’acheter", answer: "Le bon filtre dépend d’abord du volume réel du bac. Visez un débit théorique de 4 à 5 fois le volume par heure, avec assez de place pour les masses biologiques.", checks: ["Noter le volume", "Calculer le débit", "Comparer l’entretien"], action: "Comparer les filtres adaptés" },
};

export function ArticleEnhancements({ slug, title, description }: { slug: string; title: string; description: string }) {
  const data = guideData[slug] ?? { intent: "Obtenir une réponse fiable", answer: description, checks: ["Comprendre le besoin", "Vérifier les contraintes", "Passer à l’action"], action: "Recevoir les conseils adaptés" };
  const [speaking, setSpeaking] = useState(false);
  function listen() { if (speaking) { speechSynthesis.cancel(); setSpeaking(false); return; } const utterance = new SpeechSynthesisUtterance(`${title}. ${data.answer}`); utterance.lang = "fr-FR"; utterance.onend = () => setSpeaking(false); setSpeaking(true); speechSynthesis.speak(utterance); }
  function capture() { window.dispatchEvent(new Event("aquaguide:lead")); }
  return <><section className="quick-answer"><div><span className="intent-label">Votre besoin</span><strong>{data.intent}</strong></div><div className="answer-copy"><span className="intent-label">La réponse courte</span><p>{data.answer}</p><button onClick={listen}>{speaking ? "Arrêter la lecture" : "Écouter la réponse (audio)"}</button></div></section><section className="process-visual" aria-label="Méthode en trois étapes"><div className="water-gauge" aria-hidden="true"><i /><i /><i /></div>{data.checks.map((check, index) => <div key={check}><span>{index + 1}</span><strong>{check}</strong></div>)}</section><aside className="intent-cta"><div><small>Prochaine étape recommandée</small><strong>{data.action}</strong><p>Un repère pratique aujourd’hui, puis nos sélections adaptées au moment où vous serez prêt à vous équiper.</p></div><button onClick={capture}>M’envoyer les recommandations →</button></aside></>;
}
