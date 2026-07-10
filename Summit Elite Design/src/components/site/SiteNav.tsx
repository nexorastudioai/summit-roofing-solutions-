import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Process" },
  { href: "#projects", label: "Projects" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border shadow-[0_10px_40px_-20px_rgba(20,27,46,0.15)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-x mx-auto flex max-w-7xl items-center justify-between py-4">
        <a href="#home" className="group flex items-center gap-2.5">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl bg-navy transition-colors ${
              scrolled ? "" : "ring-1 ring-white/25"
            }`}
            aria-hidden
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-ember" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12 12 4l9 8" />
              <path d="M6 10v10h12V10" />
            </svg>
          </span>
          <span className={`flex flex-col leading-tight ${scrolled ? "text-navy" : "text-white"}`}>
            <span className="font-display text-lg font-semibold tracking-tight">Summit</span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] opacity-70">Roofing Solutions</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                scrolled
                  ? "text-navy/80 hover:bg-secondary hover:text-navy"
                  : "text-white/85 hover:bg-white/10 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="tel:+15550107663" className={`flex items-center gap-2 text-sm font-semibold ${scrolled ? "text-navy" : "text-white"}`}>
            <Phone className="h-4 w-4 text-ember" />
            (555) 010-ROOF
          </a>
          <a href="#contact" className="btn-ember !py-2.5 !px-5 text-sm">Get Free Inspection</a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${
            scrolled ? "border-border text-navy" : "border-white/30 text-white"
          }`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="container-x mx-auto flex max-w-7xl flex-col py-4" aria-label="Mobile">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-navy hover:bg-secondary">
                {l.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-border pt-4">
              <a href="tel:+15550107663" className="btn-outline-navy">Call (555) 010-ROOF</a>
              <a href="#contact" onClick={() => setOpen(false)} className="btn-ember">Get Free Inspection</a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
