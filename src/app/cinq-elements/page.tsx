import Image from "next/image";
import AlternatingSection from "@/components/AlternatingSection";
import { getPage } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Les Cinq Éléments — Axis Mundala",
  description:
    "Eau, Feu, Air, Terre, Éther : cinq piliers invisibles qui soutiennent le monde. Lettre à l'Univers par Céline Jentzsch.",
};

export default function CinqElementsPage() {
  const page = getPage("history");
  if (!page) return <div className="p-10">Contenu non trouvé</div>;

  const hero = page.sections.find((s) => s.layout === "hero");
  const heroImg = hero?.blocks.find((b) => b.type === "image")?.src;
  const heroTitle = hero?.blocks.find((b) => b.type === "heading")?.text || "5 Éléments";

  // Intro section (Lettre à l'Univers)
  const introSection = page.sections.find(
    (s) => s.layout !== "hero" && s.blocks.some((b) => b.type === "heading" && b.text?.includes("Lettre"))
  );

  // Element sections (EAU, FEU, AIR, TERRE, ETHER)
  const elementSections = page.sections.filter(
    (s) =>
      (s.layout === "image-text" || s.layout === "text-image") &&
      s !== introSection &&
      s.blocks.some((b) => b.type === "heading" && b.text && ["EAU", "FEU", "AIR", "TERRE", "ETHER"].includes(b.text))
  );

  return (
    <>
      <section className="relative w-full h-[60vh] min-h-[400px] overflow-hidden">
        {heroImg && (
          <Image
            src={heroImg}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-6">
          <p className="font-sans text-sm tracking-[0.3em] uppercase opacity-80 mb-4">
            La série
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-light tracking-wide">
            Cinq Éléments
          </h1>
        </div>
      </section>

      {introSection && (
        <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
          <h2 className="font-serif text-4xl md:text-5xl font-light text-center mb-12">
            Lettre à l&rsquo;Univers
          </h2>
          <div className="space-y-6">
            {introSection.blocks
              .filter((b) => b.type === "paragraph")
              .map((b, i) => (
                <p
                  key={i}
                  className="font-serif text-lg md:text-xl text-stone-700 leading-relaxed"
                >
                  {b.text}
                </p>
              ))}
          </div>
          <div className="mt-12 text-center font-serif italic text-stone-500">
            — Céline
          </div>
        </section>
      )}

      <div className="border-t border-stone-200">
        {elementSections.map((section, i) => (
          <div
            key={i}
            className={i < elementSections.length - 1 ? "border-b border-stone-200" : ""}
          >
            <AlternatingSection
              layout={section.layout as "image-text" | "text-image"}
              blocks={section.blocks}
            />
          </div>
        ))}
      </div>

      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <p className="font-serif italic text-xl text-stone-600">
          Tahi est un lieu sacré : sur la carte des éléments. Tahi est un lieu où tout pourrait commencer.
        </p>
      </section>
    </>
  );
}
