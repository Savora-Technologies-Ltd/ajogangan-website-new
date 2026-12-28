"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Marks each [data-reveal] element with data-seen the first time it scrolls into view. The motion itself is in globals.css. */
export function RevealOnScroll() {
  const pathname = usePathname();
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, boundingClientRect, target } of entries) {
          if (!isIntersecting && boundingClientRect.top > 0) continue;
          target.setAttribute("data-seen", "");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );
    document.querySelectorAll("[data-reveal]:not([data-seen])").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
