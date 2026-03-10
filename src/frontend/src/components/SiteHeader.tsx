import { Button } from "@/components/ui/button";
import { Menu, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Top Picks", href: "#products" },
  { label: "Featured", href: "#featured" },
  { label: "About", href: "#about" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-xs border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 group"
          aria-label="DealSpot home"
          data-ocid="nav.link"
        >
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
            style={{ background: "oklch(0.48 0.22 280)" }}
          >
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-lg text-foreground">
            DealSpot
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.label}
              onClick={() => scrollTo(item.href)}
              data-ocid="nav.link"
              className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              {item.label}
            </button>
          ))}
          <Button
            type="button"
            onClick={() => scrollTo("#products")}
            className="ml-2 gradient-cta text-primary-foreground border-0 rounded-xl font-semibold text-sm px-5 hover:opacity-90 transition-opacity"
            size="sm"
          >
            Browse Deals
          </Button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-b border-border px-4 pb-4 space-y-1">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.label}
              onClick={() => scrollTo(item.href)}
              data-ocid="nav.link"
              className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              {item.label}
            </button>
          ))}
          <Button
            type="button"
            onClick={() => scrollTo("#products")}
            className="w-full gradient-cta text-primary-foreground border-0 rounded-xl font-semibold text-sm mt-2 hover:opacity-90 transition-opacity"
          >
            Browse Deals
          </Button>
        </div>
      )}
    </header>
  );
}
