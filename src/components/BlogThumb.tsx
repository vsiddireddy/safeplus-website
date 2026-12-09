import { CloudOff, KeyRound, Plane, Shield, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  CloudOff,
  KeyRound,
  Plane,
  Shield,
  Smartphone,
};

// The cover graphic for a post. Posts without an image of their own get this panel,
// so the blog listing and the article page always show the same thing for the same post.
export function BlogThumb({ icon, className }: { icon: string; className?: string }) {
  const Icon = ICONS[icon] ?? Shield;
  return (
    <div
      className={
        "relative flex items-center justify-center overflow-hidden rounded-2xl bg-[#eef0f3] dark:bg-secondary " +
        (className ?? "h-40 sm:h-44")
      }
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#f48e39]/25 via-transparent to-[#e15821]/25" />
      <Icon className="relative h-12 w-12 text-[#f48e39]" strokeWidth={1.75} />
    </div>
  );
}
