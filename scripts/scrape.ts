import * as cheerio from "cheerio";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";

const SRC = "https://axismundala.com";
const RAW = "../scrape/raw";
const OUT = "src/content";
const IMG_OUT = "public/images";

const PAGES = [
  { slug: "home", url: "/", file: "home.html" },
  { slug: "about-artist", url: "/about-artist/", file: "about-artist.html" },
  { slug: "history", url: "/history/", file: "history.html" },
  { slug: "contact", url: "/contact/", file: "contact.html" },
  { slug: "our-team", url: "/our-team/", file: "our-team.html" },
];

type Block = {
  type: "heading" | "paragraph" | "image" | "outline-title" | "signature";
  level?: number;
  text?: string;
  src?: string;
  alt?: string;
};

type Section = {
  id?: string;
  layout: "text-image" | "image-text" | "single" | "hero";
  blocks: Block[];
};

type Page = {
  slug: string;
  title: string;
  description: string;
  sections: Section[];
  imagesToDownload: string[];
};

async function downloadImage(url: string, destDir: string): Promise<string> {
  const clean = url.split("?")[0];
  const ext = path.extname(clean).toLowerCase() || ".jpg";
  const hash = createHash("sha1").update(clean).digest("hex").slice(0, 12);
  const base = path.basename(clean, ext).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40);
  const name = `${base}-${hash}${ext}`;
  const dest = path.join(destDir, name);
  if (!existsSync(dest)) {
    try {
      const res = await fetch(url);
      if (!res.ok) return `/images/missing.png`;
      const buf = Buffer.from(await res.arrayBuffer());
      await writeFile(dest, buf);
    } catch (e) {
      console.warn("DL fail", url, e);
      return `/images/missing.png`;
    }
  }
  return `/images/${name}`;
}

function cleanText(t: string): string {
  return t.replace(/\s+/g, " ").trim();
}

