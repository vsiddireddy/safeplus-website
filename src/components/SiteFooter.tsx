import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6">
        <div className="flex items-center gap-2">
          <img src={logo} alt="SafePlus logo" className="h-6 w-6 rounded-md object-cover" />
          <span className="font-display text-sm font-semibold text-foreground">SafePlus</span>
        </div>
        <div className="flex items-center gap-5 text-xs text-muted-foreground">
          <Link to="/blog" className="transition-colors hover:text-[#f48e39]">
            Blog
          </Link>
          <p>© {new Date().getFullYear()} SafePlus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
