import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

const sections = [
  { label: "Features", target: "#features" },
  { label: "Security", target: "#security" },
  { label: "FAQ", target: "#faq" },
];

export function SiteHeader() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { isDark, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const onLanding = pathname === "/";

  const goToSection = (target: string) => {
    setMenuOpen(false);
    if (onLanding) {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/${target}`);
    }
  };

  const onBlog = pathname.startsWith("/blog");

  return (
    <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img src={logo} alt="SafePlus logo" className="h-8 w-8 rounded-lg object-cover" />
          <span className="font-display text-lg font-bold text-foreground">SafePlus</span>
        </Link>

        <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-6 text-sm font-medium text-foreground">
          {sections.map((section) => (
            <button
              key={section.target}
              onClick={() => goToSection(section.target)}
              className="transition-colors hover:text-[#f48e39]"
            >
              {section.label}
            </button>
          ))}
          <Link
            to="/blog"
            className={cn(
              "transition-colors hover:text-[#f48e39]",
              onBlog && "text-[#f48e39]",
            )}
          >
            Blog
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            variant="ghost"
            size="icon"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="rounded-full text-foreground hover:bg-secondary"
            onClick={toggle}
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button
            size="sm"
            className="rounded-full bg-foreground px-4 text-background hover:bg-foreground/90"
            onClick={() => goToSection("#get-the-app")}
          >
            Get the app
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open menu"
            className="md:hidden rounded-full text-foreground hover:bg-secondary"
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="right" className="w-72 p-0">
          <SheetHeader className="border-b border-border p-4">
            <SheetTitle className="flex items-center gap-2">
              <img src={logo} alt="SafePlus logo" className="h-8 w-8 rounded-lg object-cover" />
              SafePlus
            </SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col gap-1 p-4">
            {sections.map((section) => (
              <Button
                key={section.target}
                variant="ghost"
                className="w-full justify-start gap-3 h-12"
                onClick={() => goToSection(section.target)}
              >
                {section.label}
              </Button>
            ))}
            <Link to="/blog" onClick={() => setMenuOpen(false)}>
              <Button
                variant={onBlog ? "secondary" : "ghost"}
                className={cn("w-full justify-start gap-3 h-12", onBlog && "text-[#f48e39]")}
              >
                Blog
              </Button>
            </Link>
            <div className="my-2 border-t border-border" />
            <Button
              className="w-full justify-start gap-3 h-12 rounded-full bg-foreground px-4 text-background hover:bg-foreground/90"
              onClick={() => goToSection("#get-the-app")}
            >
              Get the app
            </Button>
          </nav>
        </SheetContent>
      </Sheet>
    </nav>
  );
}
