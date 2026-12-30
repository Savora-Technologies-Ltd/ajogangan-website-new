"use client";

import { useEffect, useRef, useState } from "react";
import { countdown } from "@/content/site";
import { createCountdownSound, type CountdownSound } from "@/lib/countdown-sound";

const colours = ["#005f4b", "#0a7d63", "#9fe870", "#6cc24a", "#9fe870"];
const between = (a: number, b: number) => a + Math.random() * (b - a);

const control = "press absolute top-4 hidden size-11 place-items-center rounded-full bg-cloud text-moss hover:bg-fog md:top-8 short:top-3";
const choice = "countdown-sound"; // remembers "off" until the tab is closed

type Rocket = { x: number; from: number; to: number; age: number; colour: string };
type Spark = { x: number; y: number; vx: number; vy: number; age: number; life: number; colour: string };

/** Fireworks behind the countdown, rising from the cloth, with sound. `finale` sends up more. Visitors who ask for less motion get the music only. */
export function Fireworks({ finale }: { finale: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(true);
  const [heard, setHeard] = useState<"off" | "waiting" | "on">("off");
  const sound = useRef<CountdownSound>(null);
  const busy = useRef(finale);
  useEffect(() => { busy.current = finale; }, [finale]);

  // Sound is on from the start. Where the browser holds it back, the first tap, click or key anywhere lets it through.
  useEffect(() => {
    const isMuted = () => { try { return sessionStorage.getItem(choice) === "off"; } catch { return false; } };
    const made = createCountdownSound((on) => setHeard(on ? "on" : "off"));
    sound.current = made;
    if (isMuted()) made.want(false);
    const hint = window.setTimeout(() => { if (!isMuted()) setHeard((now) => (now === "on" ? now : "waiting")); }, 700);
    const events = ["pointerdown", "pointerup", "touchend", "click", "keydown"];
    const unlock = (event: Event) => {
      if (!(event.target instanceof Element && event.target.closest("[data-sound]"))) made.want(!isMuted());
    };
    events.forEach((name) => window.addEventListener(name, unlock, { passive: true }));
    return () => {
      clearTimeout(hint);
      events.forEach((name) => window.removeEventListener(name, unlock));
      made.close();
    };
  }, []);

  const toggleSound = () => {
    const on = heard !== "on";
    try { sessionStorage.setItem(choice, on ? "on" : "off"); } catch {}
    sound.current?.want(on);
    if (!on) setHeard("off");
  };

  useEffect(() => {
    const el = canvas.current;
    const pen = el?.getContext("2d");
    if (!el || !pen || !playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let rockets: Rocket[] = [];
    let sparks: Spark[] = [];
    let [width, height, size, frame, last, next, side] = [0, 0, 0, 0, 0, 0, 1];

    const fit = () => {
      const scale = Math.min(devicePixelRatio, 2);
      [width, height] = [el.clientWidth, el.clientHeight];
      [el.width, el.height] = [width * scale, height * scale];
      pen.setTransform(scale, 0, 0, scale, 0, 0);
      pen.lineCap = "round";
      size = Math.min(1, Math.max(0.55, width / 1300));
    };
    const watcher = new ResizeObserver(fit);
    watcher.observe(el);

    // Left and right in turn, near the edges, so the words in the middle stay clear.
    const launch = () => {
      side = -side;
      const inset = between(0.04, 0.17) * width;
      sound.current?.launch(side * 0.6);
      rockets.push({ x: side < 0 ? inset : width - inset, from: height - 40, to: between(0.12, 0.55) * height, age: 0, colour: colours[Math.floor(Math.random() * colours.length)] });
    };
    const burst = ({ x, to, colour }: Rocket) => {
      const ring = Math.random() < 0.3;
      sound.current?.burst((x / width) * 1.2 - 0.6);
      const second = colours[Math.floor(Math.random() * colours.length)];
      const count = ring ? 44 : 96;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + between(-0.05, 0.05);
        const speed = (ring ? 440 : 520 * Math.sqrt(between(0.04, 1))) * size;
        sparks.push({ x, y: to, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: 0, life: between(1.5, 2.4), colour: i % 3 ? colour : second });
      }
    };
    const streak = (x1: number, y1: number, x2: number, y2: number, alpha: number, thick: number, colour: string) => {
      pen.globalAlpha = alpha;
      pen.lineWidth = thick;
      pen.strokeStyle = colour;
      pen.beginPath();
      pen.moveTo(x1, y1);
      pen.lineTo(x2, y2);
      pen.stroke();
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const step = Math.min(0.04, (now - (last || now)) / 1000); // a tab left in the background picks up where it stopped
      last = now;
      next -= step;
      if (next <= 0 && !document.querySelector("dialog[open]")) {
        launch();
        next = busy.current ? between(0.25, 0.45) : between(1.3, 2.3);
      }
      pen.clearRect(0, 0, width, height);
      rockets = rockets.filter((rocket) => {
        rocket.age += step / 0.95;
        if (rocket.age >= 1) return burst(rocket);
        const at = (t: number) => rocket.from + (rocket.to - rocket.from) * (1 - (1 - Math.max(0, t)) ** 2.4);
        streak(rocket.x, at(rocket.age), rocket.x, at(rocket.age - 0.07), 0.9 - rocket.age * 0.5, 3, rocket.colour);
        return true;
      });
      const drag = Math.exp(-2.1 * step);
      sparks = sparks.filter((spark) => {
        spark.age += step;
        if (spark.age >= spark.life) return false;
        spark.vx *= drag;
        spark.vy = spark.vy * drag + 95 * size * step;
        spark.x += spark.vx * step;
        spark.y += spark.vy * step;
        streak(spark.x, spark.y, spark.x - spark.vx * 0.13, spark.y - spark.vy * 0.13, (1 - spark.age / spark.life) ** 0.8, 3 * size + 0.5, spark.colour);
        return true;
      });
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      pen.clearRect(0, 0, width, height);
    };
  }, [playing]);

  return (
    <>
      <canvas ref={canvas} className="pointer-events-none absolute inset-0 -z-10 size-full" aria-hidden />
      {heard === "waiting" && <p className="absolute right-34 top-13.5 hidden -translate-y-1/2 text-sm font-medium text-moss md:block short:top-8.5" aria-hidden>{countdown.waiting}</p>}
      <button type="button" data-sound onClick={toggleSound} aria-label={heard === "on" ? countdown.mute : countdown.unmute} className={`${control} [.js_&]:grid left-4 md:left-auto md:right-21 ${heard === "waiting" ? "sound-waiting" : ""}`}>
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
          <path d={heard === "on" ? "M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" : "M16 9.5l5 5M21 9.5l-5 5"} />
        </svg>
      </button>
      <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? countdown.pause : countdown.play} className={`${control} right-4 md:right-8 motion-safe:[.js_&]:grid`}>
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden><path d={playing ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5v14l11-7z"} /></svg>
      </button>
    </>
  );
}