async function processPage(p: typeof PAGES[number]): Promise<Page> {
  const raw = await readFile(path.join(RAW, p.file), "utf-8");
  const $ = cheerio.load(raw);

  const title = cleanText($("title").text()) || p.slug;
  const description = $('meta[name="description"]').attr("content") || "";

  const sections: Section[] = [];
  const images = new Set<string>();

  // Main content area (inside <main> or .eltdf-content or similar)
  const main = $(".eltdf-content, main").first().length
    ? $(".eltdf-content, main").first()
    : $("body");

  // Find all elements-holders (the alternating blocks)
  main.find(".eltdf-elements-holder").each((_, el) => {
    const $h = $(el);
    const items = $h.find("> .eltdf-eh-item, .eltdf-eh-item");
    const itemsArr = items.toArray();
    if (itemsArr.length === 0) return;

    const isTwo = $h.hasClass("eltdf-two-columns") && itemsArr.length >= 2;
    const first = $(itemsArr[0]);
    const second = isTwo ? $(itemsArr[1]) : null;

    const extractBlocks = ($item: cheerio.Cheerio<any>): Block[] => {
      const blocks: Block[] = [];
      $item.find("h1, h2, h3, h4, p, img").each((_, n) => {
        const tag = (n as any).tagName?.toLowerCase();
        if (tag === "img") {
          const src = $(n).attr("src") || $(n).attr("data-src");
          if (src) {
            const full = src.startsWith("http") ? src : `${SRC}${src}`;
            images.add(full);
            blocks.push({ type: "image", src: full, alt: $(n).attr("alt") || "" });
          }
        } else if (tag?.match(/^h[1-4]$/)) {
          const txt = cleanText($(n).text());
          if (txt) {
            const lvl = parseInt(tag[1]);
            const isOutline = $(n).hasClass("eltdf-outline-title") ||
                              $(n).closest(".eltdf-outline-title").length > 0 ||
                              $(n).css("-webkit-text-stroke") !== undefined;
            blocks.push({
              type: isOutline ? "outline-title" : "heading",
              level: lvl,
              text: txt,
            });
          }
        } else if (tag === "p") {
          const txt = cleanText($(n).text());
          if (txt && txt.length > 3) {
            blocks.push({ type: "paragraph", text: txt });
          }
        }
      });
      // Also grab background images
      $item.find("[style*='background-image']").each((_, n) => {
        const style = $(n).attr("style") || "";
        const m = style.match(/url\(['"]?([^'")]+)['"]?\)/);
        if (m) {
          const src = m[1].startsWith("http") ? m[1] : `${SRC}${m[1]}`;
          images.add(src);
          blocks.push({ type: "image", src, alt: "" });
        }
      });
      return blocks;
    };

    const firstBlocks = extractBlocks(first);
    const secondBlocks = second ? extractBlocks(second) : [];

    if (isTwo && second) {
      const firstHasImg = firstBlocks.some(b => b.type === "image");
      const layout: Section["layout"] = firstHasImg ? "image-text" : "text-image";
      sections.push({
        layout,
        blocks: [...firstBlocks, ...secondBlocks],
      });
    } else {
      sections.push({ layout: "single", blocks: firstBlocks });
    }
  });

  // Also grab hero/title sections
  main.find(".eltdf-title-holder, .eltdf-page-title").each((_, el) => {
    const txt = cleanText($(el).find("h1, h2").first().text());
    const bgStyle = $(el).attr("style") || "";
    const bgMatch = bgStyle.match(/background-image:\s*url\(['"]?([^'")]+)['"]?\)/);
    const bg = bgMatch ? (bgMatch[1].startsWith("http") ? bgMatch[1] : `${SRC}${bgMatch[1]}`) : null;
    if (bg) images.add(bg);
    if (txt || bg) {
      sections.unshift({
        layout: "hero",
        blocks: [
          ...(bg ? [{ type: "image" as const, src: bg, alt: "" }] : []),
          ...(txt ? [{ type: "heading" as const, level: 1, text: txt }] : []),
        ],
      });
    }
  });

  // Fallback: if no sections, grab all paragraphs/headings in main
  if (sections.length === 0) {
    const blocks: Block[] = [];
    main.find("h1, h2, h3, p").each((_, n) => {
      const tag = (n as any).tagName?.toLowerCase();
      const txt = cleanText($(n).text());
      if (!txt) return;
      if (tag?.match(/^h[1-3]$/)) {
        blocks.push({ type: "heading", level: parseInt(tag[1]), text: txt });
      } else if (tag === "p" && txt.length > 10) {
        blocks.push({ type: "paragraph", text: txt });
      }
    });
    main.find("img").each((_, n) => {
      const src = $(n).attr("src");
      if (src) {
        const full = src.startsWith("http") ? src : `${SRC}${src}`;
        images.add(full);
        blocks.push({ type: "image", src: full, alt: $(n).attr("alt") || "" });
      }
    });
    if (blocks.length) sections.push({ layout: "single", blocks });
  }

  return {
    slug: p.slug,
    title,
    description,
    sections,
    imagesToDownload: Array.from(images),
  };
}

async function main() {
  await mkdir(OUT, { recursive: true });
  await mkdir(IMG_OUT, { recursive: true });

  const allPages: Page[] = [];
  for (const p of PAGES) {
    console.log(`Processing ${p.slug}...`);
    const page = await processPage(p);
    console.log(`  sections=${page.sections.length} images=${page.imagesToDownload.length}`);

    // Download images and rewrite src
    const urlMap = new Map<string, string>();
    for (const url of page.imagesToDownload) {
      const local = await downloadImage(url, IMG_OUT);
      urlMap.set(url, local);
    }
    page.sections.forEach(s => {
      s.blocks.forEach(b => {
        if (b.type === "image" && b.src && urlMap.has(b.src)) {
          b.src = urlMap.get(b.src)!;
        }
      });
    });
    allPages.push(page);
  }

  await writeFile(
    path.join(OUT, "pages.json"),
    JSON.stringify(allPages, null, 2),
    "utf-8"
  );
  console.log(`\nWrote ${OUT}/pages.json with ${allPages.length} pages`);
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});
