"use client";

import { useEffect, useRef, useState } from "react";
import { closing, waitlist } from "@/content/site";
import { StoreBadges, type DialogName } from "./actions";
import { WaitlistForm } from "./waitlist-form";

/** Native <dialog>: the browser handles focus trapping, Escape and returning focus. */
export function Dialogs({ qr }: { qr: React.ReactNode }) {
  const download = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLDialogElement>(null);
  const [visit, setVisit] = useState(0); // a fresh form each time it opens

  useEffect(() => {
    const open = (event: Event) => {
      const name = (event as CustomEvent<DialogName>).detail;
      if (name === "waitlist") setVisit((n) => n + 1);
      (name === "waitlist" ? form : download).current?.showModal();
    };
    window.addEventListener("open-dialog", open);
    return () => window.removeEventListener("open-dialog", open);
  }, []);

  const shell = "max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] overflow-y-auto overscroll-contain rounded-3xl bg-white p-6 text-ink sm:p-9";
  const backdropClose = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target !== event.currentTarget) return;
    const box = event.currentTarget.getBoundingClientRect();
    const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
    if (!inside) event.currentTarget.close();
  };

  return (
    <>
      <dialog ref={download} aria-labelledby="download-title" className={`${shell} max-w-xl`} onClick={backdropClose}>
        <DialogTitle id="download-title">Download AjoGangan</DialogTitle>
        <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="hidden shrink-0 rounded-2xl border border-forest/15 p-1 sm:block">{qr}</div>
          <div>
            <p className="mb-5 hidden text-moss sm:block">{closing.qr}</p>
            <StoreBadges />
          </div>
        </div>
      </dialog>
      <dialog ref={form} aria-labelledby="waitlist-title" className={`${shell} max-w-lg`} onClick={backdropClose}>
        <DialogTitle id="waitlist-title">{waitlist.title}</DialogTitle>
        <p className="mt-2 text-moss">{waitlist.text}</p>
        <WaitlistForm key={visit} />
      </dialog>
    </>
  );
}

function DialogTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <h2 id={id} className="text-3xl font-medium tracking-tight">{children}</h2>
      <form method="dialog">
        <button className="-mr-2 -mt-1 grid size-11 place-items-center rounded-full hover:bg-mist-soft" aria-label="Close">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      </form>
    </div>
  );
}
