import { Prose } from "@/components/prose";
import { privacyPolicy } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/privacy-policy/", "Privacy Policy", "How your personal information is collected, used, stored and protected when you use the app.");

export default function Privacy() {
  return (
    <section className="wrap pb-20 pt-16 md:pb-28 md:pt-24">
      <h1 className="headline mb-12">{"Privacy Policy"}</h1>
      <Prose text={privacyPolicy} />
    </section>
  );
}
