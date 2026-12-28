import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CookieConsent } from "@/components/cookie-consent";
import { Dialogs } from "@/components/dialogs";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { QrCode } from "@/components/qr-code";
import { RevealOnScroll } from "@/components/reveal";
import { site } from "@/content/site";
import "./globals.css";

// Subset files that include the ₦ sign. See README before adding other characters.
const quicksand = localFont({ src: "../fonts/Quicksand.woff2", variable: "--font-quicksand", weight: "300 700" });
const jakarta = localFont({ src: "../fonts/PlusJakartaSans.woff2", variable: "--font-jakarta", weight: "200 800" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_NG" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${quicksand.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-50 rounded-full bg-forest px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Dialogs qr={<QrCode className="size-40" />} />
        <CookieConsent />
        <RevealOnScroll />
      </body>
    </html>
  );
}
