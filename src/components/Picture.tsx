import type { ImgHTMLAttributes, ReactNode } from 'react';

export interface PictureSource {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
}

interface PictureProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  /** Import mit `?w=…&format=avif;webp&as=picture` (vite-imagetools) */
  image: PictureSource;
  alt: string;
  /** Angezeigte Breite, damit der Browser die passende Größe wählt */
  sizes: string;
  /** Für Bilder im sofort sichtbaren Bereich */
  priority?: boolean;
}

export const Picture = ({ image, alt, sizes, priority = false, ...imgProps }: PictureProps): ReactNode => (
  <picture style={{ display: 'contents' }}>
    {Object.entries(image.sources).map(([format, srcSet]) => (
      <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
    ))}
    {/* loading muss vor src stehen, sonst lädt Safari das Bild sofort */}
    <img
      {...imgProps}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      width={image.img.w}
      height={image.img.h}
      alt={alt}
      src={image.img.src}
    />
  </picture>
);
