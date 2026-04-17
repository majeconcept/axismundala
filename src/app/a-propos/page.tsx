import Image from "next/image";
import { getPage } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos — Céline Jentzsch",
  description:
    "Céline Jentzsch, photographe. Portée par une approche sensible du vivant, elle perçoit la photographie comme un langage silencieux.",
};

export default function AboutPage() {
  const page = getPage("about-artist");
  if (!page) return <div className="p-10">Contenu non trouvé</div>;

  const heroSection = page.sections[0];
  const heroImg = heroSection?.blocks.find((b) => b.type === "image")?.src;
  const heroTitle = heroSection?.blocks.find((b) => b.type === "heading")?.text;
  const heroPars = heroSection?.blocks.filter((b) => b.type === "paragraph") || [];

  const expositions = page.sections[1]?.blocks.filter((b) => b.type === "paragraph") || [];

  const galleryImages = page.sections[2]?.blocks.filter((b) => b.type === "image") || [];

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {heroImg && (
            <div className="relative w-full aspect-[3/4] overflow-hidden rounded-sm shadow-lg">
              <Image
                src={heroImg}
                alt={heroTitle || ""}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          )}
          <div className="space-y-6">
            <p className="font-sans text-sm tracking-[0.3em] uppercase text-stone-500">
              Photographe
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-light">
              {heroTitle}
            </h1>
            {heroPars.map((p, i) => (
              <p
                key={i}
                className="font-serif text-lg md:text-xl text-stone-700 leading-relaxed"
              >
                {p.text}
              </p>
            ))}
          </div>
        </div>
      </section>

      {expositions.length > 0 && (
        <section className="bg-stone-100 border-y border-stone-200">
          <div className="mx-auto max-w-4xl px-6 py-20 md:py-24">
            <h2 className="font-serif text-4xl md:text-5xl font-light text-center mb-4">
              Expositions
            </h2>
            <p className="font-sans text-sm tracking-widest uppercase text-stone-500 text-center mb-12">
              Parcours & distinctions
            </p>
            <ul className="space-y-3 max-w-2xl mx-auto">
              {expositions.map((b, i) => (
                <li
                  key={i}
                  className="font-serif text-base md:text-lg text-stone-700 border-b border-stone-300/70 pb-3"
                >
                  {b.text}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {galleryImages.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-serif text-4xl md:text-5xl font-light text-center mb-12">
            Galerie
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map(
              (b, i) =>
                b.src && (
                  <div
                    key={i}
                    className="relative aspect-square overflow-hidden rounded-sm"
                  >
                    <Image
                      src={b.src}
                      alt={b.alt || ""}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 50vw, 33vw"
                    />
                  </div>
                )
            )}
          </div>
        </section>
      )}
    </>
  );
}
