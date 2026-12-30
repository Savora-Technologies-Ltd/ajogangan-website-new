import { CookieConsent } from "./cookie-consent";
import { Dialogs } from "./dialogs";
import { Footer } from "./footer";
import { Header } from "./header";
import { QrCode } from "./qr-code";
import { RevealOnScroll } from "./reveal";

/** Everything around a normal page. The countdown does without it. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-full bg-forest px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <Dialogs qr={<QrCode className="size-40" />} />
      <CookieConsent />
      <RevealOnScroll />
    </>
  );
}
