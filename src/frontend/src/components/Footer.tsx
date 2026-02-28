import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { SiInstagram, SiLinkedin, SiX } from "react-icons/si";

const footerNav = [
  {
    heading: "Product",
    links: [
      { label: "Benefits", href: "#benefits" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Contact Us", href: "mailto:support@wellcore.in" },
      { label: "FAQs", href: "#faq" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "https://wellcore.in/privacy" },
      { label: "Terms of Service", href: "https://wellcore.in/terms" },
    ],
  },
];

const socialLinks = [
  {
    label: "WellCore on Instagram",
    href: "https://instagram.com/wellcore.in",
    icon: SiInstagram,
  },
  {
    label: "WellCore on X (Twitter)",
    href: "https://x.com/wellcore_in",
    icon: SiX,
  },
  {
    label: "WellCore on LinkedIn",
    href: "https://linkedin.com/company/wellcore-in",
    icon: SiLinkedin,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const hostname = window.location.hostname;
  const caffeineLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const handleNavClick = (
    href: string,
    e: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-brand-dark-section border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="text-xl font-bold tracking-tight text-white">
                Well<span className="text-brand-green-light">Core</span>
              </span>
              <Badge
                variant="secondary"
                className="text-xs font-semibold bg-brand-green/20 text-brand-green-light border-brand-green/30 px-2 py-0.5"
              >
                Booster
              </Badge>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-6">
              WellCore is a modern wellness brand focused on clean,
              extract-based performance solutions for urban professionals and
              high-intensity individuals who demand steady output.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:text-white hover:border-white/40 transition-all duration-200"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Nav columns */}
          {footerNav.map((col) => (
            <div key={col.heading}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/50 mb-4">
                {col.heading}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(link.href, e)}
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-10 bg-white/10" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <span>© {currentYear} WellCore. All rights reserved.</span>
          <a
            href={caffeineLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/60 transition-colors duration-200"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
