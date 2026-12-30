/* eslint-disable @next/next/no-img-element -- Sanity resizes the photos, so no second resizing service is needed */
import { photoUrl, type Photo as PhotoData } from "@/lib/posts";

/** A photo uploaded in the blog editor. */
export function Photo({ photo, alt = photo.alt ?? "", sizes, className = "", lazy = true }: { photo: PhotoData; alt?: string; sizes: string; className?: string; lazy?: boolean }) {
  const { crop, hotspot } = photo;
  const width = Math.round(photo.width * (1 - (crop?.left ?? 0) - (crop?.right ?? 0)));
  const height = Math.round(photo.height * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0)));
  // The focus point is stored against the whole photo, so shift it into the cropped part.
  const focus = (point: number, start = 0, end = 0) => `${Math.round(Math.min(1, Math.max(0, (point - start) / (1 - start - end))) * 100)}%`;
  const objectPosition = hotspot ? `${focus(hotspot.x, crop?.left, crop?.right)} ${focus(hotspot.y, crop?.top, crop?.bottom)}` : undefined;
  return (
    <img
      src={photoUrl(photo, "fit=max&w=800")}
      srcSet={[480, 800, 1200, 1600, 2400].map((w) => `${photoUrl(photo, `fit=max&w=${w}`)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={lazy ? "lazy" : "eager"}
      className={className}
      style={{ objectPosition }}
    />
  );
}
