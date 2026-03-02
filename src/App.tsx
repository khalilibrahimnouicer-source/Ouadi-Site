import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronRight, Menu, X, Sparkles, Radar, Shield, Zap, LineChart, Cpu } from "lucide-react";
import { content } from "./content";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

function useReducedMotionFlag() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(!!mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);
  return reduced;
}

function SmoothScrollAnchor({
  href,
  children,
  className,
  onClick,
}: {
  href: string;
  children: any;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        const id = href.startsWith("#") ? href.slice(1) : "";
        if (!id) return;
        const el = document.getElementById(id);
        if (!el) return;
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        onClick?.();
      }}
    >
      {children}
    </a>
  );
}

function CursorGlow() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--x", `${e.clientX}px`);
        el.style.setProperty("--y", `${e.clientY}px`);
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <div ref={ref} className="cursor-glow pointer-events-none fixed inset-0 z-[1]" aria-hidden="true" />;
}

function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-ink-950" />
      <div className="absolute inset-0 opacity-70">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      <div className="absolute inset-0 opacity-[0.18]">
        <div className="gridlines" />
      </div>

      <div className="absolute inset-0 opacity-[0.10] mix-blend-overlay">
        <div className="grain animate-grain" />
      </div>

      <div className="absolute inset-0 vignette" />
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-white/10 bg-ink-950/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-white/10 p-[1px] shadow-glass">
              <div className="flex h-full w-full items-center justify-center rounded-2xl bg-gradient-to-br from-white/10 to-white/0">
                <Sparkles className="h-4 w-4 text-neon-500" />
              </div>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-wide">{content.brand.name}</div>
              <div className="text-[11px] text-white/60">{content.brand.tagline}</div>
            </div>
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            {content.nav.map((it) => (
              <SmoothScrollAnchor
                key={it.href}
                href={it.href}
                className="text-sm text-white/75 transition hover:text-white"
              >
                {it.label}
              </SmoothScrollAnchor>
            ))}
            <a
              className="group inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 text-sm font-medium text-white shadow-soft ring-1 ring-white/10 transition hover:bg-white/15"
              href="#contact"
            >
              Start
              <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
          </nav>

          <button
            className="inline-flex items-center justify-center rounded-2xl bg-white/10 p-2 ring-1 ring-white/10 transition hover:bg-white/15 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: easeOutExpo }}
              className="md:hidden"
            >
              <div className="mx-auto max-w-6xl px-4 pb-4 pt-1">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur-xl">
                  <div className="flex flex-col">
                    {content.nav.map((it) => (
                      <SmoothScrollAnchor
                        key={it.href}
                        href={it.href}
                        className="rounded-2xl px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
                        onClick={() => setOpen(false)}
                      >
                        {it.label}
                      </SmoothScrollAnchor>
                    ))}
                    <a
                      href="#contact"
                      onClick={() => setOpen(false)}
                      className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/10 hover:bg-white/15"
                    >
                      Start
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.2 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-gradient-to-r from-neon-500 via-aura-500 to-white/40"
    />
  );
}

function Pill({ icon, label }: { icon: any; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/75 backdrop-blur-md">
      {icon}
      <span>{label}</span>
    </div>
  );
}

function SectionLabel({ children }: { children: any }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs text-white/70 ring-1 ring-white/10">
      <span className="h-1.5 w-1.5 rounded-full bg-neon-500" />
      {children}
    </div>
  );
}

function Card({ children, className }: { children: any; className?: string }) {
  return (
    <div className={cn("rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl", className)}>
      {children}
    </div>
  );
}

