import { CloudOff, KeyRound, Plane, Shield, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  CloudOff,
  KeyRound,
  Plane,
  Shield,
  Smartphone,
};

// The cover graphic for a post. A post with an image of its own shows that image;
// the rest get this panel, so the blog listing and the article page always show the
// same thing for the same post.
export function BlogThumb({
  icon,
  image,
  alt,
  className,
}: {
  icon: string;
  image?: string;
  alt?: string;
  className?: string;
}) {
  const box = className ?? "h-40 sm:h-44";

  if (image) {
    return (
      <img
        src={image}
        alt={alt ?? ""}
        className={
          "h-auto w-full rounded-2xl bg-[#faf5ef] object-contain dark:bg-secondary " +
          (className ?? "")
        }
      />
    );
  }

  const Icon = ICONS[icon] ?? Shield;
  return (
    <div
      className={
        "relative flex items-center justify-center overflow-hidden rounded-2xl bg-[#eef0f3] dark:bg-secondary " +
        box
      }
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#f48e39]/25 via-transparent to-[#e15821]/25" />
      <Icon className="relative h-12 w-12 text-[#f48e39]" strokeWidth={1.75} />
    </div>
  );
}
