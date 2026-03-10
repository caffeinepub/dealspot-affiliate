import { Sparkles } from "lucide-react";
import { SiFacebook, SiInstagram, SiPinterest, SiX } from "react-icons/si";

const socialLinks = [
  { icon: SiX, href: "https://x.com", label: "X (Twitter)" },
  { icon: SiInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: SiFacebook, href: "https://facebook.com", label: "Facebook" },
  { icon: SiPinterest, href: "https://pinterest.com", label: "Pinterest" },
];

const navLinks = [
  { label: "Top Picks", href: "#products" },
  { label: "Featured Deals", href: "#featured" },
  { label: "About", href: "#about" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  const utmUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "oklch(0.14 0.04 265)" }}
    >
      {/* Decorative gradient */}
      <div
        className="absolute top-0 left-0 w-full h-1"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.48 0.22 280), oklch(0.62 0.18 260), oklch(0.48 0.22 280))",
        }}
      />

      <div className="container mx-auto px-4 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: "oklch(0.48 0.22 280)" }}
              >
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span
                className="font-display font-bold text-xl"
                style={{ color: "oklch(0.95 0.02 280)" }}
              >
                DealSpot
              </span>
            </div>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: "oklch(0.65 0.04 265)" }}
            >
              The best curated deals on the internet, updated daily. Shop
              smarter, save more.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4
              className="font-display font-semibold text-sm uppercase tracking-widest mb-4"
              style={{ color: "oklch(0.55 0.06 280)" }}
            >
              Navigate
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: "oklch(0.65 0.04 265)" }}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4
              className="font-display font-semibold text-sm uppercase tracking-widest mb-4"
              style={{ color: "oklch(0.55 0.06 280)" }}
            >
              Follow Us
            </h4>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  data-ocid="footer.link"
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "oklch(0.22 0.04 265)",
                    color: "oklch(0.70 0.04 265)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background =
                      "oklch(0.48 0.22 280)";
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "oklch(1 0 0)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background =
                      "oklch(0.22 0.04 265)";
                    (e.currentTarget as HTMLAnchorElement).style.color =
                      "oklch(0.70 0.04 265)";
                  }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-px mb-8"
          style={{ background: "oklch(0.22 0.04 265)" }}
        />

        {/* Bottom */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{ color: "oklch(0.45 0.04 265)" }}
        >
          <p>
            &copy; {year}. Built with ❤️ using{" "}
            <a
              href={utmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline transition-colors"
              style={{ color: "oklch(0.65 0.12 280)" }}
            >
              caffeine.ai
            </a>
          </p>
          <p>Affiliate Disclosure: We earn from qualifying purchases.</p>
        </div>
      </div>
    </footer>
  );
}
