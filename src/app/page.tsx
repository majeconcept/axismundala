import Image from "next/image";
import Link from "next/link";
import { getPage } from "@/lib/content";

export default function Home() {
  const page = getPage("home");
  if (!page) return null;

  const blocks = page.sections[0]?.blocks || [];
  const images = blocks.filter((b) => b.type === "image").map((b) => b.src!);
  const paragraphs = blocks.filter((b) => b.type === "paragraph");
  const h3 = blocks.find((b) => b.type === "heading" && b.level === 3);
  const intro = paragraphs.slice(0, 4);
  const rest = paragraphs.slice(4, 9);
  const signature = paragraphs[paragraphs.length - 3]?.text;
  const heroImage = images[0] || "/images/missing.png";

  return (
    <>
      <section className="relative w-full h-[80vh] min-h-[500px] overflow-hidden">
        <Image
          src={heroImage}
          alt="Axis Mundala"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/60" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-6">
          <h1 className="font-serif text-6xl md:text-8xl font-light tracking-[0.15em]">
            AXIS MUNDALA
          </h1>
          <p className="mt-6 font-serif italic text-lg md:text-2xl opacity-90">
            Par Céline Jentzsch
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <div className="space-y-6">
          {intro.map((p, i) => (
            <p
              key={i}
              className="font-serif text-lg md:text-xl text-stone-700 leading-relaxed"
            >
              {p.text}
            </p>
          ))}
        </div>
      </section>

      {h3 && (
        <section className="mx-auto max-w-4xl px-6 py-16 border-y border-stone-200">
          <blockquote className="font-serif text-2xl md:text-3xl italic text-stone-800 text-center leading-snug">
            {h3.text}
          </blockquote>
        </section>
      )}

      <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <div className="space-y-6">
          {rest.map((p, i) => (
            <p
              key={i}
              className="font-serif text-lg md:text-xl text-stone-700 leading-relaxed"
            >
              {p.text}
            </p>
          ))}
          {signature && (
            <p className="font-serif italic text-base text-stone-500 pt-4">
              — {signature}
            </p>
          )}
        </div>
      </section>

      {images.length > 1 && (
        <section className="mx-auto max-w-6xl px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {images.slice(1, 5).map((src, i) => (
            <div
              key={i}
              className="relative aspect-square overflow-hidden rounded-sm shadow"
            >
              <Image
                src={src}
                alt=""
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          ))}
        </section>
      )}

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-light mb-6">
          Les Cinq Éléments
        </h2>
        <p className="font-serif text-lg text-stone-600 mb-8">
          Une série inédite : Eau, Feu, Air, Terre, Éther.
        </p>
        <Link
          href="/cinq-elements/"
          className="inline-block font-sans text-sm tracking-widest uppercase border border-stone-800 px-8 py-3 hover:bg-stone-800 hover:text-stone-50 transition-colors"
        >
          Découvrir la série
        </Link>
      </section>
    </>
  );
}
