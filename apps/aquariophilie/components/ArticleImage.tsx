import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  caption?: string;
  priority?: boolean;
};

// Image d'illustration de niche. src = chemin sous /public (ex: /media/xxx.png).
// alt décrit fidèlement le contenu réel, sans empilement artificiel de mots-clés.
export function ArticleImage({ src, alt, caption, priority = false }: Props) {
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
