import { useState, type FormEvent } from "react";
import { BRAND, FAQS, GALLERY, waLink } from "../data";
import { Container, Reveal, SectionHead } from "../components/chrome";
import { Chevron, WhatsAppIcon } from "../components/art";
import { cn } from "../utils/cn";

/* ========================== 11 — GALLERY ========================== */
export function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-28">
      <Container>
        <SectionHead
          num="11"
          kicker="Brand & outlet gallery"
          title="The look of a Keshar outlet."
          lead="Storefront, equipment, kitchen and branding visuals. These are brand and package visuals prepared for V2.0 — verified photographs of actual franchise outlets will replace them as they are supplied, and are not represented here as real locations."
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {GALLERY.map((g, i) => (
            <Reveal key={g.caption} delay={(i % 4) * 60}>
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-linen bg-cream">
                <img
                  src={g.src}
                  alt={g.caption}
                  width={1536}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[700ms] ease-out group-hover:scale-[1.06]"
                />
                <div
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(36,22,16,.92)_0%,rgba(36,22,16,.35)_42%,rgba(36,22,16,0)_75%)]"
                  aria-hidden="true"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-3.5">
                  <span className="block text-[9.5px] font-bold uppercase tracking-[0.2em] text-saffron">
                    {g.tag}
                  </span>
                  <span className="mt-1 block text-[13.5px] font-semibold leading-snug text-ivory">
                    {g.caption}
                  </span>
                </figcaption>
                <span
                  className="absolute right-3 top-3 rounded-full border border-ivory/40 bg-ink/50 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-ivory/85 backdrop-blur-sm"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={60} className="mt-7">
          <div className="flex flex-col gap-4 rounded-lg border border-linen bg-ivory p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[62ch] text-[14.5px] leading-[1.7] text-espresso/78">
              Have actual outlet photographs to add? Send them on WhatsApp and they will be placed in
              this gallery in the next update.
            </p>
            <a
              href={waLink("Hello Keshar Amruttulya, I would like to send outlet photographs for the website gallery.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline shrink-0"
            >
              <WhatsAppIcon className="h-4 w-4" /> Send photos
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* =========================== 12 — FAQ ============================= */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-y border-linen bg-ivory py-20 md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHead
                num="12"
                kicker="Frequently asked"
                title="Questions, answered plainly."
                lead="Investment, package contents, application, training, location, equipment and support."
              />
              <Reveal>
                <a
                  href={waLink("Hello Keshar Amruttulya, I have a question about the franchise.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
                </a>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-lg border border-linen bg-cream">
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div key={f.q} className="border-b border-linen last:border-b-0">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${i}`}
                        id={`faq-btn-${i}`}
                        className={cn(
                          "flex w-full items-start gap-4 px-5 py-5 text-left transition-colors duration-250",
                          isOpen ? "bg-saffron/14" : "hover:bg-saffron/8",
                        )}
                      >
                        <span className="tabular mt-1 shrink-0 text-[11px] font-bold tracking-[0.16em] text-golden">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 text-[16.5px] font-semibold leading-snug md:text-[17.5px]">
                          {f.q}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300",
                            isOpen
                              ? "rotate-180 border-espresso bg-espresso text-ivory"
                              : "border-linen bg-ivory text-espresso",
                          )}
                          aria-hidden="true"
                        >
                          <Chevron className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-btn-${i}`}
                      className={cn(
                        "grid transition-[grid-template-rows] duration-400 ease-out",
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 pl-[3.4rem] text-[15.5px] leading-[1.8] text-espresso/78">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <Reveal delay={60} className="mt-6">
              <p className="text-[13.5px] leading-relaxed text-espresso/65">
                Answers reflect the information published on this page. Commercial terms are confirmed
                only in the franchise agreement.
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ====================== 13 — ENQUIRY FORM ======================== */
type Errors = Partial<Record<"name" | "mobile" | "city" | "state" | "message", string>>;

const STATES = [
  "Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi NCT", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
  "Odisha", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana", "Uttar Pradesh", "Uttarakhand",
  "West Bengal", "Other / Union Territory",
];

const fieldBase =
  "w-full rounded-lg border bg-ivory px-4 py-3 text-[15.5px] text-espresso placeholder:text-espresso/40 transition-colors duration-200 focus:border-saffron focus:outline-none";

export function Enquiry() {
  const [form, setForm] = useState({ name: "", mobile: "", city: "", state: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k as keyof Errors]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = "Please enter your full name.";
    const mobile = form.mobile.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(mobile)) e.mobile = "Enter a valid 10-digit Indian mobile number.";
    if (!form.city.trim()) e.city = "Please enter your city.";
    if (!form.state) e.state = "Please select your state.";
    if (form.message.length > 500) e.message = "Please keep the message under 500 characters.";
    return e;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = document.querySelector<HTMLElement>("[data-invalid='true']");
      first?.focus();
      return;
    }

    const text = [
      "Keshar Amruttulya franchise enquiry",
      "",
      `Name: ${form.name.trim()}`,
      `Mobile: ${form.mobile.trim()}`,
      `City: ${form.city.trim()}`,
      `State: ${form.state}`,
      ...(form.message.trim() ? [`Message: ${form.message.trim()}`] : []),
    ].join("\n");

    const url = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`;
    setSent(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const field = (
    id: keyof typeof form,
    label: string,
    props: Record<string, unknown> = {},
    hint?: string,
  ) => (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[12px] font-bold uppercase tracking-[0.14em] text-espresso/70">
        {label}
      </label>
      <input
        id={id}
        name={id}
        data-invalid={errors[id as keyof Errors] ? "true" : undefined}
        aria-invalid={errors[id as keyof Errors] ? "true" : undefined}
        aria-describedby={errors[id as keyof Errors] ? `${id}-error` : undefined}
        value={form[id]}
        onChange={set(id)}
        className={cn(fieldBase, errors[id as keyof Errors] ? "border-[#B4442F]" : "border-linen")}
        {...props}
      />
      {errors[id as keyof Errors] ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[13px] font-semibold text-[#B4442F]">
          {errors[id as keyof Errors]}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-[12.5px] text-espresso/55">{hint}</p>
      ) : null}
    </div>
  );

  return (
    <section id="enquiry" className="py-20 md:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHead
              num="13"
              kicker="Franchise enquiry"
              title="Start the conversation."
              lead="Fill the form and it opens WhatsApp with your details ready to send to the franchise desk. This website has no server — nothing you type is stored here."
            />

            <Reveal className="space-y-3">
              <a
                href={`tel:${BRAND.phones[0].tel}`}
                className="flex items-center justify-between gap-4 rounded-lg border border-linen bg-ivory px-5 py-4 transition-colors duration-300 hover:border-saffron"
              >
                <span>
                  <span className="eyebrow block">Call the franchise desk</span>
                  <span className="tabular mt-1 block font-display text-[21px] font-semibold">
                    {BRAND.phones[0].label}
                  </span>
                </span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-saffron text-ink" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                  </svg>
                </span>
              </a>
              <a
                href={`tel:${BRAND.phones[1].tel}`}
                className="tabular flex items-center justify-between gap-4 rounded-lg border border-linen bg-ivory px-5 py-4 text-[17px] font-semibold transition-colors duration-300 hover:border-saffron"
              >
                {BRAND.phones[1].label}
                <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-golden">
                  Alternate
                </span>
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <div className="card overflow-hidden rounded-xl! border-golden/40">
                <div className="flex items-center justify-between bg-espresso px-6 py-4">
                  <span className="eyebrow-light">Franchise enquiry form</span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ivory/55">
                    All fields required
                  </span>
                </div>

                {sent ? (
                  <div className="p-6 text-center sm:p-9">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-saffron text-ink">
                      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m5 13 4 4L19 7" />
                      </svg>
                    </span>
                    <h3 className="mt-5 text-[24px] font-semibold">Your details are ready.</h3>
                    <p className="mx-auto mt-3 max-w-[46ch] text-[15.5px] leading-[1.75] text-espresso/75">
                      WhatsApp should have opened with your message to the Keshar Amruttulya franchise
                      desk. If it did not, use the button below. Nothing has been stored on this
                      website.
                    </p>
                    <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                      <a href={sent} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                        <WhatsAppIcon className="h-4 w-4" /> Open WhatsApp again
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSent(null);
                          setForm({ name: "", mobile: "", city: "", state: "", message: "" });
                        }}
                        className="btn btn-outline"
                      >
                        Send another enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} noValidate className="grid gap-4 p-6 sm:p-7">
                    <div className="grid gap-4 sm:grid-cols-2">
                      {field("name", "Full name", { type: "text", autoComplete: "name", placeholder: "Your full name" })}
                      {field("mobile", "Mobile number", {
                        type: "tel",
                        inputMode: "numeric",
                        autoComplete: "tel-national",
                        placeholder: "10-digit mobile",
                        maxLength: 14,
                      }, "Valid Indian mobile number, e.g. 98765 43210")}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {field("city", "City", { type: "text", autoComplete: "address-level2", placeholder: "Your city" })}
                      <div>
                        <label htmlFor="state" className="mb-1.5 block text-[12px] font-bold uppercase tracking-[0.14em] text-espresso/70">
                          State
                        </label>
                        <select
                          id="state"
                          name="state"
                          data-invalid={errors.state ? "true" : undefined}
                          aria-invalid={errors.state ? "true" : undefined}
                          aria-describedby={errors.state ? "state-error" : undefined}
                          value={form.state}
                          onChange={set("state")}
                          className={cn(
                            fieldBase,
                            "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23382417%22 stroke-width=%222.4%22 stroke-linecap=%22round%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px_18px] bg-[right_1rem_center] bg-no-repeat pr-10",
                            errors.state ? "border-[#B4442F]" : "border-linen",
                          )}
                        >
                          <option value="">Select your state</option>
                          {STATES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        {errors.state && (
                          <p id="state-error" role="alert" className="mt-1.5 text-[13px] font-semibold text-[#B4442F]">
                            {errors.state}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="mb-1.5 block text-[12px] font-bold uppercase tracking-[0.14em] text-espresso/70">
                        Message <span className="font-medium normal-case tracking-normal text-espresso/45">(optional)</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={set("message")}
                        data-invalid={errors.message ? "true" : undefined}
                        aria-invalid={errors.message ? "true" : undefined}
                        placeholder="Tell us about the location you have in mind, or any question about the package."
                        className={cn(
                          fieldBase,
                          "resize-y",
                          errors.message ? "border-[#B4442F]" : "border-linen",
                        )}
                      />
                      {errors.message ? (
                        <p role="alert" className="mt-1.5 text-[13px] font-semibold text-[#B4442F]">
                          {errors.message}
                        </p>
                      ) : (
                        <p className="mt-1.5 text-[12.5px] text-espresso/55">{form.message.length}/500</p>
                      )}
                    </div>

                    <div className="mt-1 flex flex-col gap-3 border-t border-linen pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="max-w-[38ch] text-[12.5px] leading-relaxed text-espresso/60">
                        Submitting opens WhatsApp. No data is sent to or stored on this website.
                      </p>
                      <button type="submit" className="btn btn-primary shrink-0">
                        <WhatsAppIcon className="h-4 w-4" /> Send enquiry
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
