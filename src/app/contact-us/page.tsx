import { ContactForm } from "@/components/contact-form";
import { contact, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/contact-us/", "Contact Us", "Get in touch with AjoGangan. Send us a message, call us, or visit our office in Lagos.");

export default function Contact() {
  return (
    <section className="wrap grid gap-12 pb-20 pt-16 md:pb-28 md:pt-24 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
      <div>
        <h1 className="headline">{contact.headline}</h1>
        <p className="mt-4 text-lg text-moss">{contact.text}</p>
        <div className="mt-10 rounded-[2rem] bg-mist-soft p-7 md:p-9">
          <h2 className="text-2xl font-medium">{contact.direct}</h2>
          <dl className="mt-5 space-y-5">
            <div><dt className="text-moss">Call us</dt><dd><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="inline-block py-1 text-xl font-semibold text-forest underline-offset-4 hover:underline">{site.phone}</a></dd></div>
            {site.email && <div><dt className="text-moss">Email us</dt><dd><a href={`mailto:${site.email}`} className="inline-block py-1 text-lg sm:text-xl font-semibold text-forest underline-offset-4 hover:underline">{site.email.split("@")[0]}<wbr />@{site.email.split("@")[1]}</a></dd></div>}
            <div><dt className="text-moss">Visit us</dt><dd className="mt-1 max-w-sm">{site.address}</dd></div>
          </dl>
        </div>
      </div>
      <ContactForm />
    </section>
  );
}
