import { useEffect, useRef, useState, type ReactNode } from "react";
import { BRAND, NAV, SECTIONS, waLink } from "../data";
import { Lockup, Mark, WhatsAppIcon, Chevron } from "./art";
import { cn } from "../utils/cn";

/* ------------------------------------------------------------------ */
/* Reveal on scroll                                                    */
/* ------------------------------------------------------------------ */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -5% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Comp = Tag as React.ElementType;
  return (
    <Comp
      ref={ref as never}
      className={cn("reveal", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Comp>
  );
}

/* ------------------------------------------------------------------ */
/* Active section tracking                                              */
/* ------------------------------------------------------------------ */
export function useActiveSection() {
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        let current: string = SECTIONS[0].id;
        for (const s of SECTIONS) {
          const el = document.getElementById(s.id);
          if (el && el.getBoundingClientRect().top <= 140) current = s.id;
        }
        // footer is last: pin to it when scrolled to the bottom
        if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 8) {
          current = SECTIONS[SECTIONS.length - 1].id;
        }
        setActive(current);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return active;
}

/* ------------------------------------------------------------------ */
/* Section heading — hairline rule, kicker, oversized outline numeral   */
/* ------------------------------------------------------------------ */
export function SectionHead({
  num,
  kicker,
  title,
  lead,
  light = false,
  className,
}: {
  num: string;
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn("mb-10 md:mb-14", className)}>
      <div
        className={cn(
          "flex items-start justify-between gap-6 border-t pt-5",
          light ? "border-ivory/25" : "border-linen",
        )}
      >
        <span className={cn("eyebrow pt-2", light && "eyebrow-light")}>{kicker}</span>
        <span
          className="outline-num shrink-0 text-[38px] md:text-[60px]"
          style={{ WebkitTextStroke: light ? "1.5px rgba(230,168,23,.7)" : "1.5px #dcbc72" }}
          aria-hidden="true"
        >
          {num}
        </span>
      </div>
      <h2
        className={cn(
          "mt-5 max-w-[19ch] text-[32px] font-semibold leading-[1.04] tracking-[-0.02em] sm:text-[40px] md:text-[52px]",
          light ? "text-ivory" : "text-espresso",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "mt-5 max-w-[64ch] text-[16px] leading-[1.75] md:text-[17.5px]",
            light ? "text-ivory/75" : "text-espresso/75",
          )}
        >
          {lead}
        </p>
      )}
    </Reveal>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1160px] px-5 sm:px-7 lg:px-9", className)}>{children}</div>;
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */
export function Header({ active }: { active: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = !scrolled && !open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
          scrolled
            ? "border-b border-linen bg-cream/95 backdrop-blur-md shadow-[0_10px_30px_-26px_rgba(56,36,23,.9)]"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4 md:h-20">
          <a
            href="#home"
            className="shrink-0"
            aria-label="Keshar Amruttulya — go to top"
            onClick={() => setOpen(false)}
          >
            <span className={cn("transition-opacity", light && "drop-shadow")}>
              <Lockup light={light} compact />
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-7">
              {NAV.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={cn(
                        "relative py-2 text-[13.5px] font-bold tracking-[0.06em] uppercase transition-colors",
                        light
                          ? isActive
                            ? "text-saffron"
                            : "text-ivory/85 hover:text-ivory"
                          : isActive
                            ? "text-golden"
                            : "text-espresso/70 hover:text-espresso",
                      )}
                    >
                      {item.label}
                      <span
                        className={cn(
                          "absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-saffron transition-all duration-300",
                          isActive ? "w-full" : "w-0",
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#enquiry"
              className="btn btn-primary hidden px-5 py-2.5 text-[13.5px] sm:inline-flex"
            >
              Apply for Franchise
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={cn(
                "grid h-11 w-11 place-items-center rounded-full border transition-colors lg:hidden",
                light
                  ? "border-ivory/40 text-ivory hover:border-saffron"
                  : "border-linen bg-ivory text-espresso hover:border-saffron",
              )}
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className={cn(
                    "absolute left-0 block h-[2px] w-full rounded bg-current transition-transform duration-300",
                    open ? "top-1.5 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-1.5 block h-[2px] w-full rounded bg-current transition-opacity duration-200",
                    open && "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block h-[2px] w-full rounded bg-current transition-transform duration-300",
                    open ? "top-1.5 -rotate-45" : "top-3",
                  )}
                />
              </span>
            </button>
          </div>
        </Container>
      </header>

      {/* mobile / tablet menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-40 overflow-y-auto bg-cream lg:hidden"
      >
        <div className="h-16 md:h-20" />
        <Container className="pb-14 pt-4">
          <p className="eyebrow mb-4">Contents</p>
          <ul className="divide-y divide-linen border-y border-linen">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-baseline gap-4 py-3.5 transition-colors",
                    active === s.id ? "text-golden" : "text-espresso hover:text-golden",
                  )}
                >
                  <span className="tabular w-7 shrink-0 text-[11px] font-bold tracking-[0.2em] text-golden/70">
                    {s.n}
                  </span>
                  <span className="font-display text-[19px] font-semibold">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3">
            <a href="#enquiry" onClick={() => setOpen(false)} className="btn btn-primary w-full">
              Apply for Franchise
            </a>
            <a href={waLink("Hello Keshar Amruttulya, I would like to know more about the franchise.")} target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full">
              <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>

          <div className="mt-7 flex flex-col gap-1.5 text-[15px] font-semibold">
            {BRAND.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="text-espresso/80 hover:text-golden">
                {p.label}
              </a>
            ))}
          </div>
        </Container>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Left index rail — the prospectus table of contents                  */
/* ------------------------------------------------------------------ */
export function IndexRail({ active }: { active: string }) {
  return (
    <nav
      aria-label="Section index"
      className="fixed left-0 top-1/2 z-40 hidden w-11 -translate-y-1/2 flex-col items-center gap-1 xl:flex"
    >
      <span className="mb-2 h-8 w-px bg-linen" aria-hidden="true" />
      {SECTIONS.map((s) => {
        const isActive = active === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={isActive ? "true" : undefined}
            className="group relative flex h-7 w-9 items-center justify-center"
          >
            <span
              className={cn(
                "tabular text-[10px] font-bold tracking-[0.06em] transition-colors",
                isActive ? "text-ink" : "text-espresso/40 group-hover:text-golden",
              )}
            >
              {s.n}
            </span>
            <span
              className={cn(
                "absolute left-0 h-[3px] w-[3px] rounded-full transition-all",
                isActive ? "bg-saffron" : "bg-transparent",
              )}
              aria-hidden="true"
            />
            <span className="pointer-events-none absolute left-[42px] top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-md border border-linen bg-ivory px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-espresso opacity-0 shadow-[0_12px_24px_-18px_rgba(56,36,23,.9)] transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              {s.label}
            </span>
          </a>
        );
      })}
      <span className="mt-2 h-8 w-px bg-linen" aria-hidden="true" />
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Floating actions                                                     */
/* ------------------------------------------------------------------ */
export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <a
        href="#home"
        aria-label="Scroll to top"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className={cn(
          "grid h-11 w-11 place-items-center rounded-full border border-linen bg-ivory text-espresso shadow-[0_14px_28px_-20px_rgba(56,36,23,.9)] transition-all duration-300 hover:border-saffron hover:text-golden",
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 15 6-6 6 6" />
        </svg>
      </a>

      <a
        href={waLink("Hello Keshar Amruttulya, I would like to apply for a franchise.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Keshar Amruttulya on WhatsApp"
        className="group flex items-center gap-2 rounded-full bg-[#1F7A4D] px-4 py-3 text-white shadow-[0_16px_30px_-18px_rgba(31,122,77,1)] transition-transform duration-300 hover:-translate-y-0.5"
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span className="hidden text-[13.5px] font-bold sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Footer — section 14                                                  */
/* ------------------------------------------------------------------ */
export function Footer() {
  return (
    <footer id="contact" className="relative bg-ink text-ivory">
      <div className="h-1 w-full bg-gradient-to-r from-saffron via-golden to-saffron" />
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Lockup light />
            <p className="mt-5 max-w-[38ch] text-[15.5px] leading-[1.75] text-ivory/70">
              Keshar Amruttulya is a gud ki chai franchise brand serving jaggery tea, coffee and coolers
              through a confirmed network of {BRAND.outlets} outlets across {BRAND.states} states in India.
            </p>
            <p className="deva mt-5 max-w-[30ch] text-[16px] leading-relaxed text-saffron/90">
              {BRAND.hindiLine}
            </p>
            <p className="mt-6 font-display text-[17px] italic leading-snug text-ivory/85">
              “{BRAND.tagline}”
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <p className="eyebrow-light mb-4">Explore</p>
            <ul className="space-y-2.5">
              {SECTIONS.slice(1, 13).map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="group flex items-baseline gap-3 text-[14.5px] text-ivory/70 transition-colors hover:text-saffron"
                  >
                    <span className="tabular text-[10px] font-bold text-ivory/35 group-hover:text-saffron/70">
                      {s.n}
                    </span>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="eyebrow-light mb-4">Franchise desk</p>
            <ul className="space-y-3">
              {BRAND.phones.map((p) => (
                <li key={p.tel}>
                  <a
                    href={`tel:${p.tel}`}
                    className="font-display text-[22px] font-semibold tabular text-ivory transition-colors hover:text-saffron"
                  >
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={waLink("Hello Keshar Amruttulya, I would like to apply for a franchise.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary px-5 py-2.5 text-[13.5px]"
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost px-5 py-2.5 text-[13.5px]"
              >
                Instagram
              </a>
            </div>

            <p className="mt-6 text-[13.5px] leading-relaxed text-ivory/55">
              Connect with the brand on{" "}
              <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="text-saffron underline-offset-4 hover:underline">
                Instagram
              </a>{" "}
              or call the franchise desk. Enquiries sent through this website open WhatsApp directly —
              nothing is stored on this site.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-ivory/55">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="text-[13px] text-ivory/55">
            Gud Ki Chai Franchise · {BRAND.outlets} Outlets · {BRAND.states} States
          </p>
        </div>
      </Container>

      {/* brand seal */}
      <div className="pointer-events-none absolute bottom-6 right-6 hidden opacity-15 lg:block" aria-hidden="true">
        <Mark className="h-28 w-28" />
      </div>
    </footer>
  );
}

/* Small shared affordance: the chevron used in accordions */
export { Chevron };
