import type { Metadata } from "next";
import { connection } from "next/server";
import { StoreBadges, WaitlistButton } from "@/components/actions";
import { AppTrio } from "@/components/app-trio";
import { Countdown } from "@/components/countdown";
import { Dialogs } from "@/components/dialogs";
import { QrCode } from "@/components/qr-code";
import { RevealOnScroll } from "@/components/reveal";
import { countdown, hero, site } from "@/content/site";
import { opensAt, startedAt } from "@/lib/launch";

export const metadata: Metadata = { title: countdown.title, description: countdown.text, robots: { index: false } };

/** Shown in place of every page until the site opens (see src/proxy.ts). */
export default async function CountdownPage() {
  await connection(); // made fresh for each visit, so it starts from the right second
  return (
    <main className="flex min-h-svh flex-col overflow-x-clip bg-white">
      <div className="wrap flex justify-center pt-6 md:pt-8 short:pt-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/ajogangan-logo.svg" alt={site.name} width={200} height={72} className="h-auto w-32 md:w-40 short:w-28" />
      </div>
      <Countdown startedAt={startedAt} opensAt={opensAt} serverNow={now()} phones={<AppTrio className="countdown-phones" />}>
        <div className="flex flex-col items-center gap-4 md:flex-row md:gap-3">
          <WaitlistButton className="press h-13 shrink-0 rounded-full bg-forest px-7 font-bold text-white hover:bg-forest-deep">{hero.waitlist}</WaitlistButton>
          <StoreBadges className="justify-center" />
        </div>
      </Countdown>
      <Dialogs qr={<QrCode className="size-40" />} />
      <RevealOnScroll />
    </main>
  );
}

const now = () => Date.now();
