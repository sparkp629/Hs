"use client";

import { useState } from "react";

const guideData: Record<string, { intent: string; answer: string; checks: string[]; action: string }> = {
  "etang-carpe-debutant": { intent: "Démarrer sans se ruiner", answer: "Privilégiez un étang no-kill pour apprendre en douceur : le poisson est remis à l'eau et la pression disparaît. Vérifiez la réglementation avant tout achat.", checks: ["Choisir l'étang", "Lister le matériel", "Vérifier la régle"], action: "Lire le guide de départ" },
  "canne-carpe-distance": { intent: "Choisir selon la distance", answer: "La résistance (lbs) dépend d'abord d'où vous pêchez : 3 lbs en étang rapproché, 3,5–4 lbs au-delà de 80 m. L'adéquation canne/moulinet compte autant que la puissance.", checks: ["Noter la distance", "Choisir les lbs", "Accorder le moulinet"], action: "Comparer les cannes" },
  "annuaire-etangs-nokill": { intent: "Trouver le bon plan d'eau", answer: "Un étang no-kill avec accès PMR et disponibilité confirmée auprès du gestionnaire est l'option la plus sereine pour débuter.", checks: ["Vérifier le no-kill", "Contacter le gestionnaire", "Préparer la session"], action: "Voir l'annuaire" },
  "bouillette-saison": { intent: "Amorcer sans gaspiller", answer: "Le parfum suit la saison : sucré au printemps, léger en été, riche en automne. La régularité bat le volume.", checks: ["Choisir le parfum", "Amorcer régulièrement", "Vérifier la régle"], action: "Lire le guide bouillette" },
};

export function ArticleEnhancements({ slug, title, description }: { slug: string; title: string; description: string }) {
  const data = guideData[slug] ?? { intent: "Obtenir une réponse fiable", answer: description, checks: ["Comprendre le besoin", "Vérifier les contraintes", "Passer à l'action"], action: "Recevoir les conseils adaptés" };
  const [speaking, setSpeaking] = useState(false);
  function listen() { if (speaking) { speechSynthesis.cancel(); setSpeaking(false); return; } const utterance = new SpeechSynthesisUtterance(`${title}. ${data.answer}`); utterance.lang = "fr-FR"; utterance.onend = () => setSpeaking(false); setSpeaking(true); speechSynthesis.speak(utterance); }
  function capture() { window.dispatchEvent(new Event("aquaguide:lead")); }
  return <><section className="quick-answer"><div><span className="intent-label">Votre besoin</span><strong>{data.intent}</strong></div><div className="answer-copy"><span className="intent-label">La réponse courte</span><p>{data.answer}</p><button onClick={listen}>{speaking ? "Arrêter la lecture" : "Écouter la réponse (audio)"}</button></div></section><section className="process-visual" aria-label="Méthode en trois étapes"><div className="water-gauge" aria-hidden="true"><i /><i /><i /></div>{data.checks.map((check, index) => <div key={check}><span>{index + 1}</span><strong>{check}</strong></div>)}</section><aside className="intent-cta"><div><small>Prochaine étape recommandée</small><strong>{data.action}</strong><p>Un repère pratique aujourd'hui, puis nos sélections adaptées au moment où vous serez prêt à vous équiper.</p></div><button onClick={capture}>M'envoyer les recommandations →</button></aside></>;
}
