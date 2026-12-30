/* eslint-disable @next/next/no-img-element -- images are already resized */
import type { Screen } from "@/content/site";

export function PhoneFrame({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`relative aspect-[9/19.5] rounded-[2.1rem] bg-ink p-1.75 shadow-[0_18px_40px_-18px_rgb(16_35_29/0.4)] ${className}`}><div className="relative size-full overflow-clip rounded-[1.7rem] bg-white">{children}</div></div>;
}

/** A real screenshot of the app, or a marked empty frame while we wait for one. Never a made-up screen. */
export function AppScreen({ screen, label, sizes }: { screen: Screen; label: string; sizes: string }) {
  if (screen.image)
    return <img src={`/screens/${screen.image}-400.webp`} srcSet={`/screens/${screen.image}-400.webp 400w, /screens/${screen.image}-800.webp 800w`} sizes={sizes} alt={`AjoGangan app: ${screen.shows.toLowerCase()}`} width={400} height={867} loading="lazy" className="size-full object-cover object-top" />;
  return (
    <div className="grid size-full place-items-center bg-white p-3 text-center text-sm leading-snug text-moss">
      <p className="w-full rounded-2xl border-2 border-dashed border-forest px-2 py-5"><strong className="mb-1 block text-forest">{label}</strong>{screen.name}<span className="mt-3 block">{screen.shows}</span></p>
    </div>
  );
}
