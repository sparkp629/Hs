import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
  /** Mode bannière pleine largeur (image en object-fit cover, hauteur pilotée par CSS). */
  fill?: boolean;
  /** Overlay éditorial (titre + texte + CTA) par-dessus l'image en mode fill. */
  overlay?: boolean;
  overlayTitle?: string;
  overlayText?: string;
  overlayCta?: { href: string; label: string };
};

// Image d'illustration de niche. src = chemin sous /public (ex: /media/xxx.png).
// alt décrit fidèlement le contenu réel, sans empilement artificiel de mots-clés.
export function ArticleImage({
  src,
  alt,
  caption,
  priority = false,
  fill = false,
  overlay = false,
  overlayTitle,
  overlayText,
  overlayCta,
}: Props) {
  if (fill) {
    return (
      <figure className={`article-figure banner-figure${overlay ? " with-overlay" : ""}`}>
        <Image
          src={src}
          alt={alt}
          fill
          className="banner-image"
          priority={priority}
          sizes="100vw"
        />
        {overlay && (overlayTitle || overlayText || overlayCta) && (
          <div className="banner-overlay">
            {overlayTitle && <h2 className="banner-overlay-title">{overlayTitle}</h2>}
            {overlayText && <p className="banner-overlay-text">{overlayText}</p>}
            {overlayCta && (
              <a className="button button-coral" href={overlayCta.href}>{overlayCta.label}</a>
            )}
          </div>
        )}
      </figure>
    );
  }
  return (
    <figure className="article-figure">
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={800}
        className="article-image"
        priority={priority}
        sizes="(max-width: 768px) 100vw, 720px"
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
