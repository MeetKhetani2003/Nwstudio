"use client";
import { useState, useEffect, type ReactNode } from "react";
import { Eyebrow, GoldButton, Reveal, SplitText } from "@/components/ui";
import { cn } from "@/utils/cn";

const projectTypes = [
  "Residential Interior",
  "Commercial Space",
  "Luxury Villa",
  "Architecture",
  "Landscape",
  "Furniture Design",
  "Turnkey Solution",
  "3D Visualisation",
  "Other",
];
const budgets = [
  "₹25L – ₹50L",
  "₹50L – ₹1Cr",
  "₹1Cr – ₹3Cr",
  "₹3Cr +",
  "Let's discuss",
];
// Settings managed via CMS

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="eyebrow text-stone">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

const inputCls =
  "w-full bg-transparent border-b border-line py-3 text-base text-ink placeholder:text-stone-2/70 transition-colors duration-300 focus:border-gold focus:outline-none";

import { submitContact } from "@/app/actions/contact";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [settings, setSettings] = useState<any>({});
  const [content, setContent] = useState<any>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    Promise.all([
      fetch("/api/cms/global").then(r => r.ok ? r.json() : {}),
      fetch("/api/cms?page=contact").then(r => r.ok ? r.json() : {})
    ]).then(([gData, cData]: [any, any]) => {
      setSettings(gData.settings || {});
      setContent(cData.content || {});
    });
  }, []);

  const dynDetails = [
    { label: "Studio", value: settings.address || "Kalavad Road, Rajkot, Gujarat 360005, India" },
    { label: "Email", value: settings.email || "hello@newangle.studio", href: `mailto:${settings.email || "hello@newangle.studio"}` },
    { label: "Phone", value: settings.phone || "+91 98250 12345", href: `tel:${(settings.phone || "+919825012345").replace(/\s/g, '')}` },
  ];

  const dynSocials = [
    { name: "Instagram", url: settings.instagram },
    { name: "Behance", url: settings.behance },
    { name: "Pinterest", url: settings.pinterest },
    { name: "LinkedIn", url: settings.linkedin },
  ].filter(s => s.url);

  // Fallback to original if none configured
  if (dynSocials.length === 0 && mounted) {
      dynSocials.push(
          { name: "Instagram", url: "#" },
          { name: "Behance", url: "#" },
          { name: "Pinterest", url: "#" },
          { name: "LinkedIn", url: "#" }
      );
  }

  return (
    <section id="contact" className="relative bg-cream py-28 md:py-36">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          {/* left */}
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow index="10">Contact</Eyebrow>
            </Reveal>
            <h2 className="display mt-8 text-5xl sm:text-6xl md:text-7xl">
              <SplitText text={content.contactLine1 || "Let's create"} />
              <span className="mt-2 block italic-serif text-gold">
                {content.contactLine2 || "something extraordinary"}
              </span>
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-md text-sm leading-relaxed text-ink/60">
                {content.contactSubtext || "Tell us about your space, your life and the feeling you want it to hold. We reply to every enquiry within two working days."}
              </p>
            </Reveal>

            <div className="mt-12 space-y-7 border-t border-line pt-10">
              {dynDetails.map((d) => (
                <Reveal key={d.label}>
                  <div className="grid grid-cols-3 gap-4">
                    <span className="eyebrow mt-1 text-stone">{d.label}</span>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="editorial-link col-span-2 text-base text-ink"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <span className="col-span-2 text-base leading-relaxed text-ink">
                        {d.value}
                      </span>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
                {dynSocials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-sm text-ink/60 hover:text-ink"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* right — form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="relative border border-stone-200 dark:border-stone-800 bg-white/60 dark:bg-stone-900/60 p-7 sm:p-10">
                {sent ? (
                  <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                    <span className="display text-7xl text-gold">✓</span>
                    <h3 className="mt-4 font-serif text-3xl text-stone-900 dark:text-stone-100">
                      Thank you.
                    </h3>
                    <p className="mt-3 max-w-sm text-sm text-stone-600 dark:text-stone-400">
                      Your enquiry has reached the studio. We'll be in touch
                      within two working days to begin the conversation.
                    </p>
                    <button
                      onClick={() => setSent(false)}
                      className="btn-underline mt-8 text-sm font-medium tracking-wide text-stone-900 dark:text-stone-100"
                    >
                      <span>Send another</span>
                    </button>
                  </div>
                ) : (
                  <form
                    action={async (formData) => {
                      setPending(true);
                      const res = await submitContact(formData);
                      setPending(false);
                      if (res.success) {
                        setSent(true);
                        setError("");
                      } else {
                        setError(res.error || "Something went wrong.");
                      }
                    }}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <Field label="Full Name">
                        <input name="name" required className={inputCls} placeholder="Your name" />
                      </Field>
                      <Field label="Phone">
                        <input name="phone" required className={inputCls} placeholder="+91 ..." />
                      </Field>
                    </div>
                    <Field label="Email">
                      <input
                        name="email"
                        required
                        type="email"
                        className={inputCls}
                        placeholder="you@email.com"
                      />
                    </Field>
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <Field label="Project Type">
                        <select name="projectType" className={cn(inputCls, "lux-select appearance-none")} defaultValue="">
                          <option value="" disabled>
                            Select…
                          </option>
                          {projectTypes.map((p) => (
                            <option key={p}>{p}</option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Budget">
                        <select name="budget" className={cn(inputCls, "lux-select appearance-none")} defaultValue="">
                          <option value="" disabled>
                            Select…
                          </option>
                          {budgets.map((b) => (
                            <option key={b}>{b}</option>
                          ))}
                        </select>
                      </Field>
                    </div>
                    <Field label="Message">
                      <textarea
                        name="message"
                        rows={4}
                        className={cn(inputCls, "resize-none")}
                        placeholder="Tell us about your project…"
                        required
                      />
                    </Field>

                    {error && (
                      <p className="text-sm text-red-500 mt-2">{error}</p>
                    )}

                    <div className="flex flex-col items-start justify-between gap-6 pt-2 sm:flex-row sm:items-center">
                      <p className="max-w-xs text-xs leading-relaxed text-stone-500">
                        By submitting, you agree to be contacted by Newangle
                        Design Studio.
                      </p>
                      <GoldButton type="submit" variant="solid" disabled={pending}>
                        {pending ? "Sending..." : "Send Enquiry"}
                      </GoldButton>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        {/* map */}
        <Reveal delay={0.1}>
          <div className="mt-16 h-[340px] w-full overflow-hidden border border-line grayscale">
            <iframe
              title="Newangle Studio location — Rajkot"
              src="https://www.google.com/maps?q=Kalavad+Road,+Rajkot,+Gujarat&output=embed"
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
