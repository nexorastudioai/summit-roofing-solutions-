import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Building2, Calendar, Check,
  ChevronDown, CircleDollarSign, Clock, Cloud, Droplets,
  FileCheck2, Flame, Gauge, Hammer, HardHat, Home as HomeIcon, LifeBuoy,
  MapPin, MessageCircle, Mountain, Phone, Ruler, Search, Shield,
  ShieldCheck, Sparkles, Star, ThumbsUp, Wallet, Wrench, Zap,
} from "lucide-react";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import heroImg from "@/assets/hero-roof.jpg";
import teamImg from "@/assets/team.jpg";
import craftImg from "@/assets/craft.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

/* ---------- Reveal-on-scroll hook ---------- */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setVisible(true), obs.disconnect()),
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, delay = 0, as: Tag = "div", className = "" }: {
  children: React.ReactNode; delay?: number; as?: any; className?: string;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[900ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </Tag>
  );
}

/* ---------- Counter ---------- */
function Counter({ to, suffix = "", duration = 1800 }: { to: number; suffix?: string; duration?: number }) {
  const { ref, visible } = useReveal<HTMLSpanElement>();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, to, duration]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

/* ============================================================ */
function HomePage() {
  return (
    <div id="home" className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <WhyChooseUs />
        <About />
        <Process />
        <RoofingSystems />
        <Projects />
        <Pricing />
        <Emergency />
        <Financing />
        <ServiceAreas />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ============================================================ HERO */
function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-navy-deep text-white">
      <img
        src={heroImg}
        alt="Premium residential home with a newly installed roof at golden hour"
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/85 via-navy-deep/60 to-navy-deep/95" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.68_0.19_45/0.25),transparent_55%)]" aria-hidden />

      <div className="container-x relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end pb-16 pt-40 lg:pb-28">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-ember" />
                Trusted since 1999 · Colorado
              </span>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="mt-6 max-w-4xl font-display text-5xl font-medium leading-[1.02] text-balance md:text-6xl lg:text-7xl xl:text-[5.25rem]">
                Protect your home with roofing{" "}
                <span className="italic text-ember-soft">built to last.</span>
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80">
                Certified installers. Premium materials. Lifetime warranties. Summit Roofing Solutions delivers pristine craftsmanship and 24/7 emergency response — the standard elite homeowners trust.
              </p>
            </Reveal>
            <Reveal delay={360}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#contact" className="btn-ember">
                  Get free inspection <ArrowRight className="h-4 w-4" />
                </a>
                <a href="tel:+15550107663" className="btn-ghost-light">
                  <Phone className="h-4 w-4" /> Call (555) 010-ROOF
                </a>
              </div>
            </Reveal>
            <Reveal delay={480}>
              <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/75">
                {[
                  { icon: ShieldCheck, label: "Licensed & Insured" },
                  { icon: BadgeCheck, label: "GAF Master Elite" },
                  { icon: Mountain, label: "25+ Years" },
                  { icon: LifeBuoy, label: "24/7 Emergency" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-ember" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Floating stat cards */}
          <div className="relative">
            <Reveal delay={600}>
              <div className="glass-card animate-float rounded-3xl p-6 text-navy" style={{ animationDelay: "0s" }}>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ember/15 text-ember">
                    <HomeIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display text-3xl font-semibold leading-none">
                      <Counter to={10248} suffix="+" />
                    </div>
                    <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">Roofs installed</div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={720}>
              <div className="glass-card animate-float mt-5 rounded-3xl p-6 text-navy" style={{ animationDelay: "1.5s" }}>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-ember">
                      {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                    </div>
                    <div className="mt-2 font-display text-3xl font-semibold leading-none">4.9 / 5.0</div>
                    <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">1,284 Google reviews</div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={840}>
              <div className="glass-card animate-float mt-5 rounded-3xl p-6 text-navy" style={{ animationDelay: "3s" }}>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy text-ember">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display text-lg font-semibold leading-tight">Emergency response</div>
                    <div className="text-xs text-muted-foreground">On site in under 90 minutes, 24/7</div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <a href="#services" className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.32em] text-white/60 transition hover:text-white">
        Explore
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}

/* ============================================================ TRUST STRIP */
function TrustStrip() {
  const items = ["GAF Master Elite", "Owens Corning Preferred", "CertainTeed Select", "Better Business A+", "HomeAdvisor Elite", "Angi Super Service"];
  return (
    <div className="border-y border-border bg-cream/60">
      <div className="container-x mx-auto max-w-7xl py-6">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs font-semibold uppercase tracking-[0.22em] text-slate-brand">
          {items.map((i) => <span key={i}>{i}</span>)}
        </div>
      </div>
    </div>
  );
}

/* ============================================================ SERVICES */
const SERVICES = [
  { icon: HomeIcon, title: "Residential Roofing", copy: "Complete roofing systems engineered for your family's home." },
  { icon: Building2, title: "Commercial Roofing", copy: "Low-slope, TPO and metal systems for commercial properties." },
  { icon: Hammer, title: "Roof Replacement", copy: "Full tear-off and re-roof with certified premium materials." },
  { icon: Wrench, title: "Roof Repair", copy: "Precision leak and flashing repair backed by our workmanship warranty." },
  { icon: Cloud, title: "Storm Damage Repair", copy: "Rapid response and expert insurance-claim assistance." },
  { icon: Zap, title: "Emergency Roofing", copy: "24/7 tarping, stabilization and same-day emergency crews." },
  { icon: Search, title: "Roof Inspection", copy: "27-point drone-assisted inspection with full digital report." },
  { icon: Droplets, title: "Gutter Installation", copy: "Seamless aluminum and copper gutter systems installed to spec." },
  { icon: Ruler, title: "Metal Roofing", copy: "Standing seam and stone-coated steel with 50-year lifespans." },
  { icon: Sparkles, title: "Shingle Roofing", copy: "Architectural and designer shingles from top-tier manufacturers." },
];

function Services() {
  return (
    <section id="services" className="container-x mx-auto max-w-7xl py-28 lg:py-36">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <Reveal><span className="eyebrow"><Hammer className="h-3.5 w-3.5 text-ember" /> Services</span></Reveal>
          <Reveal delay={120}>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] text-navy md:text-5xl lg:text-6xl">
              Full-service roofing, <span className="italic text-ember">without compromise.</span>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={240}>
          <p className="max-w-md text-muted-foreground">
            From single-family homes to multi-story commercial builds — every project receives our signature attention to craftsmanship, safety and finish.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 60}>
            <article className="hover-lift group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-6">
              <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-ember/0 blur-3xl transition-all duration-500 group-hover:bg-ember/25" aria-hidden />
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-ember">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.copy}</p>
              <a href="#contact" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ember">
                Learn more <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============================================================ WHY CHOOSE US */
const WHY = [
  { icon: BadgeCheck, title: "Licensed Professionals", copy: "State-licensed crews with ongoing certification training." },
  { icon: Shield, title: "Fully Insured", copy: "$2M general liability + full workers' compensation on every job." },
  { icon: FileCheck2, title: "Transparent Pricing", copy: "Line-item quotes. Zero surprises. No high-pressure sales." },
  { icon: Gauge, title: "Fast Turnaround", copy: "Most residential re-roofs completed in 1–3 days, weather permitting." },
  { icon: ShieldCheck, title: "Lifetime Warranty", copy: "Manufacturer + workmanship warranties, transferable to new owners." },
  { icon: Mountain, title: "Premium Materials", copy: "Only tier-one products from GAF, CertainTeed and Owens Corning." },
  { icon: Wallet, title: "Financing Options", copy: "0% APR plans available. Approval decisions in under 60 seconds." },
  { icon: LifeBuoy, title: "Emergency Service", copy: "24/7 crews for storm, hail and sudden-leak response." },
];

function WhyChooseUs() {
  return (
    <section className="relative bg-cream/60 py-28 lg:py-36">
      <div className="container-x mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Reveal><span className="eyebrow"><ShieldCheck className="h-3.5 w-3.5 text-ember" /> Why Summit</span></Reveal>
            <Reveal delay={120}>
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] text-navy md:text-5xl">
                The standard elite homeowners trust.
              </h2>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-5 text-muted-foreground">
                Every Summit project is delivered by a dedicated project manager, a factory-certified crew and a documented quality system that leaves nothing to chance.
              </p>
            </Reveal>
            <Reveal delay={360}>
              <a href="#contact" className="btn-ember mt-8">Book my inspection <ArrowRight className="h-4 w-4" /></a>
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 60}>
                <div className="hover-lift group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ember/15 text-ember">
                    <w.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-navy">{w.title}</div>
                    <p className="mt-1 text-sm text-muted-foreground">{w.copy}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ ABOUT */
function About() {
  return (
    <section id="about" className="container-x mx-auto max-w-7xl py-28 lg:py-36">
      <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-border shadow-[var(--shadow-elevate)]">
              <img src={teamImg} alt="Summit Roofing Solutions crew standing in front of a completed project" width={1400} height={1200} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden max-w-[16rem] rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] md:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-ember"><HardHat className="h-4 w-4" /></div>
                <div>
                  <div className="font-display text-xl font-semibold text-navy">125+</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Certified crew</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal><span className="eyebrow"><Mountain className="h-3.5 w-3.5 text-ember" /> About us</span></Reveal>
          <Reveal delay={120}>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] text-navy md:text-5xl">
              Two decades of raising the bar on every roofline.
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-5 text-muted-foreground">
              Founded in 1999 by third-generation roofers, Summit Roofing Solutions has grown into Colorado's most decorated residential and commercial roofing team — while staying obsessively focused on one thing: doing it right, the first time, every time.
            </p>
          </Reveal>
          <Reveal delay={320}>
            <dl className="mt-8 grid grid-cols-3 gap-4">
              {[
                { k: "25+", v: "Years in business" },
                { k: "10K+", v: "Projects delivered" },
                { k: "98%", v: "Referral rate" },
              ].map((s) => (
                <div key={s.v} className="rounded-2xl border border-border bg-card px-4 py-5">
                  <dt className="font-display text-3xl font-semibold text-navy">{s.k}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={420}>
            <ul className="mt-8 space-y-3 text-sm text-navy">
              {[
                "Mission — Deliver roofing craftsmanship that protects families for generations.",
                "Vision — Set the national standard for residential roofing quality and service.",
                "Values — Integrity. Craftsmanship. Safety. Ownership. Precision.",
              ].map((v) => (
                <li key={v} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-ember" />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={520}>
            <a href="#contact" className="btn-ember mt-9">Meet our team <ArrowRight className="h-4 w-4" /></a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ PROCESS */
const STEPS = [
  { icon: Search, title: "Free Roof Inspection", copy: "27-point drone-assisted assessment with a full digital report." },
  { icon: FileCheck2, title: "Detailed Estimate", copy: "Transparent line-item quote with financing options laid out." },
  { icon: Ruler, title: "Material Selection", copy: "In-home showroom of premium shingles, metal and specialty systems." },
  { icon: HardHat, title: "Professional Installation", copy: "Certified crew, documented safety plan, immaculate job site." },
  { icon: BadgeCheck, title: "Final Quality Inspection", copy: "Manager-led walk-through and manufacturer sign-off." },
  { icon: ShieldCheck, title: "Warranty & Support", copy: "Lifetime warranty registered and ongoing maintenance included." },
];

function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-navy py-28 text-white lg:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.68_0.19_45/0.2),transparent_60%)]" aria-hidden />
      <div className="container-x relative mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <Reveal><span className="eyebrow !border-white/20 !bg-white/10 !text-white"><Clock className="h-3.5 w-3.5 text-ember" /> Process</span></Reveal>
          <Reveal delay={120}>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] md:text-5xl lg:text-6xl">
              Six steps. Zero surprises.
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-5 max-w-xl text-white/70">
              A documented, repeatable system refined over 10,000+ projects — designed so every homeowner knows exactly what happens next.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <div className="hover-lift group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ember text-navy-deep">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-4xl font-semibold text-white/10 transition-colors group-hover:text-ember/40">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{s.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ ROOFING SYSTEMS */
const SYSTEMS = [
  { name: "Asphalt Shingles", life: "25–30 yrs", copy: "Versatile architectural shingles with the industry's best value-to-lifespan ratio.", ideal: "Most residential homes" },
  { name: "Metal Roofing", life: "40–70 yrs", copy: "Standing-seam steel and aluminum built for high winds, hail and modern aesthetics.", ideal: "Contemporary & mountain homes" },
  { name: "Tile Roofing", life: "50+ yrs", copy: "Concrete and clay tile systems for Mediterranean, Spanish and Southwest designs.", ideal: "High-end custom homes" },
  { name: "Flat Roofing", life: "20–30 yrs", copy: "TPO, PVC and modified bitumen for commercial and modern residential builds.", ideal: "Commercial & modern flat" },
  { name: "Slate Roofing", life: "100+ yrs", copy: "The pinnacle of luxury roofing — natural slate that outlasts the structure below.", ideal: "Historic & luxury estates" },
];

function RoofingSystems() {
  return (
    <section className="container-x mx-auto max-w-7xl py-28 lg:py-36">
      <div className="max-w-2xl">
        <Reveal><span className="eyebrow"><Ruler className="h-3.5 w-3.5 text-ember" /> Roofing systems</span></Reveal>
        <Reveal delay={120}>
          <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] text-navy md:text-5xl">
            Engineered for every home.
          </h2>
        </Reveal>
      </div>
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SYSTEMS.map((s, i) => (
          <Reveal key={s.name} delay={i * 80}>
            <div className="hover-lift group flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-7">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-semibold text-navy">{s.name}</h3>
                  <span className="rounded-full border border-ember/30 bg-ember/10 px-3 py-1 text-xs font-semibold text-ember">{s.life}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.copy}</p>
              </div>
              <div className="mt-6 border-t border-border pt-4 text-xs uppercase tracking-widest text-slate-brand">
                Ideal for · <span className="text-navy">{s.ideal}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============================================================ PROJECTS */
const PROJECTS = [
  { img: project1, title: "Riverstone Residence", cat: "Metal", loc: "Cherry Creek, CO", tall: true },
  { img: craftImg, title: "Highland Shingle Rebuild", cat: "Shingle", loc: "Boulder, CO" },
  { img: project2, title: "Autumn Estate Slate", cat: "Slate", loc: "Golden, CO" },
  { img: project3, title: "Central Commercial TPO", cat: "Commercial", loc: "Denver, CO" },
];
const FILTERS = ["All", "Residential", "Commercial", "Metal", "Slate", "Shingle"];

function Projects() {
  const [filter, setFilter] = useState("All");
  return (
    <section id="projects" className="bg-cream/60 py-28 lg:py-36">
      <div className="container-x mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal><span className="eyebrow"><Sparkles className="h-3.5 w-3.5 text-ember" /> Featured projects</span></Reveal>
            <Reveal delay={120}>
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] text-navy md:text-5xl">
                Craftsmanship you can see.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={240}>
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-widest transition ${
                    filter === f ? "border-navy bg-navy text-white" : "border-border bg-card text-navy hover:border-navy"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className={p.tall ? "lg:row-span-2" : ""}>
              <a href="#contact" className="group relative block h-full overflow-hidden rounded-3xl border border-border bg-navy">
                <img src={p.img} alt={p.title} loading="lazy" className="h-full min-h-72 w-full object-cover transition-transform duration-[900ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-ember">
                    {p.cat} · Before / After
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold">{p.title}</h3>
                  <div className="mt-1 flex items-center gap-1.5 text-sm text-white/70">
                    <MapPin className="h-3.5 w-3.5" /> {p.loc}
                  </div>
                </div>
                <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition group-hover:bg-ember">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ PRICING */
const TIERS = [
  { name: "Starter", price: "From $7,900", tag: "Perfect for smaller repairs & re-roofs", perks: ["Free roof inspection", "Architectural shingle install", "10-year workmanship warranty", "Financing available"] },
  { name: "Professional", price: "From $14,500", tag: "Our most popular full re-roof package", perks: ["Free drone inspection + report", "Premium designer shingles", "Lifetime manufacturer warranty", "25-year workmanship warranty", "Free gutter clean & tune-up"], highlight: true },
  { name: "Premium", price: "From $28,900", tag: "Top-tier metal, tile or slate systems", perks: ["White-glove project manager", "Metal / tile / slate systems", "Lifetime transferable warranty", "Priority emergency response", "0% APR premium financing"] },
];

function Pricing() {
  return (
    <section className="container-x mx-auto max-w-7xl py-28 lg:py-36">
      <div className="text-center">
        <Reveal><span className="eyebrow"><CircleDollarSign className="h-3.5 w-3.5 text-ember" /> Pricing</span></Reveal>
        <Reveal delay={120}>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.05] text-navy md:text-5xl">
            Straightforward packages. Zero surprises.
          </h2>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {TIERS.map((t, i) => (
          <Reveal key={t.name} delay={i * 100}>
            <div className={`hover-lift relative flex h-full flex-col rounded-[2rem] border p-8 ${
              t.highlight
                ? "border-transparent bg-navy text-white shadow-[var(--shadow-elevate)]"
                : "border-border bg-card text-navy"
            }`}>
              {t.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-ember px-4 py-1 text-[11px] font-semibold uppercase tracking-widest text-white">Most popular</span>
              )}
              <div className="font-display text-2xl font-semibold">{t.name}</div>
              <p className={`mt-2 text-sm ${t.highlight ? "text-white/70" : "text-muted-foreground"}`}>{t.tag}</p>
              <div className="mt-6 font-display text-4xl font-semibold">{t.price}</div>
              <ul className={`mt-6 space-y-3 text-sm ${t.highlight ? "text-white/85" : "text-navy"}`}>
                {t.perks.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <Check className={`mt-0.5 h-5 w-5 shrink-0 ${t.highlight ? "text-ember" : "text-ember"}`} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`mt-8 ${t.highlight ? "btn-ember" : "btn-outline-navy"}`}>
                Get a custom quote <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============================================================ EMERGENCY */
function Emergency() {
  return (
    <section className="container-x mx-auto max-w-7xl py-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-navy-deep p-10 text-white lg:p-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_right,oklch(0.68_0.19_45/0.35),transparent_55%)]" aria-hidden />
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-ember/20 blur-3xl" aria-hidden />
        <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/15 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ember">
              <Flame className="h-3.5 w-3.5" /> 24/7 Emergency response
            </span>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] md:text-5xl">
              Emergency roof damage? We're on the way in under 90 minutes.
            </h2>
            <p className="mt-4 max-w-xl text-white/75">
              Storm, hail, sudden leak — our dispatch runs around the clock. Tarping, stabilization and full documentation for your insurance claim.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a href="tel:+15550107663" className="btn-ember">
              <Phone className="h-4 w-4" /> Call now
            </a>
            <a href="#contact" className="btn-ghost-light">
              <Calendar className="h-4 w-4" /> Book inspection
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ FINANCING */
const FIN = [
  { icon: Wallet, title: "Monthly payments", copy: "Plans starting under $99/month with flexible terms." },
  { icon: ShieldCheck, title: "Zero hidden fees", copy: "Transparent APR — what you sign is what you pay." },
  { icon: Zap, title: "Quick approval", copy: "Decisions in under 60 seconds. Soft credit check." },
  { icon: FileCheck2, title: "Flexible options", copy: "12, 24, 60 & 120-month plans with 0% APR available." },
];

function Financing() {
  return (
    <section className="container-x mx-auto max-w-7xl py-28 lg:py-36">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <Reveal><span className="eyebrow"><Wallet className="h-3.5 w-3.5 text-ember" /> Financing</span></Reveal>
          <Reveal delay={120}>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] text-navy md:text-5xl">
              Premium roofing, comfortable payments.
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-5 text-muted-foreground">
              We partner with the top home-improvement lenders in the country to make a new roof accessible to every homeowner — without compromising quality.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <a href="#contact" className="btn-ember mt-8">Check my rate <ArrowRight className="h-4 w-4" /></a>
          </Reveal>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {FIN.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="hover-lift rounded-2xl border border-border bg-card p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-ember"><f.icon className="h-5 w-5" /></div>
                <div className="mt-4 font-display text-lg font-semibold text-navy">{f.title}</div>
                <p className="mt-1.5 text-sm text-muted-foreground">{f.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ SERVICE AREAS */
const AREAS = ["Denver", "Boulder", "Aurora", "Lakewood", "Centennial", "Golden", "Arvada", "Thornton", "Westminster", "Littleton", "Highlands Ranch", "Parker"];

function ServiceAreas() {
  return (
    <section className="bg-cream/60 py-28 lg:py-36">
      <div className="container-x mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <Reveal><span className="eyebrow"><MapPin className="h-3.5 w-3.5 text-ember" /> Service areas</span></Reveal>
            <Reveal delay={120}>
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] text-navy md:text-5xl">
                Serving the Denver metro & Front Range.
              </h2>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-5 max-w-xl text-muted-foreground">
                Local crews in every service area, dispatched from three regional depots. Fifty-mile service radius from central Denver.
              </p>
            </Reveal>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {AREAS.map((a, i) => (
                <Reveal key={a} delay={i * 30}>
                  <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-navy hover-lift">
                    <MapPin className="h-4 w-4 text-ember" /> {a}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={200}>
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-border bg-navy shadow-[var(--shadow-elevate)]">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,oklch(0.19_0.06_258),oklch(0.28_0.08_258))]" />
              <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full opacity-30">
                <defs>
                  <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M24 0H0V24" fill="none" stroke="white" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="400" height="400" fill="url(#grid)" />
              </svg>
              <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ember/40 bg-ember/10" />
              <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ember/60 bg-ember/20" />
              <div className="absolute left-1/2 top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ember">
                <MapPin className="h-3.5 w-3.5 text-white" />
              </div>
              <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/15 bg-white/10 p-4 text-white backdrop-blur">
                <div className="text-xs uppercase tracking-widest text-white/60">Coverage</div>
                <div className="mt-1 font-display text-xl font-semibold">50-mile service radius</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ TESTIMONIALS */
const REVIEWS = [
  { name: "Sarah & Michael Chen", loc: "Cherry Creek, CO", rating: 5, quote: "Summit re-roofed our 4,200 sq ft home in two days. The crew was professional, tidy, and the finish is spectacular. Worth every penny." },
  { name: "David Ruiz", loc: "Boulder, CO", rating: 5, quote: "After the June hailstorm they were on site in 45 minutes. Handled our entire insurance claim and had a new roof up within a week." },
  { name: "Amanda Whitfield", loc: "Golden, CO", rating: 5, quote: "Slate roof restoration on a 1912 historic home — meticulous craftsmanship. The project manager was incredible from quote to warranty." },
  { name: "James O'Sullivan", loc: "Arvada, CO", rating: 5, quote: "Got three quotes. Summit wasn't the cheapest but the transparency and warranty won us. Two years in, zero issues. Would hire again." },
];

function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((v) => (v + 1) % REVIEWS.length);
  const prev = () => setI((v) => (v - 1 + REVIEWS.length) % REVIEWS.length);
  const r = REVIEWS[i];
  return (
    <section id="reviews" className="container-x mx-auto max-w-7xl py-28 lg:py-36">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <div>
          <Reveal><span className="eyebrow"><Star className="h-3.5 w-3.5 text-ember" /> Reviews</span></Reveal>
          <Reveal delay={120}>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] text-navy md:text-5xl">
              Loved by 10,000+ Colorado homeowners.
            </h2>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-8 rounded-3xl border border-border bg-card p-6">
              <div className="flex items-center gap-4">
                <div className="font-display text-5xl font-semibold text-navy">4.9</div>
                <div>
                  <div className="flex text-ember">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}</div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">1,284 Google reviews</div>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-5 gap-1.5">
                {[92, 6, 1, 0.5, 0.5].map((w, k) => (
                  <div key={k} className="col-span-5 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="w-3 text-navy">{5 - k}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                      <div className="h-full rounded-full bg-ember" style={{ width: `${w}%` }} />
                    </div>
                    <span className="w-8 text-right">{w}%</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-navy to-navy-deep p-8 text-white lg:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-ember/20 blur-3xl" aria-hidden />
            <div className="relative">
              <div className="flex text-ember">{Array.from({ length: r.rating }).map((_, k) => <Star key={k} className="h-5 w-5 fill-current" />)}</div>
              <blockquote className="mt-6 font-display text-2xl leading-snug md:text-3xl">
                “{r.quote}”
              </blockquote>
              <div className="mt-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ember font-display text-lg font-semibold text-navy-deep">
                    {r.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </div>
                  <div>
                    <div className="font-semibold">{r.name}</div>
                    <div className="text-xs text-white/60">{r.loc}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={prev} aria-label="Previous review" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10">
                    <ArrowRight className="h-4 w-4 rotate-180" />
                  </button>
                  <button onClick={next} aria-label="Next review" className="flex h-11 w-11 items-center justify-center rounded-full bg-ember text-navy-deep transition hover:brightness-110">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================ FAQ */
const FAQS = [
  { q: "How long does a typical roof replacement take?", a: "Most residential re-roofs are completed in 1–3 days depending on size, complexity and weather. Larger custom homes and slate systems can take up to two weeks." },
  { q: "Do you handle insurance claims for storm damage?", a: "Yes. Our claims specialists have handled thousands of hail and wind claims. We meet the adjuster on-site, document every damage point and manage the paperwork end-to-end." },
  { q: "What warranty comes with a Summit roof?", a: "Every install includes a lifetime manufacturer warranty on materials plus our 25-year workmanship warranty — both transferable to a new homeowner." },
  { q: "Are you licensed and insured?", a: "Fully. Colorado license #RC-1929, $2M general liability, and 100% workers' compensation coverage on every crew member on your property." },
  { q: "Do you offer financing?", a: "Yes — plans start under $99/month, decisions in 60 seconds, and 0% APR promotional options are available for qualified homeowners." },
  { q: "What service areas do you cover?", a: "The full Denver metro and Front Range within a 50-mile radius of central Denver, including Boulder, Golden, Aurora, Lakewood, Centennial and more." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="container-x mx-auto max-w-5xl py-28 lg:py-36">
      <div className="text-center">
        <Reveal><span className="eyebrow"><MessageCircle className="h-3.5 w-3.5 text-ember" /> FAQ</span></Reveal>
        <Reveal delay={120}>
          <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl font-medium leading-[1.05] text-navy md:text-5xl">
            Answers before you ask.
          </h2>
        </Reveal>
      </div>
      <div className="mt-12 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition hover:bg-secondary/60"
                aria-expanded={isOpen}
              >
                <span className="font-display text-lg font-semibold text-navy md:text-xl">{f.q}</span>
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border transition ${isOpen ? "bg-ember text-white border-transparent rotate-45" : "text-navy"}`}>
                  <span className="text-lg leading-none">+</span>
                </span>
              </button>
              <div className={`grid overflow-hidden px-6 transition-all duration-500 ${isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="min-h-0 max-w-3xl text-muted-foreground">{f.a}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ============================================================ CONTACT */
function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="bg-cream/60 py-28 lg:py-36">
      <div className="container-x mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          {/* Info */}
          <Reveal>
            <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-navy-deep p-8 text-white lg:p-10">
              <div className="pointer-events-none absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-ember/25 blur-3xl" aria-hidden />
              <span className="eyebrow !border-white/20 !bg-white/10 !text-white w-fit"><Phone className="h-3.5 w-3.5 text-ember" /> Contact</span>
              <h2 className="mt-5 font-display text-3xl font-medium leading-[1.1] md:text-4xl">
                Book your free inspection today.
              </h2>
              <p className="mt-3 max-w-md text-white/70">
                Same-day scheduling available. A certified inspector will document every angle of your roof and email a full report within 24 hours.
              </p>

              <dl className="mt-10 space-y-5 text-sm">
                {[
                  { icon: Phone, k: "Direct line", v: "(555) 010-ROOF" },
                  { icon: LifeBuoy, k: "Emergency 24/7", v: "(555) 911-STORM" },
                  { icon: MessageCircle, k: "Email", v: "hello@summitroofing.example" },
                  { icon: MapPin, k: "Headquarters", v: "1200 Ridgeline Ave, Denver CO" },
                  { icon: Clock, k: "Office hours", v: "Mon–Sat · 7:00 AM – 7:00 PM" },
                ].map((c) => (
                  <div key={c.k} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-ember"><c.icon className="h-4 w-4" /></div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-white/60">{c.k}</dt>
                      <dd className="font-medium text-white">{c.v}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#" className="btn-ghost-light">
                  <MessageCircle className="h-4 w-4" /> WhatsApp us
                </a>
                <a href="tel:+15550107663" className="btn-ember">
                  <Phone className="h-4 w-4" /> Call now
                </a>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120}>
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="flex h-full flex-col rounded-[2rem] border border-border bg-card p-8 lg:p-10"
            >
              <div className="font-display text-2xl font-semibold text-navy">Request your free estimate</div>
              <p className="mt-1 text-sm text-muted-foreground">Tell us about your project. We'll respond within one business hour.</p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {[
                  { label: "Full name", type: "text", ph: "Jane Doe", req: true },
                  { label: "Phone", type: "tel", ph: "(555) 123-4567", req: true },
                  { label: "Email", type: "email", ph: "jane@example.com", req: true },
                  { label: "Property address", type: "text", ph: "1200 Ridgeline Ave, Denver CO", req: true },
                ].map((f) => (
                  <label key={f.label} className="block">
                    <span className="text-xs font-semibold uppercase tracking-widest text-slate-brand">{f.label}</span>
                    <input required={f.req} type={f.type} placeholder={f.ph}
                      className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-navy outline-none transition focus:border-ember focus:ring-2 focus:ring-ember/25" />
                  </label>
                ))}
                <label className="block sm:col-span-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-slate-brand">Roofing service</span>
                  <select className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-navy outline-none transition focus:border-ember focus:ring-2 focus:ring-ember/25">
                    <option>Free inspection</option>
                    <option>Roof replacement</option>
                    <option>Roof repair</option>
                    <option>Storm / hail damage</option>
                    <option>Commercial roofing</option>
                    <option>Emergency service</option>
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-slate-brand">Message</span>
                  <textarea rows={4} placeholder="Tell us about your project…"
                    className="mt-2 w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-navy outline-none transition focus:border-ember focus:ring-2 focus:ring-ember/25" />
                </label>
              </div>

              <button type="submit" className="btn-ember mt-8 w-full text-base">
                {sent ? "Thanks — we'll be in touch shortly!" : "Request free estimate"}
                {!sent && <ArrowRight className="h-4 w-4" />}
              </button>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                By submitting you agree to our privacy policy. We never share your info.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
