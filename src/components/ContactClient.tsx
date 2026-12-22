"use client";

import { useState, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus, ChevronDown } from "lucide-react";
import { RevealText } from "./RevealText";
import { IMAGES, SALON_INFO, FAQS } from "@/lib/aura-data";

const EASE = [0.22, 1, 0.36, 1] as const;

const INTEREST_OPTIONS = [
  "Diamond engagement rings",
  "Diamond earrings",
  "Diamond necklaces and pendants",
  "A bespoke solitaire",
  "Care and resizing",
];

const FIELD_BASE =
  "block w-full rounded-none border-0 border-b border-[var(--ink)]/30 bg-transparent px-0 text-[16px] text-[var(--ink)] placeholder:text-[var(--muted-2)] transition-colors duration-300 hover:border-[var(--ink)]/45 focus:border-[var(--ink)] focus:outline-none";

const FIELD = `${FIELD_BASE} h-[46px]`;

function Field({
  label,
  htmlFor,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="t-label mb-1 flex items-baseline justify-between text-[10.5px] text-[var(--muted)]">
        <span>{label}</span>
        {optional && <span className="normal-case tracking-normal text-[var(--muted-2)]">Optional</span>}
      </label>
      {children}
    </div>
  );
}

export function ContactClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const today = new Date().toISOString().slice(0, 10);
  const [formState, setFormState] = useState({
    fullName: "",
    email: "",
    phone: "",
    interest: "",
    date: "",
    notes: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formState.fullName || !formState.email || !formState.phone || !formState.interest) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <main className="flex-1 bg-[var(--bg)]">
      {/* Say hello: a note on the left, the booking form on the right */}
      <section className="section-y">
        <div className="container-site gutter">
          <div className="grid grid-cols-1 gap-y-[var(--block-gap)] md:grid-cols-12 md:gap-x-[var(--grid-x)]">
            {/* Left: the note */}
            <div className="md:col-span-5">
              <RevealText
                as="h1"
                text="Say hello"
                immediate
                delay={0.15}
                className="ital-display text-[clamp(64px,9vw,128px)] leading-[0.92] text-[var(--ink)]"
              />
              <p className="t-body mt-8 max-w-[440px]">
                Tell us the occasion, the date it needs to be ready by, and the piece you
                can&apos;t stop thinking about. We read every note ourselves and reply within
                the day, usually with a question or two.
              </p>

              <dl className="mt-12 space-y-8 md:mt-14">
                <div>
                  <dt className="t-kicker">Write directly</dt>
                  <dd className="mt-2 flex flex-col items-start gap-1 font-serif-display text-[20px] leading-snug">
                    <a href={SALON_INFO.emailHref} className="link-line block w-fit">
                      {SALON_INFO.email}
                    </a>
                    <a href={SALON_INFO.phoneHref} className="link-line block w-fit">
                      {SALON_INFO.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="t-kicker">The salon</dt>
                  <dd className="mt-2 max-w-[400px] text-[15px] leading-relaxed text-[var(--muted)]">
                    <a
                      href={SALON_INFO.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--ink)] underline decoration-[var(--ink)]/30 underline-offset-4 transition-colors hover:decoration-[var(--ink)]"
                    >
                      {SALON_INFO.address}
                    </a>
                    . Viewings by appointment, Arabic coffee included.
                  </dd>
                </div>
                <div>
                  <dt className="t-kicker">Opening hours</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{SALON_INFO.hours}</dd>
                </div>
                <div>
                  <dt className="t-kicker">What happens next</dt>
                  <dd className="mt-2 max-w-[400px] text-[15px] leading-relaxed text-[var(--muted)]">
                    We reply the same day to confirm a time. The pieces you asked about are laid
                    out before you arrive, with the details of every diamond.
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right: the booking form, written like a letter */}
            <div className="md:col-span-6 md:col-start-7 md:pt-3">
              <div className="panel p-8 md:p-12">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="space-y-5"
                  >
                    <p className="t-kicker">Received</p>
                    <p className="ital-display text-[44px] leading-[1.05]">
                      Thank you, {formState.fullName}.
                    </p>
                    <p className="t-body">
                      We have your request for{" "}
                      <span className="text-[var(--ink)]">{formState.interest.toLowerCase()}</span>.
                      Our salon team on Al Wasl Road will confirm your viewing within the day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({ fullName: "", email: "", phone: "", interest: "", date: "", notes: "" });
                      }}
                      className="btn-outline mt-4 cursor-pointer"
                    >
                      Send another note
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <p className="t-kicker">Book a private viewing</p>
                    <p className="t-h3 mt-4">A few lines is plenty.</p>

                    <div className="mt-8 space-y-7">
                      <Field label="Your name" htmlFor="full-name">
                        <input
                          id="full-name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Full name"
                          value={formState.fullName}
                          onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                          className={FIELD}
                        />
                      </Field>

                      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8">
                        <Field label="Email" htmlFor="email">
                          <input
                            id="email"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={formState.email}
                            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                            className={FIELD}
                          />
                        </Field>
                        <Field label="Phone or WhatsApp" htmlFor="phone">
                          <input
                            id="phone"
                            type="tel"
                            required
                            autoComplete="tel"
                            placeholder="+971"
                            value={formState.phone}
                            onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                            className={FIELD}
                          />
                        </Field>
                      </div>

                      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8">
                        <Field label="Interested in" htmlFor="interest">
                          <div className="relative">
                            <select
                              id="interest"
                              required
                              value={formState.interest}
                              onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                              className={`${FIELD} cursor-pointer appearance-none pr-8 ${
                                formState.interest ? "" : "text-[var(--muted-2)]!"
                              }`}
                            >
                              <option value="" disabled>
                                Choose one
                              </option>
                              {INTEREST_OPTIONS.map((opt) => (
                                <option key={opt} value={opt} className="text-[var(--ink)]">
                                  {opt}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              strokeWidth={1.5}
                              className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
                            />
                          </div>
                        </Field>
                        <Field label="Preferred date" htmlFor="preferred-date" optional>
                          <input
                            id="preferred-date"
                            type="date"
                            min={today}
                            value={formState.date}
                            onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                            className={`${FIELD} cursor-pointer ${formState.date ? "" : "text-[var(--muted-2)]!"}`}
                          />
                        </Field>
                      </div>

                      <Field label="Anything we should prepare" htmlFor="notes" optional>
                        <textarea
                          id="notes"
                          rows={3}
                          placeholder="A piece you saw, a budget, an occasion"
                          value={formState.notes}
                          onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                          className={`${FIELD_BASE} resize-none py-3 leading-relaxed`}
                        />
                      </Field>
                    </div>

                    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <button type="submit" className="btn-solid cursor-pointer sm:px-10">
                        Send the note
                      </button>
                      <p className="text-[13px] text-[var(--muted-2)]">We reply within the day.</p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The salon itself, wide, before the questions */}
      <section className="pb-[var(--section)]">
        <div className="container-site gutter">
          <figure>
            <div className="frame-gold">
              <div
                data-cursor="media"
                className="group relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-soft)] md:aspect-[21/9]"
              >
                <img
                  src={IMAGES.salonClosing}
                  alt="The Ambar House salon on Al Wasl Road"
                  className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
            <figcaption className="mt-3 flex justify-between gap-4 font-serif-display text-[14px] italic text-[var(--muted)]">
              <span>The viewing room, Villa 21</span>
              <span className="hidden sm:inline">Al Wasl Road, Jumeirah 1</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="framer-paper section-y">
        <div className="container-site gutter">
          <div className="grid grid-cols-1 gap-y-[var(--head-gap)] lg:grid-cols-12 lg:gap-x-[var(--grid-x)]">
            <div className="lg:col-span-5">
              <RevealText
                as="h2"
                text="Before you visit"
                className="t-h2"
              />
            </div>

            <div className="lg:col-span-7 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="py-6">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-serif-display text-xl text-[var(--ink)]">
                        {faq.question}
                      </span>
                      <span className="shrink-0 text-[var(--muted)]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pt-4 pr-8 text-[14px] leading-relaxed text-[var(--muted)]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
