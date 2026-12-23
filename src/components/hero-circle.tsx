"use client";

import { useEffect, useRef, useState } from "react";
import { hero } from "@/content/site";

type Scene = { run: (on: boolean) => void; dispose: () => void };
type Device = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };

/** Phones and laptops that would struggle, or people on slow or metered data, keep the still image. */
function canAnimate() {
  const device = navigator as Device;
  const { saveData, effectiveType } = device.connection ?? {};
  return (
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !saveData &&
    !(effectiveType && effectiveType !== "4g") &&
    (device.deviceMemory ?? 8) > 4 &&
    (device.hardwareConcurrency ?? 8) > 4
  );
}

// Testing aid: localStorage "hero-3d" = "force" shows the scene on machines without a graphics card.
const isForced = () => { try { return localStorage.getItem("hero-3d") === "force"; } catch { return false; } };

export function HeroCircle() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const visible = useRef(false);

  useEffect(() => {
    const force = isForced();
    if (!force && !canAnimate()) return;
    let cancelled = false;
    const sync = () => scene.current?.run(visible.current && !document.hidden && !pausedRef.current);

    const start = async () => {
      try {
        const { createAjoCircle } = await import("./ajo-circle-scene");
        if (cancelled || !canvas.current) return;
        scene.current = createAjoCircle(canvas.current, { force, onReady: () => setReady(true) });
        sync();
      } catch {
        // No usable WebGL: the still image stays.
      }
    };
    const whenIdle = () => ("requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 3000 }) : setTimeout(start, 600));
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    const observer = new IntersectionObserver(([entry]) => { visible.current = entry.isIntersecting; sync(); });
    if (box.current) observer.observe(box.current);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelled = true;
      window.removeEventListener("load", whenIdle);
      document.removeEventListener("visibilitychange", sync);
      observer.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  const toggle = () => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    scene.current?.run(visible.current && !pausedRef.current);
  };

  return (
    <div ref={box} className="relative aspect-[6/5] w-full">
      {/* A plain img: the file is already sized and compressed, and shares the canvas box exactly. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero/ajo-circle-960.webp"
        srcSet="/hero/ajo-circle-640.webp 640w, /hero/ajo-circle-960.webp 960w, /hero/ajo-circle-1600.webp 1600w"
        sizes="(min-width: 1024px) 60vw, 100vw"
        width={1600}
        height={1333}
        alt={hero.sceneDescription}
        className={`absolute inset-0 size-full transition-opacity duration-300 ${ready ? "opacity-0" : ""}`}
      />
      <canvas ref={canvas} aria-hidden className={`absolute inset-0 size-full ${ready ? "" : "opacity-0"}`} />
      {ready && (
        <button type="button" onClick={toggle} className="absolute bottom-[4%] left-[8%] grid size-11 place-items-center rounded-full border border-forest/25 bg-white text-forest hover:bg-mist" aria-label={paused ? "Play animation" : "Pause animation"}>
          <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden>
            {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}
          </svg>
        </button>
      )}
    </div>
  );
}
