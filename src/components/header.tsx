"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { hero, nav } from "@/content/site";
import { DownloadButton } from "./actions";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-3 z-40 mx-auto w-[calc(100%-1.5rem)] max-w-[90rem] rounded-[2rem] border border-forest/12 bg-white shadow-[0_6px_24px_-12px_rgb(0_74_58/0.35)]">
      <div className="flex h-16 items-center justify-between gap-2 pl-3 pr-2 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-6 md:pl-6 lg:pl-8">
        <Link href="/" aria-label="AjoGangan home" className="shrink-0 md:justify-self-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/ajogangan-logo.svg" alt="" width={200} height={72} className="h-auto w-29 max-[359px]:w-22 md:w-37" />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-1 lg:gap-6 xl:gap-10">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block rounded-full px-4 py-2.5 text-[0.9375rem] font-medium hover:bg-cloud">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1 md:justify-self-end">
          <DownloadButton className="press flex h-12 items-center whitespace-nowrap rounded-full bg-forest px-4 text-[0.9375rem] max-[359px]:px-3 sm:px-5 font-semibold text-white hover:bg-forest-deep">{hero.download}</DownloadButton>
          <button ref={toggle} type="button" className="grid size-12 place-items-center rounded-full hover:bg-cloud md:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M4 12h16" className={`origin-center transition-transform duration-200 ease-out ${open ? "rotate-45" : "-translate-y-1"}`} />
              <path d="M4 12h16" className={`origin-center transition-transform duration-200 ease-out ${open ? "-rotate-45" : "translate-y-1"}`} />
            </svg>
          </button>
        </div>
      </div>
      <nav id="mobile-nav" aria-label="Main" hidden={!open} className="menu border-t border-forest/12 p-2 md:hidden">
        <ul>
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3.5 text-lg font-medium hover:bg-cloud">{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
