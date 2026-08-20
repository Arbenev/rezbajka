interface PanelImageProps {
  base: string; // e.g. "/panels/panel-02" — expects {base}-700.avif etc. alongside {base}-1400.*
  alt: string;
  width: number;
  height: number;
  className?: string;
  loading?: "lazy" | "eager";
  sizes?: string;
}

/**
 * Panels are pre-rendered by scripts/panels.mjs to fixed AVIF/WebP widths.
 * A plain <picture> with srcset covers responsive delivery, so the Next.js
 * image optimizer (disabled in next.config.ts) isn't needed here.
 */
export function PanelImage({
  base,
  alt,
  width,
  height,
  className = "",
  loading = "lazy",
  sizes = "(min-width: 1024px) 640px, 90vw",
}: PanelImageProps) {
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={`${base}-700.avif 700w, ${base}-1400.avif 1400w`}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={`${base}-700.webp 700w, ${base}-1400.webp 1400w`}
        sizes={sizes}
      />
      <img
        src={`${base}-1400.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
