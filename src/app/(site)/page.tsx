import type { Metadata } from "next";
import { DownloadButton, WaitlistButton } from "@/components/actions";
import { AppScreens } from "@/components/app-screens";
import { AppWalkthrough } from "@/components/app-walkthrough";
import { Audiences } from "@/components/audiences";
import { DownloadSection } from "@/components/download-section";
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

      {/* Pulled up under the sticky header (4.125rem tall) so it starts at the very top and fills the screen. */}
      <section className="relative -mt-[4.125rem] flex min-h-svh flex-col pt-20 wide:pr-[46%]">
        <div className="ml-auto flex w-full max-w-[46rem] flex-col justify-center px-[clamp(1.25rem,4vw,3.5rem)] py-6 md:py-8 wide:flex-1 wide:pr-8 wide:short:py-5">
          <h1 className="text-[clamp(3rem,min(13.5vw,7.5svh),6rem)] font-bold leading-[0.93] tracking-[-0.022em] wide:text-[clamp(3.25rem,min(6.6vw,10.5svh),6rem)]">
            {hero.headline.map((line, i) => <span key={line} style={{ "--delay": `${[0, 70, 120][i]}ms`, "--rise": "1.75rem" } as React.CSSProperties} className={`settle block ${i === 2 ? "max-w-[6em] text-forest" : ""}`}>{line}</span>)}
          </h1>
          <p style={{ "--delay": "180ms" } as React.CSSProperties} className="settle mt-5 max-w-[33rem] md:mt-6 text-[1.0625rem] leading-relaxed text-moss lg:text-lg"><strong className="font-semibold text-ink">{hero.label}</strong> {hero.text}</p>
          <div style={{ "--delay": "220ms", "--rise": "0.5rem" } as React.CSSProperties} className="settle mt-6 flex flex-wrap md:mt-8 wide:short:mt-6 gap-2 sm:gap-3">
            <DownloadButton className="flex h-14 items-center rounded-full press bg-forest px-5 font-bold text-white hover:bg-forest-deep sm:px-7">{hero.download}</DownloadButton>
            <WaitlistButton className="press h-14 rounded-full border-2 border-forest px-5 font-bold text-forest hover:bg-forest hover:text-white sm:px-7">{hero.waitlist}</WaitlistButton>
          </div>
        </div>
        <HeroWall className="flex-1 wide:absolute wide:bottom-0 wide:right-0 wide:top-[6.375rem] wide:w-[46%]" />
      </section>

      <Problem />
      <div className="weave h-10 bg-cloud md:h-14" data-reveal aria-hidden />
      <SavingsRound />
      <AppScreens />
      <Products />
      <Audiences />
      <AppWalkthrough />

      <section className="bg-cloud">
        <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="flex flex-col justify-between gap-12">
            <h2 className="headline max-w-[9em]">{security.headline}</h2>
            {/* No portraits here: beside "Verified members" they could pass for real, checked customers. */}
            <div className="weave h-20 max-w-lg rounded-2xl md:h-28" data-reveal aria-hidden />
          </div>
          <dl className="space-y-10 lg:pt-2">
            {security.items.map((item) => (
              <div key={item.title}><dt className="font-display text-3xl font-bold tracking-tight text-forest md:text-4xl">{item.title}</dt><dd className="mt-3 max-w-[52ch] text-lg text-moss">{item.text}</dd></div>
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
