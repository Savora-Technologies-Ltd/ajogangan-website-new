import type { Metadata } from "next";
import { DownloadButton, WaitlistButton } from "@/components/actions";
import { Audiences } from "@/components/audiences";
import { DownloadSection } from "@/components/download-section";
import { HeroCircle } from "@/components/hero-circle";
import { Problem } from "@/components/problem";
import { Products } from "@/components/products";
import { SavingsRound } from "@/components/savings-round";
import { faq, hero, security, site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/`, logo: `${site.url}/brand/logo.svg`, telephone: site.phone, address: site.address, sameAs: Object.values(site.stores) },
    { "@type": "FAQPage", mainEntity: faq.items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })) },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />

      <section className="relative -mt-16 overflow-x-clip pt-16 lg:min-h-[min(100svh,58rem)]">
        <div className="wrap relative z-10 pt-14 lg:flex lg:min-h-[min(calc(100svh-4rem),54rem)] lg:flex-col lg:justify-center lg:pt-6">
          <p className="font-medium text-forest">{hero.label}</p>
          <h1 className="mt-4 text-[clamp(2.625rem,1.4rem+5.4vw,5rem)] lg:text-[clamp(3rem,5.2vw,5rem)] font-normal leading-[0.98] tracking-[-0.045em]">
            {hero.headline.map((line) => <span key={line} className="block">{line}</span>)}
          </h1>
          <p className="mt-6 max-w-[34rem] text-[1.0625rem] leading-relaxed text-moss lg:max-w-[27rem]">{hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
            <DownloadButton className="flex h-14 items-center rounded-full bg-forest px-5 sm:px-7 font-semibold text-white hover:bg-forest-deep">{hero.download}</DownloadButton>
            <WaitlistButton className="h-14 rounded-full border border-forest px-5 sm:px-7 font-semibold text-forest hover:bg-mist-soft">{hero.waitlist}</WaitlistButton>
          </div>
        </div>
        <div className="lg:absolute lg:left-[calc(50%-1.5rem)] lg:top-1/2 lg:w-[60vw] lg:max-w-[62rem] lg:-translate-y-[46%]"><HeroCircle /></div>
      </section>

      <Problem />
      <SavingsRound />
      <Products />
      <Audiences />

      <section className="bg-mist-soft">
        <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <h2 className="headline">{security.headline}</h2>
          <dl className="space-y-10">
            {security.items.map((item) => (
              <div key={item.title}><dt className="font-display text-2xl font-semibold text-forest md:text-3xl">{item.title}</dt><dd className="mt-2 max-w-[60ch] text-lg">{item.text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="faq" className="wrap grid gap-10 py-24 md:py-36 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <h2 className="headline">{faq.headline}</h2>
        <div className="border-t border-forest/20">
          {faq.items.map((item) => (
            <details key={item.q} className="group border-b border-forest/20">
              <summary className="flex list-none items-center justify-between gap-6 py-5 font-display text-xl font-semibold md:text-2xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-forest transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M12 5v14M5 12h14" /></svg>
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
