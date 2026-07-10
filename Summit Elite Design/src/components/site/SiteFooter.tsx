import { Facebook, Instagram, Linkedin, Youtube, Phone, Mail, MapPin } from "lucide-react";

const cols = [
  {
    title: "Services",
    links: [
      "Residential Roofing", "Commercial Roofing", "Roof Replacement",
      "Storm Damage Repair", "Metal Roofing", "Emergency Service",
    ],
  },
  {
    title: "Company",
    links: ["About Us", "Our Process", "Projects", "Reviews", "Careers", "Blog"],
  },
  {
    title: "Service Areas",
    links: ["Denver", "Boulder", "Aurora", "Lakewood", "Centennial", "Golden"],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[70rem] -translate-x-1/2 rounded-full bg-ember/15 blur-3xl" aria-hidden />
      <div className="container-x relative mx-auto max-w-7xl py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20" aria-hidden>
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-ember" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12 12 4l9 8" /><path d="M6 10v10h12V10" />
                </svg>
              </span>
              <div className="leading-tight">
                <div className="font-display text-lg font-semibold">Summit</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-white/60">Roofing Solutions</div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              Premium roofing craftsmanship backed by lifetime warranties. Trusted by more than 10,000 homeowners across Colorado since 1999.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-white/75">
              <div className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-ember" /> (555) 010-ROOF</div>
              <div className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-ember" /> hello@summitroofing.example</div>
              <div className="flex items-center gap-2.5"><MapPin className="h-4 w-4 text-ember" /> 1200 Ridgeline Ave, Denver CO</div>
            </div>
            <div className="mt-6 flex gap-2">
              {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social link" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-ember hover:text-ember">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white/90">{c.title}</h3>
              <ul className="mt-5 space-y-3 text-sm text-white/70">
                {c.links.map((l) => (
                  <li key={l}><a href="#" className="transition hover:text-ember">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Summit Roofing Solutions. All rights reserved. Licensed CO #RC-1929.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
