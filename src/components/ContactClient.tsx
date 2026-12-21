"use client";

import { useState, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { RevealText } from "./RevealText";
import { IMAGES, SALON_INFO, FAQS } from "@/lib/aura-data";

const EASE = [0.22, 1, 0.36, 1] as const;

const INTEREST_OPTIONS = [
  "Engagement rings",
  "Fine jewellery",
  "Watches",
  "Bespoke commission",
  "Care and repairs",
];

export function ContactClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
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
      {/* Head Section */}
      <section className="border-b border-[var(--border)] pt-10 pb-7 md:pt-14 md:pb-10">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <RevealText
                as="h1"
                text="Visit the salon"
                immediate
                delay={0.15}
                className="font-serif-display text-5xl sm:text-6xl md:text-[64px] leading-[1.05] text-[var(--ink)]"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-md text-[15px] leading-relaxed text-[var(--muted)]">
                Walk in, call or send a message. We reply to every enquiry within
                the day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Section: Salon Photo & Details + Booking Form */}
      <section className="border-b border-[var(--border)] py-10 md:py-14">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left: Salon Image + Details */}
            <div className="lg:col-span-6 space-y-10">
              <div
                data-cursor="media"
                className="group relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-soft)]"
              >
                <img
                  src={IMAGES.salonClosing}
                  alt="The Ambar House salon on Al Wasl Road"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                <div className="grid grid-cols-12 gap-4 py-5">
                  <span className="col-span-4 text-[12px] uppercase tracking-[0.12em] text-[var(--muted-2)]">
                    Salon
                  </span>
                  <a
                    href={SALON_INFO.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="col-span-8 text-[14px] text-[var(--ink)] hover:text-[var(--muted)] transition-colors"
                  >
                    {SALON_INFO.address}
                  </a>
                </div>

                <div className="grid grid-cols-12 gap-4 py-5">
                  <span className="col-span-4 text-[12px] uppercase tracking-[0.12em] text-[var(--muted-2)]">
                    Opening hours
                  </span>
                  <span className="col-span-8 text-[14px] text-[var(--ink)]">
                    {SALON_INFO.hours}
                  </span>
                </div>

                <div className="grid grid-cols-12 gap-4 py-5">
                  <span className="col-span-4 text-[12px] uppercase tracking-[0.12em] text-[var(--muted-2)]">
                    Call
                  </span>
                  <a
                    href={SALON_INFO.phoneHref}
                    className="col-span-8 text-[14px] text-[var(--ink)] hover:text-[var(--muted)] transition-colors"
                  >
                    {SALON_INFO.phone}
                  </a>
                </div>

                <div className="grid grid-cols-12 gap-4 py-5">
                  <span className="col-span-4 text-[12px] uppercase tracking-[0.12em] text-[var(--muted-2)]">
                    Write
                  </span>
                  <a
                    href={SALON_INFO.emailHref}
                    className="col-span-8 text-[14px] text-[var(--ink)] hover:text-[var(--muted)] transition-colors"
                  >
                    {SALON_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Book a private viewing form */}
            <div className="lg:col-span-6">
              <div className="border border-[var(--border)] bg-[var(--bg-soft)] p-7 sm:p-10">
                <h2 className="font-serif-display text-2xl sm:text-3xl text-[var(--ink)]">
                  Book a private viewing
                </h2>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="mt-8 space-y-4 border-t border-[var(--border)] pt-6"
                  >
                    <p className="font-serif-display text-xl text-[var(--ink)]">
                      Thank you, {formState.fullName}.
                    </p>
                    <p className="text-[14px] leading-relaxed text-[var(--muted)]">
                      We have received your viewing request for{" "}
                      <span className="text-[var(--ink)]">{formState.interest}</span>
                      . Our salon team on Al Wasl Road will confirm your
                      appointment within the day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({
                          fullName: "",
                          email: "",
                          phone: "",
                          interest: "",
                          date: "",
                          notes: "",
                        });
                      }}
                      className="mt-2 inline-block border border-[var(--border-strong)] px-5 py-2.5 text-[12px] tracking-[0.04em] text-[var(--ink)] hover:bg-[var(--bg)] cursor-pointer"
                    >
                      Send another request
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div>
                      <label className="sr-only" htmlFor="full-name">
                        Full name
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        required
                        placeholder="Full name"
                        value={formState.fullName}
                        onChange={(e) =>
                          setFormState({ ...formState, fullName: e.target.value })
                        }
                        className="w-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3.5 text-[14px] text-[var(--ink)] placeholder:text-[var(--muted-2)] focus:border-[var(--ink)] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="sr-only" htmlFor="email">
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          placeholder="Email"
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({ ...formState, email: e.target.value })
                          }
                          className="w-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3.5 text-[14px] text-[var(--ink)] placeholder:text-[var(--muted-2)] focus:border-[var(--ink)] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="sr-only" htmlFor="phone">
                          Phone or WhatsApp
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          placeholder="+971"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState({ ...formState, phone: e.target.value })
                          }
                          className="w-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3.5 text-[14px] text-[var(--ink)] placeholder:text-[var(--muted-2)] focus:border-[var(--ink)] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="sr-only" htmlFor="interest">
                          Interested in
                        </label>
                        <select
                          id="interest"
                          required
                          value={formState.interest}
                          onChange={(e) =>
                            setFormState({ ...formState, interest: e.target.value })
                          }
                          className="w-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3.5 text-[14px] text-[var(--ink)] focus:border-[var(--ink)] focus:outline-none"
                        >
                          <option value="">I&apos;m interested in</option>
                          {INTEREST_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="sr-only" htmlFor="preferred-date">
                          Preferred date
                        </label>
                        <input
                          id="preferred-date"
                          type="date"
                          value={formState.date}
                          onChange={(e) =>
                            setFormState({ ...formState, date: e.target.value })
                          }
                          className="w-full border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3.5 text-[14px] text-[var(--ink)] focus:border-[var(--ink)] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="sr-only" htmlFor="notes">
                        Anything we should prepare
                      </label>
                      <textarea
                        id="notes"
                        rows={4}
                        placeholder="Anything we should prepare"
                        value={formState.notes}
                        onChange={(e) =>
                          setFormState({ ...formState, notes: e.target.value })
                        }
                        className="w-full resize-none border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-3.5 text-[14px] text-[var(--ink)] placeholder:text-[var(--muted-2)] focus:border-[var(--ink)] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 text-[13px] tracking-[0.04em] transition-opacity hover:opacity-85 cursor-pointer"
                      style={{
                        backgroundColor: "var(--ink)",
                        color: "var(--bg)",
                      }}
                    >
                      Request a viewing
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <RevealText
                as="h2"
                text="Before you visit"
                className="font-serif-display text-3xl sm:text-4xl md:text-[42px] leading-[1.15] text-[var(--ink)]"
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
