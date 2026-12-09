import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BlogThumb } from "@/components/BlogThumb";
import { formatDate, posts } from "@/lib/blog";
import { usePageMeta } from "@/lib/seo";

export default function Blog() {
  usePageMeta({
    title: "Blog — SafePlus",
    description:
      "App updates, privacy ideas, and practical how-to's from the team behind SafePlus, the local vault for your cards, documents, and passwords.",
    path: "/blog",
  });

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pb-20 pt-12 sm:px-6 sm:pt-20">
        <h1 className="text-center font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          SafePlus Blog
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Welcome to the SafePlus blog — your hub for app updates, privacy ideas, and practical
          how-to's from the team behind SafePlus. Follow along as we keep building the easiest way
          to keep your digital life organized and protected.
        </p>

        <div className="mt-14 flex flex-col gap-12">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group grid items-center gap-5 sm:grid-cols-[260px_1fr] sm:gap-8"
            >
              <BlogThumb icon={post.icon} image={post.image} alt={post.title} />
              <div>
                <p className="text-sm text-muted-foreground">{formatDate(post.date)}</p>
                <h2 className="mt-1 font-display text-2xl font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-[#f48e39] sm:text-3xl">
                  {post.title}
                </h2>
                <p className="mt-3 text-muted-foreground">{post.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#f48e39]">
                  Read post
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
