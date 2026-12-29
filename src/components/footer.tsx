import Link from "next/link";
import { footer, site } from "@/content/site";
import { CookieSettingsButton } from "./cookie-consent";

export function Footer() {
  const link = "inline-block py-1.5 hover:text-forest hover:underline underline-offset-4";
  return (
    <footer className="wrap grid gap-10 pb-28 pt-16 md:grid-cols-[1.2fr_1fr_1.2fr] md:pb-12">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/ajogangan-logo.svg" alt="AjoGangan, The Real Ajo" width={200} height={72} loading="lazy" />
        <p className="mt-4 text-moss">{footer.tagline}</p>
      </div>
      <nav aria-label="Footer">
        <ul className="grid grid-cols-2 gap-x-6">
          {footer.links.map((item) => <li key={item.href}><Link href={item.href} className={link}>{item.label}</Link></li>)}
          <li><CookieSettingsButton className={link} /></li>
        </ul>
      </nav>
      <address className="space-y-2 not-italic">
        <p><a href={`tel:${site.phone.replace(/\s/g, "")}`} className={`${link} font-medium`}>{site.phone}</a></p>
        {site.email && <p><a href={`mailto:${site.email}`} className={link}>{site.email.split("@")[0]}<wbr />@{site.email.split("@")[1]}</a></p>}
        <p className="max-w-xs text-moss">{site.address}</p>
      </address>
      <p className="border-t border-forest/15 pt-6 text-sm text-moss md:col-span-3">2026 © All rights reserved. Powered by {site.company}<span className="mt-1 block">{footer.portraits}</span></p>
    </footer>
  );
}
