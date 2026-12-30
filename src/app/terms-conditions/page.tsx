import { Prose } from "@/components/prose";
import { termsAndConditions } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/terms-conditions/", "Terms & Conditions", "The terms that govern your access to and use of the app.");

export default function Terms() {
  return (
    <section className="wrap pb-20 pt-16 md:pb-28 md:pt-24">
      <h1 className="headline mb-12">{"Terms and Conditions"}</h1>
      <Prose text={termsAndConditions} />
    </section>
  );
}
