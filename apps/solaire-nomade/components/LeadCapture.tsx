"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

export function LeadCapture() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  useEffect(() => {
    if (localStorage.getItem("aquaguide-lead-prompt")) return;
    const timer = window.setTimeout(() => setOpen(true), 28000);
    const exit = (event: MouseEvent) => { if (event.clientY <= 4) setOpen(true); };
    document.addEventListener("mouseout", exit);
    const show = () => setOpen(true);
    window.addEventListener("aquaguide:lead", show);
    return () => { window.clearTimeout(timer); document.removeEventListener("mouseout", exit); window.removeEventListener("aquaguide:lead", show); };
  }, []);

  function close() { localStorage.setItem("aquaguide-lead-prompt", "dismissed"); setOpen(false); }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setState("sending");
    const data = new FormData(event.currentTarget);
    const response = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ firstName: data.get("firstName"), email: data.get("email"), consent: data.get("consent") === "on", source: "guide-conseils", path: location.pathname }) });
    if (response.ok) { localStorage.setItem("aquaguide-lead-prompt", "subscribed"); setState("done"); } else setState("error");
  }

  if (!open) return null;
  return <div className="lead-backdrop" role="presentation"><section className="lead-modal" role="dialog" aria-modal="true" aria-labelledby="lead-title"><button className="lead-close" onClick={close} aria-label="Fermer">×</button><div className="lead-visual" aria-hidden="true"><i /><i /><i /><span>7</span><small>repères simples</small></div>{state === "done" ? <div className="lead-success"><b>✓</b><h2 id="lead-title">C’est noté.</h2><p>Votre prochaine installation commencera avec les bons repères.</p><button onClick={close}>Continuer la lecture</button></div> : <div className="lead-form"><span className="eyebrow">Le mémo du débutant</span><h2 id="lead-title">Évitez les 7 erreurs qui plombent une installation solaire</h2><p>Recevez notre mémo pratique, puis une sélection mensuelle de conseils et de matériel adaptée aux débutants.</p><form onSubmit={submit}><label>Votre prénom<input required name="firstName" autoComplete="given-name" /></label><label>Votre e-mail<input required name="email" type="email" autoComplete="email" /></label><label className="consent"><input required name="consent" type="checkbox" /><span>J’accepte de recevoir les conseils et sélections commerciales SolaireGuide par e-mail. Désinscription à tout moment.</span></label><button disabled={state === "sending"} type="submit">{state === "sending" ? "Inscription…" : "Recevoir mon mémo gratuit →"}</button>{state === "error" && <small role="alert">L’inscription n’a pas abouti. Réessayez dans un instant.</small>}<small>Vos données restent privées. Consultez notre <Link href="/politique-confidentialite">politique de confidentialité</Link>.</small></form></div>}</section></div>;
}
