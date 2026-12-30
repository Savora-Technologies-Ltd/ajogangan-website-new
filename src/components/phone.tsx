/* eslint-disable @next/next/no-img-element -- ready-made sizes, so no resizing service is needed */
import type { Screen } from "@/content/site";

const VIEW = 852; // height of the phone's window, for screens drawn 393 wide

/** A 3D-rendered iPhone (public/screens/iphone-*.webp) with a clear window. The live screen sits behind it, turned to match by `.iphone` in globals.css. */
export function PhoneFrame({ view = "front", className = "", children }: { view?: "front" | "angle"; className?: string; children: React.ReactNode }) {
  return (
    <div className={`iphone iphone-${view} ${className}`}>
      <div className="iphone-shadow" aria-hidden />
      <div className="iphone-screen">{children}</div>
      <img src={`/screens/iphone-${view}.webp`} alt="" width={view === "front" ? 800 : 960} height={view === "front" ? 1560 : 1872} loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full max-w-none" />
    </div>
  );
}

/** One app screen. `className` moves the long ones up to their end, while the phone's status bar stays put. */
export function AppScreen({ screen, sizes, className = "", style }: { screen: Screen; sizes: string; className?: string; style?: React.CSSProperties }) {
  const { image, height, alt } = screen;
  const long = height > VIEW;
  const file = { src: `/screens/${image}-400.webp`, srcSet: `/screens/${image}-400.webp 400w, /screens/${image}-560.webp 560w, /screens/${image}-800.webp 800w`, sizes, width: 393, height, loading: "lazy" as const };
  return (
    <>
      <img {...file} alt={alt} style={{ "--travel": `${(VIEW / height - 1) * 100}%`, ...style } as React.CSSProperties} className={`absolute inset-x-0 top-0 h-auto w-full max-w-none ${long ? className : ""}`} />
      {long && <div className="absolute inset-x-0 top-0 h-[6.6%] overflow-clip" aria-hidden><img {...file} alt="" className="h-auto w-full max-w-none" /></div>}
    </>
  );
}
