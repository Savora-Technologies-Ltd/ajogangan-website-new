import type { Metadata } from "next";
import { connection } from "next/server";
import { StoreBadges } from "@/components/actions";
import { AppTrio } from "@/components/app-trio";
import { Countdown } from "@/components/countdown";
import { RevealOnScroll } from "@/components/reveal";
import { countdown, site } from "@/content/site";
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
        <StoreBadges className="justify-center" />
      </Countdown>
      <RevealOnScroll />
    </main>
  );
}

const now = () => Date.now();
