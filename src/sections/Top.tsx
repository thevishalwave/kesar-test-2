import { useState } from "react";
import { BRAND, IMG, PRODUCTS, STATS } from "../data";
import { Container, Reveal, SectionHead } from "../components/chrome";
import { DrinkArt } from "../components/art";
import { cn } from "../utils/cn";

/* ============================ 01 — HERO ============================ */
export function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-ink sm:min-h-[700px] lg:min-h-[780px]">
      <img
        src={IMG.hero}
        alt="Brass kettle pouring gud ki chai into a white porcelain cup on a dark wooden counter"
        width={1536}
        height={1024}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[72%_center] lg:object-[68%_center]"
      />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#241610_16%,rgba(36,22,16,.9)_50%,rgba(36,22,16,.6)_100%)] lg:bg-[linear-gradient(to_right,#241610_0%,rgba(36,22,16,.94)_34%,rgba(36,22,16,.55)_66%,rgba(36,22,16,.12)_100%)]"
        aria-hidden="true"
      />

      <Container className="pb-14 pt-28 sm:pb-16 lg:pb-24 lg:pt-36">
        <div className="max-w-[38rem]">
          <Reveal className="flex items-center gap-4">
            <span className="h-px w-10 bg-saffron" aria-hidden="true" />
            <span className="deva text-[15px] font-bold text-saffron sm:text-[17px]">{BRAND.heroKicker}</span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-5 text-[42px] font-semibold leading-[0.98] tracking-[-0.03em] text-ivory sm:text-[58px] lg:text-[76px]">
              Keshar
              <br />
              Amruttulya
              <span className="mt-3 block font-display text-[20px] font-normal italic tracking-normal text-saffron sm:text-[26px] lg:text-[32px]">
                Gud Ki Chai Franchise
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 border-l-2 border-saffron/70 pl-4 font-display text-[17px] italic leading-snug text-ivory/90 sm:text-[19px]">
              {BRAND.tagline}
            </p>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-6 max-w-[52ch] text-[15.5px] leading-[1.8] text-ivory/75 sm:text-[16.5px]">
              A complete gud ki chai outlet — counter, equipment, branding, recipe training and launch
              support — delivered as one defined package across a confirmed network of{" "}
              <strong className="font-bold text-ivory">{BRAND.outlets} outlets</strong> in{" "}
              <strong className="font-bold text-ivory">{BRAND.states} states</strong>.
            </p>
          </Reveal>

          <Reveal delay={280} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#enquiry" className="btn btn-primary">
              Apply for Franchise
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent("Hello Keshar Amruttulya, I would like to apply for a franchise.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              WhatsApp Us
            </a>
          </Reveal>

          <Reveal delay={340}>
            <dl className="mt-10 grid max-w-lg grid-cols-1 gap-px overflow-hidden rounded-lg border border-ivory/20 bg-ivory/20 sm:grid-cols-3">
              {[
                { k: "Outlets", v: BRAND.outlets, note: "Confirmed network" },
                { k: "States", v: BRAND.states, note: "Across India" },
                { k: "Investment", v: BRAND.investment, note: "+ GST per outlet" },
              ].map((f) => (
                <div
                  key={f.k}
                  className="flex items-baseline justify-between gap-3 bg-ink/70 px-4 py-3 backdrop-blur-sm sm:block sm:px-3 sm:py-3.5 sm:text-center"
                >
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-ivory/55">{f.k}</dt>
                  <dd className="tabular shrink-0 font-display text-[19px] font-semibold leading-tight text-saffron sm:mt-1 sm:text-[21px]">
                    {f.v}
                  </dd>
                  <dd className="hidden text-[10.5px] text-ivory/50 sm:mt-1 sm:block">{f.note}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ========================== 02 — ABOUT ============================= */
export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -left-3 -top-3 hidden h-full w-full rounded-lg border border-golden/50 sm:block" aria-hidden="true" />
              <img
                src={IMG.chaiMacro}
                alt="A cup of gud ki chai with jaggery chunks, cardamom and ginger on warm cream linen"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
                className="relative aspect-[4/3] w-full rounded-lg object-cover shadow-[0_40px_60px_-45px_rgba(56,36,23,1)]"
              />
              <div className="relative -mt-10 ml-6 max-w-[16rem] rounded-lg border border-linen bg-ivory p-4 shadow-[0_24px_44px_-34px_rgba(56,36,23,.9)] sm:ml-10">
                <p className="eyebrow">Brand identity</p>
                <p className="deva mt-2 text-[22px] font-bold leading-tight text-espresso">केशर अमृततुल्य</p>
                <p className="mt-1.5 text-[13.5px] leading-snug text-espresso/70">
                  Devanagari wordmark, saffron on cream, brass and brown.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHead
              num="02"
              kicker="About the brand"
              title={
                <>
                  Jaggery tea, served the same way in every outlet.
                </>
              }
              lead="Keshar Amruttulya is built around one drink done properly: gud ki chai. The brand brings a fixed recipe, a fixed menu, a fixed look and a fixed set of materials to every outlet, so a new partner opens something that already looks and tastes like the brand."
            />

            <Reveal className="grid gap-5 sm:grid-cols-2">
              <article className="card p-5">
                <p className="eyebrow">Our vision</p>
                <p className="mt-3 text-[15.5px] leading-[1.75] text-espresso/80">
                  To make Keshar Amruttulya the name people reach for when they want gud ki chai —
                  one consistent outlet at a time, across every state the brand operates in.
                </p>
              </article>
              <article className="card p-5">
                <p className="eyebrow">Our mission</p>
                <p className="mt-3 text-[15.5px] leading-[1.75] text-espresso/80">
                  To hand every franchise partner a complete, ready outlet: the recipe, the equipment,
                  the signage and the training, all held to one standard.
                </p>
              </article>
            </Reveal>

            <Reveal delay={80} className="mt-5">
              <div className="rounded-lg border border-linen bg-saffron/10 p-5">
                <p className="eyebrow">The story</p>
                <p className="mt-3 text-[15.5px] leading-[1.8] text-espresso/80">
                  The brand grew the straightforward way — one counter at a time, in towns and cities
                  where chai is already part of the day. Today that has become a confirmed network of{" "}
                  <strong className="font-bold text-espresso">{BRAND.outlets} outlets</strong> across{" "}
                  <strong className="font-bold text-espresso">{BRAND.states} states</strong>, with a menu
                  that runs from a ₹10 chai to a ₹40 cold coffee.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ========================= 03 — STATISTICS ========================= */
export function Stats() {
  return (
    <section id="stats" className="border-y border-linen bg-ivory py-20 md:py-24">
      <Container>
        <SectionHead
          num="03"
          kicker="Brand statistics"
          title="The numbers the brand confirms."
          lead="Only figures confirmed by Keshar Amruttulya are shown on this page. No income, return or profit is stated or implied anywhere on this website."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 70}>
              <article className="card card-hover flex h-full flex-col justify-between p-6">
                <p className="eyebrow">{s.label}</p>
                <p className="tabular mt-6 font-display text-[42px] font-semibold leading-none tracking-[-0.03em] text-espresso md:text-[52px]">
                  {s.prefix ?? ""}
                  {s.value}
                </p>
                <p className="mt-4 border-t border-linen pt-3 text-[13.5px] leading-snug text-espresso/65">
                  {s.note}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ========================== 04 — MENU ============================= */
const CATS = ["All", "Signature", "Hot tea", "Coffee", "Coolers"];

export function Products() {
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat);

  return (
    <section id="menu" className="py-20 md:py-28">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <SectionHead
            num="04"
            kicker="Products & menu"
            title="Nine drinks. One price list."
            lead="The standard Keshar Amruttulya menu, from the signature gud ki chai at ₹10 to cold coffee at ₹40. Prices shown are the supplied brand price list."
            className="lg:max-w-[640px]"
          />

          <Reveal delay={60} className="shrink-0">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter menu by category">
              {CATS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  aria-pressed={cat === c}
                  className={cn(
                    "rounded-full border px-4 py-2 text-[12.5px] font-bold uppercase tracking-[0.12em] transition-all duration-250",
                    cat === c
                      ? "border-espresso bg-espresso text-ivory"
                      : "border-linen bg-ivory text-espresso/70 hover:border-saffron hover:text-golden",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {list.length === 0 ? (
          <div className="card mt-10 p-10 text-center">
            <p className="font-display text-[20px] font-semibold">No items in this category yet.</p>
            <button type="button" onClick={() => setCat("All")} className="btn btn-outline mt-4">
              Show the full menu
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <Reveal key={p.name} delay={(i % 3) * 70}>
                <article className="card card-hover flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[4/3] bg-[radial-gradient(circle_at_50%_42%,#FFF9EC_0%,#F8EBCB_72%)]">
                    <DrinkArt p={p} />
                    <span className="absolute left-4 top-4 rounded-full border border-linen bg-ivory/90 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.18em] text-golden">
                      {p.cat}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-baseline">
                      <h3 className="text-[19px] font-semibold leading-tight tracking-[-0.01em]">{p.name}</h3>
                      <span className="leader" aria-hidden="true" />
                      <span className="tabular shrink-0 font-display text-[24px] font-semibold text-golden">
                        ₹{p.price}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[14.5px] leading-[1.7] text-espresso/70">{p.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={80} className="mt-8">
          <p className="text-[13.5px] text-espresso/60">
            Menu prices are as supplied by the brand and may vary by outlet. Vegetarian preparation
            standards follow the brand recipe.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
