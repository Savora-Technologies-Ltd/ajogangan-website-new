import Link from "next/link";
import { nav, notFound } from "@/content/site";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap pb-24 pt-20 md:pb-40 md:pt-32">
      <h1 className="headline">{notFound.headline}</h1>
      <p className="mt-4 text-lg text-moss">{notFound.text}</p>
      <ul className="mt-8 flex flex-wrap gap-3">
        {[{ label: "Home", href: "/" }, ...nav].map((item) => <li key={item.href}><Link href={item.href} className="flex h-12 items-center rounded-full border border-forest px-5 font-semibold text-forest hover:bg-mist-soft">{item.label}</Link></li>)}
      </ul>
    </section>
  );
}
