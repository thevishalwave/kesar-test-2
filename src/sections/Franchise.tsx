import { BRAND, IMG, KITCHEN, PACKAGE, REQUIREMENTS, STEPS, WHY, waLink } from "../data";
import { Container, Reveal, SectionHead } from "../components/chrome";
import { SpecArt } from "../components/art";

/* ======================= 05 — WHY KESHAR ========================== */
export function Why() {
  return (
    <section id="why" className="border-y border-linen bg-ivory py-20 md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHead
                num="05"
                kicker="Why choose Keshar"
                title="What you actually get."
                lead="Brand advantages stated only from confirmed information — the network, the product, the package and the process."
              />
              <Reveal>
                <a href="#enquiry" className="btn btn-outline">
                  Start an enquiry
                </a>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ul className="border-t border-linen">
              {WHY.map((w, i) => (
                <Reveal key={w.n} delay={i * 60} as="li">
                  <div className="group grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-b border-linen py-6 transition-colors duration-300 hover:bg-saffron/8 sm:gap-x-8 md:py-7">
                    <span className="tabular font-display text-[26px] font-semibold leading-none text-golden/70 transition-colors duration-300 group-hover:text-golden md:text-[32px]">
                      {w.n}
                    </span>
                    <div>
                      <h3 className="text-[20px] font-semibold leading-snug tracking-[-0.01em] md:text-[23px]">
                        {w.title}
                      </h3>
                      <p className="mt-2 max-w-[62ch] text-[15.5px] leading-[1.75] text-espresso/75">
                        {w.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ===================== 06 — FRANCHISE INVESTMENT ================== */
export function Investment() {
  const covers = [
    "8-foot service counter, single-burner gas range, wash basin and 1.5 × 1.5 table",
    "Four serving trays, menu card, tea benefits print and six-piece frame set",
    "4 × 8 LED acrylic board and scrolling LED display for the shopfront",
    "Kitchen and crockery material, including brass pots and 24 printed ceramic cups",
    "Keshar brand statue, outlet setup, training and launch support",
  ];

  return (
    <section id="investment" className="relative isolate overflow-hidden bg-ink py-20 text-ivory md:py-28">
      <img
        src={IMG.steam}
        alt=""
        aria-hidden="true"
        width={1536}
        height={1024}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45"
      />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#241610_0%,rgba(36,22,16,.95)_45%,rgba(36,22,16,.72)_100%)]"
        aria-hidden="true"
      />

      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHead
              num="06"
              kicker="Franchise investment"
              title="One figure. One package."
              light
            />

            <Reveal>
              <div className="rounded-xl border border-saffron/45 bg-ivory/6 p-7 backdrop-blur-sm sm:p-9">
                <p className="eyebrow-light">Total investment</p>
                <p className="tabular mt-4 font-display text-[54px] font-semibold leading-none tracking-[-0.035em] text-saffron sm:text-[74px]">
                  ₹2,55,000
                </p>
                <p className="mt-3 text-[17px] font-bold uppercase tracking-[0.18em] text-ivory/85">
                  Plus GST
                </p>
                <div className="mt-6 h-px w-full bg-gradient-to-r from-saffron/70 to-transparent" />
                <p className="mt-5 text-[15.5px] leading-[1.8] text-ivory/75">
                  The investment covers the complete franchise package listed below, together with the
                  kitchen and crockery material, outlet setup, training and launch support.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#enquiry" className="btn btn-primary">
                Enquire about this package
              </a>
              <a href="#package" className="btn btn-ghost">
                See what’s included
              </a>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-7 border-l-2 border-saffron/60 pl-4 text-[13px] leading-[1.7] text-ivory/60">
                <strong className="font-bold text-ivory/85">Disclaimer:</strong> The investment figure of
                ₹2,55,000 + GST is as communicated by the brand. GST is charged extra. Final commercial
                terms, inclusions and any additional costs are confirmed only in the signed franchise
                agreement. This website does not state or guarantee any income, profit, return or
                payback period.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal className="rounded-xl border border-ivory/20 bg-ivory/5 p-7 backdrop-blur-sm sm:p-9">
              <p className="eyebrow-light">What the investment covers</p>
              <ul className="mt-6 space-y-4">
                {covers.map((c) => (
                  <li key={c} className="grid grid-cols-[auto_1fr] gap-3.5">
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-saffron">
                      <svg viewBox="0 0 24 24" className="h-3 w-3 text-ink" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 13 4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-[15.5px] leading-[1.7] text-ivory/85">{c}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-lg border border-ivory/20 bg-ink/60 p-5">
                <p className="text-[14.5px] leading-[1.75] text-ivory/70">
                  Want the full list read out to you? Call the franchise desk or send a message —
                  no obligation, no stored data.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {BRAND.phones.map((p) => (
                    <a
                      key={p.tel}
                      href={`tel:${p.tel}`}
                      className="tabular rounded-full border border-saffron/50 px-4 py-2 text-[14px] font-bold text-saffron transition-colors hover:bg-saffron hover:text-ink"
                    >
                      {p.label}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* =================== 07 — COMPLETE FRANCHISE PACKAGE ============== */
export function PackageSection() {
  return (
    <section id="package" className="py-20 md:py-28">
      <Container>
        <SectionHead
          num="07"
          kicker="Complete franchise package"
          title="Eleven items, delivered as one."
          lead="Every item below is part of the Keshar Amruttulya franchise package. Items with a photograph use the supplied brand visual; the rest are drawn to scale as technical illustrations."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PACKAGE.map((item, i) => (
            <Reveal key={item.code} delay={(i % 3) * 70}>
              <article className="card card-hover flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                  {item.img ? (
                    <img
                      src={item.img}
                      alt={`${item.title} supplied with the Keshar Amruttulya franchise package`}
                      width={1536}
                      height={1024}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <SpecArt kind={item.art} className="h-full w-full" />
                  )}
                  <span className="tabular absolute left-3 top-3 rounded border border-linen bg-ivory/95 px-2 py-1 text-[10px] font-bold tracking-[0.14em] text-golden">
                    {item.code}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-[18px] font-semibold leading-snug tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.7] text-espresso/70">{item.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={60} className="mt-8 flex flex-col gap-4 rounded-lg border border-linen bg-saffron/10 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[60ch] text-[14.5px] leading-[1.7] text-espresso/80">
            Package contents are supplied as one lot against the franchise agreement. Exact models and
            specifications are confirmed in your document set.
          </p>
          <a href="#enquiry" className="btn btn-primary shrink-0">
            Request the full list
          </a>
        </Reveal>
      </Container>
    </section>
  );
}

/* ================= 08 — KITCHEN AND CROCKERY MATERIAL ============= */
export function Kitchen() {
  return (
    <section id="kitchen" className="border-y border-linen bg-ivory py-20 md:py-28">
      <Container>
        <SectionHead
          num="08"
          kicker="Kitchen & crockery material"
          title="The tools behind the counter."
          lead="Kitchen and crockery material supplied with the package, listed with quantities as communicated by the brand."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <img
                src={IMG.crockery}
                alt="Brass pots, stainless steel thermoses and a stack of ceramic cups supplied for the outlet"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-lg object-cover shadow-[0_40px_60px_-45px_rgba(56,36,23,1)]"
              />
              <p className="mt-4 text-[13.5px] leading-relaxed text-espresso/65">
                Brass vessels, thermoses and the printed ceramic cup set — the crockery a Keshar
                outlet starts with.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-linen bg-cream">
              <div className="flex items-center justify-between border-b border-linen bg-espresso px-5 py-3">
                <span className="eyebrow-light">Equipment ledger</span>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ivory/60">
                  Qty
                </span>
              </div>
              <ul>
                {KITCHEN.map((k, i) => (
                  <Reveal
                    key={k.item}
                    delay={Math.min(i * 40, 240)}
                    as="li"
                    className={i % 2 ? "bg-ivory/70" : "bg-transparent"}
                  >
                    <div className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-linen/70 px-5 py-3.5 last:border-b-0">
                      <div>
                        <p className="text-[15.5px] font-semibold leading-snug">{k.item}</p>
                        <p className="mt-0.5 text-[13px] leading-snug text-espresso/60">{k.note}</p>
                      </div>
                      <span className="tabular rounded-full border border-golden/45 bg-saffron/15 px-3 py-1 text-[13px] font-bold text-golden">
                        {k.qty}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>

            <Reveal delay={60} className="mt-5">
              <a href="#enquiry" className="btn btn-outline">
                Confirm the full material list
              </a>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ==================== 09 — BOOKING PROCESS ======================== */
export function Process() {
  return (
    <section id="process" className="py-20 md:py-28">
      <Container>
        <SectionHead
          num="09"
          kicker="Franchise booking process"
          title="Seven steps, start to launch."
          lead="The same sequence every Keshar Amruttulya partner follows, from the first enquiry to opening day."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => {
            const last = i === STEPS.length - 1;
            return (
              <Reveal key={s.n} delay={(i % 3) * 70} className={last ? "sm:col-span-2 lg:col-span-3" : undefined}>
                <article
                  className={`card card-hover flex h-full flex-col p-6 ${
                    last ? "border-saffron! bg-saffron/12" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`tabular grid h-11 w-11 shrink-0 place-items-center rounded-full font-display text-[18px] font-bold ${
                        last ? "bg-saffron text-ink" : "bg-espresso text-ivory"
                      }`}
                    >
                      {s.n}
                    </span>
                    <span className="h-px flex-1 bg-linen" aria-hidden="true" />
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-golden">
                      Step {s.n} of {STEPS.length}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[21px] font-semibold leading-snug tracking-[-0.01em]">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.75] text-espresso/75">{s.body}</p>

                  {last && (
                    <div className="mt-5 flex flex-wrap gap-3 border-t border-golden/40 pt-5">
                      <a href="#enquiry" className="btn btn-primary">
                        Begin step one
                      </a>
                      <a
                        href={waLink("Hello Keshar Amruttulya, I want to start the franchise process.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                      >
                        Message on WhatsApp
                      </a>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* ===================== 10 — REQUIREMENTS ========================== */
export function Requirements() {
  return (
    <section id="requirements" className="border-y border-linen bg-ivory py-20 md:py-28">
      <Container>
        <SectionHead
          num="10"
          kicker="Franchise requirements"
          title="What you need to open."
          lead="Only the conditions confirmed by the brand are listed. Where a specific figure — such as exact carpet area or the document list — is not published, it is confirmed with you during documentation and location review."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {REQUIREMENTS.map((group, i) => (
            <Reveal key={group.title} delay={i * 70}>
              <article className="card flex h-full flex-col p-6">
                <div className="flex items-baseline justify-between gap-3 border-b border-linen pb-4">
                  <h3 className="text-[21px] font-semibold tracking-[-0.01em]">{group.title}</h3>
                  <span className="tabular font-display text-[15px] font-bold text-golden">
                    0{i + 1}
                  </span>
                </div>
                <ul className="mt-5 space-y-3.5">
                  {group.items.map((it) => (
                    <li key={it} className="grid grid-cols-[auto_1fr] gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" aria-hidden="true" />
                      <span className="text-[15px] leading-[1.7] text-espresso/78">{it}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80} className="mt-6 rounded-lg border border-linen bg-cream p-5">
          <p className="text-[14.5px] leading-[1.75] text-espresso/78">
            <strong className="font-bold text-espresso">Please note:</strong> requirements can differ by
            city and by property. Nothing on this page replaces the location review or the signed
            agreement. Speak to the franchise desk for the conditions that apply to your site.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
