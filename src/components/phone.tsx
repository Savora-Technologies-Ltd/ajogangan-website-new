/* eslint-disable @next/next/no-img-element -- ready-made sizes, so no resizing service is needed */
import type { Screen } from "@/content/site";

const VIEW = 852; // height of the phone's window, for screens drawn 393 wide

export function PhoneFrame({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`rounded-[2.1rem] bg-ink p-1.75 shadow-[0_18px_40px_-18px_rgb(16_35_29/0.4)] ${className}`}><div className="relative aspect-[393/852] overflow-clip rounded-[1.7rem] bg-white">{children}</div></div>;
}

/** One app screen. `className` moves the long ones up to their end, while the phone's status bar stays put. */
export function AppScreen({ screen, sizes, className = "", style }: { screen: Screen; sizes: string; className?: string; style?: React.CSSProperties }) {
  const { image, height, alt } = screen;
  const long = height > VIEW;
  const file = { src: `/screens/${image}-400.webp`, srcSet: `/screens/${image}-400.webp 400w, /screens/${image}-800.webp 800w`, sizes, width: 393, height, loading: "lazy" as const };
  return (
    <>
      <img {...file} alt={alt} style={{ "--travel": `${(VIEW / height - 1) * 100}%`, ...style } as React.CSSProperties} className={`absolute inset-x-0 top-0 h-auto w-full max-w-none ${long ? className : ""}`} />
      {long && <div className="absolute inset-x-0 top-0 h-[6.6%] overflow-clip" aria-hidden><img {...file} alt="" className="h-auto w-full max-w-none" /></div>}
    </>
  );
}
