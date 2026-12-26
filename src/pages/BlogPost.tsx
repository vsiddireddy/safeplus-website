import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BlogThumb } from "@/components/BlogThumb";
import { formatDate, getPost } from "@/lib/blog";
import { usePageMeta } from "@/lib/seo";

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPost(slug);

  usePageMeta({
    title: post ? `${post.title} — SafePlus` : "Blog — SafePlus",
    description: post?.description ?? "Articles from the team behind SafePlus.",
    path: post ? `/blog/${post.slug}` : "/blog",
  });

  if (!post) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <SiteHeader />
        <main className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
            We couldn't find that post
          </h1>
          <p className="mt-3 text-muted-foreground">It may have been moved or renamed.</p>
          <Link
            to="/blog"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to the blog
          </Link>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-[#f48e39]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to the blog
        </Link>

        <p className="mt-8 text-sm text-muted-foreground">{formatDate(post.date)}</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>

        {post.image ? (
          post.imageHref ? (
            <a
              href={post.imageHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto mt-8 block w-fit max-w-full rounded-3xl"
            >
              <img
                src={post.image}
                alt={post.imageAlt || post.title}
                width={post.imageWidth}
                height={post.imageHeight}
                className="block max-h-[520px] max-w-full rounded-3xl"
              />
            </a>
          ) : (
            <img
              src={post.image}
              alt={post.imageAlt || post.title}
              width={post.imageWidth}
              height={post.imageHeight}
              className="mx-auto mt-8 block max-h-[520px] max-w-full rounded-3xl"
            />
          )
        ) : (
          <BlogThumb icon={post.icon} className="mt-8 h-48 rounded-3xl sm:h-64" />
        )}

        <article
          className="prose prose-neutral mt-10 max-w-none prose-headings:font-display prose-headings:font-extrabold prose-headings:tracking-tight prose-a:text-[#f48e39] prose-strong:text-foreground dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />

        <div className="mt-14 rounded-3xl bg-[#eef0f3] p-8 text-center dark:bg-secondary">
          <h2 className="font-display text-xl font-extrabold tracking-tight text-foreground">
            Keep your essentials on your phone
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {post.ctaDescription || "SafePlus is free, stores everything locally, and doesn't need an account."}
          </p>
          <Link
            to="/#get-the-app"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Get the app
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
