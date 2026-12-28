import type { Metadata } from "next";
import { DownloadButton, WaitlistButton } from "@/components/actions";
import { Audiences } from "@/components/audiences";
import { DownloadSection } from "@/components/download-section";
import { Face, ground } from "@/components/face";
import { HeroWall } from "@/components/hero-wall";
import { Problem } from "@/components/problem";
import { Products } from "@/components/products";
import { SavingsRound } from "@/components/savings-round";
import { faq, hero, security, site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/`, logo: `${site.url}/brand/ajogangan-logo.svg`, telephone: site.phone, address: site.address, sameAs: Object.values(site.stores) },
    { "@type": "FAQPage", mainEntity: faq.items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />

      <section className="on-forest relative -mt-19 bg-forest pt-19 text-white lg:min-h-[min(100svh,60rem)] lg:pr-[46%]">
        <div className="ml-auto flex w-full max-w-[46rem] flex-col justify-center px-[clamp(1.25rem,4vw,3.5rem)] pb-12 pt-12 lg:min-h-[calc(min(100svh,60rem)-4.75rem)] lg:py-8 lg:pr-8">
          <h1 className="text-[clamp(3rem,13.5vw,6rem)] font-bold leading-[0.93] tracking-[-0.04em] lg:text-[clamp(3.5rem,min(6.6vw,11.5svh),6rem)]">
            {hero.headline.map((line, i) => <span key={line} style={{ "--delay": `${[0, 70, 120][i]}ms`, "--rise": "1.75rem" } as React.CSSProperties} className={`settle block ${i === 2 ? "max-w-[6em] text-lime" : ""}`}>{line}</span>)}
          </h1>
          <p style={{ "--delay": "180ms" } as React.CSSProperties} className="settle mt-6 max-w-[33rem] text-[1.0625rem] leading-relaxed text-mist lg:text-lg"><strong className="font-semibold text-white">{hero.label}</strong> {hero.text}</p>
          <div style={{ "--delay": "220ms", "--rise": "0.5rem" } as React.CSSProperties} className="settle mt-8 flex flex-wrap gap-2 sm:gap-3">
            <DownloadButton className="flex h-14 items-center rounded-full press bg-lime px-5 font-bold text-ink hover:bg-white sm:px-7">{hero.download}</DownloadButton>
            <WaitlistButton className="press h-14 rounded-full border-2 border-mist px-5 font-bold text-white hover:border-white hover:bg-white hover:text-ink sm:px-7">{hero.waitlist}</WaitlistButton>
          </div>
        </div>
        <HeroWall className="lg:absolute lg:bottom-0 lg:right-0 lg:top-22 lg:w-[46%]" />
      </section>

      <Problem />
      <div className="weave h-20 bg-forest md:h-32" data-reveal aria-hidden />
      <SavingsRound />
      <Products />
      <Audiences />

      <section className="on-forest bg-ink text-white">
        <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="flex flex-col justify-between gap-12">
            <h2 className="headline max-w-[9em]">{security.headline}</h2>
            <div className="flex max-w-lg gap-3" data-reveal aria-hidden>
              {(["sade", "dayo", "halima", "tobi"] as const).map((person) => <span key={person} className={`people greet flex-1 overflow-hidden rounded-2xl pt-3 ${ground[person]}`}><Face person={person} className="block w-full" /></span>)}
            </div>
          </div>
          <dl className="space-y-10 lg:pt-2">
            {security.items.map((item) => (
              <div key={item.title}><dt className="font-display text-3xl font-bold tracking-tight text-lime md:text-4xl">{item.title}</dt><dd className="mt-3 max-w-[52ch] text-lg text-mist">{item.text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="faq" className="wrap grid gap-10 py-24 md:py-36 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <h2 className="headline">{faq.headline}</h2>
        <div className="border-t border-forest/20">
          {faq.items.map((item) => (
            <details key={item.q} className="group border-b border-forest/20">
              <summary className="flex list-none items-center justify-between gap-6 py-5 font-display text-xl font-bold md:text-2xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-forest transition-transform duration-250 ease-out group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M12 5v14M5 12h14" /></svg>
              </summary>
              <p className="max-w-[62ch] pb-6 text-lg text-moss">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <DownloadSection />
    </>
  );
}
