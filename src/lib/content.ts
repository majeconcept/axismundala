import pagesData from "@/content/pages.json";

export type Block = {
  type: "heading" | "paragraph" | "image" | "outline-title" | "signature";
  level?: number;
  text?: string;
  src?: string;
  alt?: string;
};

export type Section = {
  id?: string;
  layout: "text-image" | "image-text" | "single" | "hero";
  blocks: Block[];
};

export type Page = {
  slug: string;
  title: string;
  description: string;
  sections: Section[];
};

export function getPage(slug: string): Page | undefined {
  return (pagesData as Page[]).find((p) => p.slug === slug);
}

export function getAllPages(): Page[] {
  return pagesData as Page[];
}

/** Split blocks of a section into image blocks and text blocks for responsive layout. */
export function partitionBlocks(blocks: Block[]): {
  images: Block[];
  text: Block[];
} {
  const images = blocks.filter((b) => b.type === "image");
  const text = blocks.filter((b) => b.type !== "image");
  return { images, text };
}
