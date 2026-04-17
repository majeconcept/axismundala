import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Axis Mundala",
  description: "Contacter Céline Jentzsch — Axis Mundala",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-24 md:py-32 text-center">
      <p className="font-sans text-sm tracking-[0.3em] uppercase text-stone-500 mb-6">
        Prendre contact
      </p>
      <h1 className="font-serif text-5xl md:text-6xl font-light mb-8">
        Contact
      </h1>
      <p className="font-serif text-lg md:text-xl text-stone-700 leading-relaxed mb-12">
        Pour toute demande concernant la série Axis Mundala, les expositions,
        ou l&rsquo;acquisition d&rsquo;un tirage, écrivez à Céline.
      </p>
      <a
        href="mailto:contact@axismundala.com"
        className="inline-block font-sans text-sm tracking-widest uppercase border border-stone-800 px-10 py-4 hover:bg-stone-800 hover:text-stone-50 transition-colors"
      >
        contact@axismundala.com
      </a>
    </section>
  );
}