function Hero() {
  const reduced = useReducedMotionFlag();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 400], [0, -30]);
  const opacity = useTransform(scrollY, [0, 320], [1, 0.85]);

  return (
    <section id="overview" className="relative z-10">
      <div className="mx-auto max-w-6xl px-4 pt-12 md:pt-20">
        <motion.div style={{ y: reduced ? 0 : y, opacity }} className="relative">
          <div className="absolute -inset-x-4 -top-8 -bottom-10 -z-10 rounded-[2.5rem] bg-gradient-to-b from-white/10 via-white/0 to-white/0 blur-2xl" />
          <div className="flex flex-col items-start gap-6">
            <div className="flex flex-wrap gap-2">
              <Pill icon={<Radar className="h-3.5 w-3.5 text-neon-500" />} label="Private LTE / 5G" />
              <Pill icon={<Shield className="h-3.5 w-3.5 text-aura-300" />} label="Security-first" />
              <Pill icon={<Zap className="h-3.5 w-3.5 text-neon-500" />} label="Performance budgeted" />
              <Pill icon={<Cpu className="h-3.5 w-3.5 text-aura-300" />} label="Edge-ready" />
            </div>

            <motion.h1
              initial={reduced ? undefined : { opacity: 0, y: 18 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: easeOutExpo }}
              className="max-w-3xl text-balance text-4xl font-semibold tracking-tight md:text-6xl"
            >
              {content.hero.headline}
            </motion.h1>

            <motion.p
              initial={reduced ? undefined : { opacity: 0, y: 14 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: easeOutExpo }}
              className="max-w-2xl text-pretty text-base leading-relaxed text-white/70 md:text-lg"
            >
              {content.hero.subhead}
            </motion.p>

            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 10 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: easeOutExpo }}
              className="flex flex-col items-start gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-3xl bg-white px-5 py-3 text-sm font-semibold text-ink-950 shadow-soft transition hover:-translate-y-0.5 hover:shadow-glass"
              >
                {content.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>

              <SmoothScrollAnchor
                href="#capabilities"
                className="inline-flex items-center justify-center gap-2 rounded-3xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white/85 backdrop-blur-xl transition hover:bg-white/10"
              >
                {content.hero.ctaSecondary}
                <ChevronRight className="h-4 w-4" />
              </SmoothScrollAnchor>

              <div className="text-xs text-white/55">{content.hero.note}</div>
            </motion.div>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-4">
          {content.stats.map((s, idx) => (
            <motion.div
              key={s.label}
              initial={reduced ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: easeOutExpo }}
            >
              <Card className="relative overflow-hidden">
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-neon-500/10 blur-2xl" />
                <div className="text-3xl font-semibold tracking-tight">{s.kpi}</div>
                <div className="mt-1 text-sm text-white/70">{s.label}</div>
                <div className="mt-3 text-xs text-white/50">{s.hint}</div>
                <div className="mt-5 h-px w-full bg-white/10" />
                <div className="mt-3 text-xs text-white/55">Measured • Monitored • Improved</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  const reduced = useReducedMotionFlag();

  const icons = useMemo(
    () => [
      <Radar className="h-4 w-4 text-neon-500" />,
      <LineChart className="h-4 w-4 text-aura-300" />,
      <Zap className="h-4 w-4 text-neon-500" />,
    ],
    []
  );

  return (
    <section id="capabilities" className="relative z-10">
      <div className="mx-auto max-w-6xl px-4 pt-16 md:pt-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>Capabilities</SectionLabel>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
              A motion-first layout that still feels professional.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
              The point is not random animation. It’s hierarchy, rhythm, and micro-feedback — so the user glides through
              the page and knows what to do next.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-white/55">
            <span className="h-1.5 w-1.5 rounded-full bg-neon-500" />
            <span>Reduced motion supported</span>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {content.capabilities.map((c, idx) => (
            <motion.div
              key={c.title}
              initial={reduced ? undefined : { opacity: 0, y: 14 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: easeOutExpo }}
            >
              <Card className="relative overflow-hidden">
                <div className="absolute -left-20 -top-20 h-52 w-52 rounded-full bg-aura-500/10 blur-3xl" />
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <div className="rounded-2xl bg-white/10 p-2 ring-1 ring-white/10">{icons[idx]}</div>
                  {c.title}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{c.desc}</p>
                <ul className="mt-4 space-y-2 text-sm text-white/70">
                  {c.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-neon-500/80" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="relative h-9 w-full overflow-hidden rounded-xl bg-gradient-to-r from-white/5 to-white/0">
                    <div className="absolute inset-y-0 left-0 w-1/3 rounded-xl bg-white/10" />
                    <div className="absolute inset-0">
                      <div className="h-full w-1/2 -translate-x-1/2 animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    </div>
                  </div>
                  <div className="mt-2 text-[11px] text-white/55">A subtle “alive” indicator — not a gimmick.</div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCases() {
  const reduced = useReducedMotionFlag();

  return (
    <section id="use-cases" className="relative z-10">
      <div className="mx-auto max-w-6xl px-4 pt-16 md:pt-24">
        <div className="flex flex-col gap-3">
          <SectionLabel>Use Cases</SectionLabel>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Built for industries with money *and* innovation velocity.
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
            Private networks thrive where downtime is expensive and the environment is harsh. This section is intentionally
            skimmable: short, concrete, decision-maker friendly.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {content.useCases.map((u, idx) => (
            <motion.div
              key={u.title}
              initial={reduced ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-90px" }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease: easeOutExpo }}
            >
              <Card className="group relative overflow-hidden">
                <div className="absolute -right-24 -bottom-24 h-56 w-56 rounded-full bg-neon-500/10 blur-3xl transition group-hover:bg-neon-500/15" />
                <div className="flex items-center justify-between gap-3">
                  <div className="text-base font-semibold">{u.title}</div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-2 text-white/70 transition group-hover:bg-white/10">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{u.desc}</p>

                <div className="mt-6 flex items-center gap-2 text-xs text-white/55">
                  <span className="h-1.5 w-1.5 rounded-full bg-neon-500" />
                  <span>Security • Coverage • Adoption</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Insights() {
  const reduced = useReducedMotionFlag();

  return (
    <section id="insights" className="relative z-10">
      <div className="mx-auto max-w-6xl px-4 pt-16 md:pt-24">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>Insights</SectionLabel>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Short posts. Strong opinions. No bloat.</h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
            aria-label="View all"
          >
            View all
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {content.insights.map((i, idx) => (
            <motion.div
              key={i.title}
              initial={reduced ? undefined : { opacity: 0, y: 12 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease: easeOutExpo }}
            >
              <Card className="relative h-full overflow-hidden">
                <div className="absolute -left-24 -bottom-24 h-56 w-56 rounded-full bg-aura-500/10 blur-3xl" />
                <div className="text-sm font-semibold">{i.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{i.desc}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-xs text-white/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-neon-500/90" />
                  <span>2 min read</span>
                  <span className="text-white/25">•</span>
                  <span>Opinionated</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const reduced = useReducedMotionFlag();
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative z-10 pb-16 md:pb-24">
      <div className="mx-auto max-w-6xl px-4 pt-16 md:pt-24">
        <div className="grid gap-4 md:grid-cols-5">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 12 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-90px" }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="md:col-span-2"
          >
            <Card className="h-full">
              <SectionLabel>Contact</SectionLabel>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{content.contact.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{content.contact.desc}</p>

              <div className="mt-6 space-y-3 text-sm text-white/70">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-neon-500/90" />
                  <span>Fast reply if your message is specific.</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-aura-400/90" />
                  <span>No spam. No “discovery call” theater.</span>
                </div>
              </div>

              <div className="mt-8 text-xs text-white/55">{content.contact.footer}</div>
            </Card>
          </motion.div>

          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 12 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-90px" }}
            transition={{ duration: 0.7, delay: 0.06, ease: easeOutExpo }}
            className="md:col-span-3"
          >
            <Card className="relative overflow-hidden">
              <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-neon-500/10 blur-3xl" />
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                  window.setTimeout(() => setSent(false), 2500);
                }}
                className="relative space-y-4"
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <div className="mb-2 text-xs text-white/60">{content.contact.fields.email}</div>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      className="w-full rounded-2xl border border-white/10 bg-ink-900/50 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none ring-0 transition focus:border-white/25 focus:bg-ink-900/70"
                    />
                  </label>

                  <label className="block">
                    <div className="mb-2 text-xs text-white/60">Company</div>
                    <input
                      type="text"
                      placeholder="Optional"
                      className="w-full rounded-2xl border border-white/10 bg-ink-900/50 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-white/25 focus:bg-ink-900/70"
                    />
                  </label>
                </div>

                <label className="block">
                  <div className="mb-2 text-xs text-white/60">{content.contact.fields.message}</div>
                  <textarea
                    required
                    placeholder="3 lines max. What are you building? What do you want?"
                    rows={5}
                    className="w-full resize-none rounded-2xl border border-white/10 bg-ink-900/50 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-white/25 focus:bg-ink-900/70"
                  />
                </label>

                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2 rounded-3xl bg-white px-5 py-3 text-sm font-semibold text-ink-950 shadow-soft transition hover:-translate-y-0.5 hover:shadow-glass"
                  >
                    {content.contact.submit}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </button>

                  <AnimatePresence>
                    {sent && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.35, ease: easeOutExpo }}
                        className="text-sm text-neon-500"
                      >
                        Sent. (Demo)
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="text-xs text-white/55">Tip: connect this form to your backend (POST) or a provider.</div>
                </div>
              </form>
            </Card>
          </motion.div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <div className="text-xs text-white/55">{content.footer.copyright}</div>
          <div className="flex flex-wrap items-center gap-4">
            {content.footer.links.map((l) => (
              <a key={l.label} href={l.href} className="text-xs text-white/60 transition hover:text-white">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Background />
      <CursorGlow />
      <ProgressBar />
      <Navbar />
      <main>
        <Hero />
        <Capabilities />
        <UseCases />
        <Insights />
        <Contact />
      </main>
    </div>
  );
}
