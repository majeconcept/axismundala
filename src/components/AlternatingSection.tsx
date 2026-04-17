import Image from "next/image";
import { Block, partitionBlocks } from "@/lib/content";

type Props = {
  layout: "image-text" | "text-image";
  blocks: Block[];
};

function TextBlocks({
  blocks,
  outlineLabel,
}: {
  blocks: Block[];
  outlineLabel?: string;
}) {
  return (
    <div className="flex flex-col justify-center gap-5 md:gap-6">
      {outlineLabel && (
        <h2 className="outline-title text-[clamp(4rem,12vw,8rem)]">
          {outlineLabel}
        </h2>
      )}
      {blocks.map((b, i) => {
        if (b.type === "heading") {
          const Tag = `h${Math.min(b.level || 2, 4)}` as "h2" | "h3" | "h4";
          const sizeCls =
            b.level === 1
              ? "font-serif text-4xl md:text-5xl font-light"
              : b.level === 2
                ? "font-serif text-3xl md:text-4xl font-light"
                : b.level === 3
                  ? "font-serif text-2xl md:text-3xl font-light"
                  : "font-sans text-sm uppercase tracking-[0.3em] text-stone-500";
          return (
            <Tag key={i} className={sizeCls}>
              {b.text}
            </Tag>
          );
        }
        if (b.type === "paragraph") {
          return (
            <p
              key={i}
              className="font-serif text-lg md:text-xl text-stone-700 leading-relaxed"
            >
              {b.text}
            </p>
          );
        }
        return null;
      })}
    </div>
  );
}

function ImageBlock({ block }: { block: Block | undefined }) {
  if (!block?.src) return null;
  return (
    <div className="relative w-full aspect-[4/5] md:aspect-square overflow-hidden rounded-sm shadow-xl">
      <Image
        src={block.src}
        alt={block.alt || ""}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
}

export default function AlternatingSection({ layout, blocks }: Props) {
  const { images, text } = partitionBlocks(blocks);

  // Extract the short H2 label (EAU, FEU, etc.) and dedupe paragraph that matches
  let outlineLabel: string | undefined;
  const filteredText = text.filter((b) => {
    if (
      b.type === "heading" &&
      b.level === 2 &&
      b.text &&
      b.text.length <= 12 &&
      !outlineLabel
    ) {
      outlineLabel = b.text;
      return false;
    }
    if (outlineLabel && b.type === "paragraph" && b.text === outlineLabel) {
      return false;
    }
    return true;
  });

  // Tailwind order classes: on mobile image always comes first.
  // On desktop respect layout choice via md:order-*.
  const imageOrder =
    layout === "image-text"
      ? "order-1 md:order-1"
      : "order-1 md:order-2";
  const textOrder =
    layout === "image-text"
      ? "order-2 md:order-2"
      : "order-2 md:order-1";

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
        <div className={imageOrder}>
          <ImageBlock block={images[0]} />
        </div>
        <div className={textOrder}>
          <TextBlocks blocks={filteredText} outlineLabel={outlineLabel} />
        </div>
      </div>
    </section>
  );
}
