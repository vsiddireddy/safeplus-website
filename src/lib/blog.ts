// Blog posts are plain Markdown files in src/content/blog. Each one starts with a
// frontmatter block (title, description, date, icon) followed by the article body.
// Adding a file here is all it takes to publish a post: it shows up on /blog, gets
// its own /blog/<slug> page, and is picked up by the prerender step for crawlers.
import { marked } from "marked";
import DOMPurify from "dompurify";
import { format, parseISO } from "date-fns";
import novemberRelease from "@/assets/safeplus-november-2026-release.webp";
import securityQuestions from "@/assets/safeplus-security-questions.png";
import alternativeToBadge from "@/assets/alternativeto-badge.png";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  icon: string;
  image: string;
  imageAlt: string;
  imageWidth: number | undefined;
  imageHeight: number | undefined;
  imageHref: string;
  ctaDescription: string;
  html: string;
};

// Cover images a post can point at from its frontmatter (`image: <key>`). The URLs
// come from bundled images, so the Markdown files stay plain text.
const IMAGES: Record<string, string> = {
  "november-2026-release": novemberRelease,
  "security-questions": securityQuestions,
  "alternativeto-badge": alternativeToBadge,
};

const raw = import.meta.glob("/src/content/blog/*.md", {
  query: "?raw",
  eager: true,
  import: "default",
}) as Record<string, string>;

function parseFrontmatter(src: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src);
  if (!match) return { data: {} as Record<string, string>, body: src };

  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const entry = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line.trim());
    if (entry) data[entry[1]] = entry[2].replace(/^["']|["']$/g, "");
  }
  return { data, body: src.slice(match[0].length) };
}

marked.setOptions({ gfm: true, breaks: false });

export const posts: BlogPost[] = Object.entries(raw)
  .map(([file, src]) => {
    const { data, body } = parseFrontmatter(src);
    const slug = file.split("/").pop()!.replace(/\.md$/, "");
    return {
      slug,
      title: data.title ?? slug,
      description: data.description ?? "",
      date: data.date ?? "",
      icon: data.icon ?? "Shield",
      image: data.image ? IMAGES[data.image] ?? "" : "",
      imageAlt: data.imageAlt ?? "",
      imageWidth: data.imageWidth ? Number(data.imageWidth) : undefined,
      imageHeight: data.imageHeight ? Number(data.imageHeight) : undefined,
      imageHref: data.imageHref ?? "",
      ctaDescription: data.ctaDescription ?? "",
      html: DOMPurify.sanitize(marked.parse(body) as string),
    };
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPost(slug?: string) {
  return slug ? posts.find((post) => post.slug === slug) : undefined;
}

export function formatDate(date: string) {
  try {
    return format(parseISO(date), "MMM d, yyyy");
  } catch {
    return date;
  }
}
