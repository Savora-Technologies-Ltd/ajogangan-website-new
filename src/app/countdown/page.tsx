import type { Metadata } from "next";
import { connection } from "next/server";
import { WaitlistButton } from "@/components/actions";
import { Countdown } from "@/components/countdown";
import { Dialogs } from "@/components/dialogs";
import { QrCode } from "@/components/qr-code";
import { countdown, hero, site } from "@/content/site";
import { opensAt } from "@/lib/launch";

export const metadata: Metadata = { title: countdown.title, description: countdown.text, robots: { index: false } };

/** Shown in place of every page until the site opens (see src/proxy.ts). */
export default async function CountdownPage() {
  await connection(); // made fresh for each visit, so it starts from the right second
  return (
    <main className="flex min-h-svh flex-col bg-white">
      <div className="wrap pt-6 md:pt-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/ajogangan-logo.svg" alt={site.name} width={200} height={72} className="h-auto w-32 md:w-40" />
      </div>
      <Countdown opensAt={opensAt} serverNow={now()}>
        <WaitlistButton className="press h-14 shrink-0 rounded-full bg-forest px-7 font-bold text-white hover:bg-forest-deep">{hero.waitlist}</WaitlistButton>
      </Countdown>
      <Dialogs qr={<QrCode className="size-40" />} />
    </main>
  );
}

const now = () => Date.now();
