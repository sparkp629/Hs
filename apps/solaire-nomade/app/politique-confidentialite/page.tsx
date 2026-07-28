import type { Metadata } from "next";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Politique de confidentialité",
  description: `Politique de confidentialité et gestion des données (RGPD) du site ${site.name}.`,
  path: "/politique-confidentialite",
});

export default function Confidentialite() {
  return (
    <article>
      <h1>Politique de confidentialité</h1>
      <p>
        Nous respectons votre vie privée conformément au RGPD. Cette page décrit les données collectées
        et vos droits.
      </p>
      <h2>Données collectées</h2>
      <p>Lorsque vous vous inscrivez, nous collectons uniquement votre prénom, votre adresse e-mail, la page d’origine, la date et la preuve de votre consentement. Ces données sont conservées dans un stockage privé situé dans l’Union européenne.</p>
      <h2>Finalité et base légale</h2>
      <p>Ces données servent à envoyer les conseils SolaireGuide et, si vous l’avez explicitement accepté, des sélections commerciales liées à l’énergie solaire nomade. La base légale est votre consentement. Elles ne sont ni vendues ni rendues publiques.</p>
      <h2>Durée et retrait du consentement</h2>
      <p>Les données sont conservées jusqu’à votre désinscription ou pendant trois ans après votre dernière interaction. Chaque message devra proposer un lien de désinscription. Vous pouvez également écrire à {site.legal.contact}.</p>
      <h2>Cookies</h2>
      <p>Le refus ou la fermeture de la fenêtre d’inscription est mémorisé localement afin de ne pas la présenter de manière répétitive. Aucun cookie publicitaire n’est déposé par ce mécanisme.</p>
      <h2>Vos droits</h2>
      <p>Accès, rectification, suppression : {site.legal.contact}.</p>
    </article>
  );
}
