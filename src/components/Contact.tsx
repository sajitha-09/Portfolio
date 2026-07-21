"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { useState, type FormEvent } from "react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { contact } from "@/data/resume";

const details = [
  {
    icon: Phone,
    label: "Phone",
    value: contact.phone,
    href: contact.phoneHref,
  },
  {
    icon: Mail,
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    icon: FiLinkedin,
    label: "LinkedIn",
    value: contact.linkedinLabel,
    href: contact.linkedin,
  },
  {
    icon: FiGithub,
    label: "GitHub",
    value: contact.githubLabel,
    href: contact.github,
  },
  {
    icon: MapPin,
    label: "Address",
    value: contact.address,
    href: undefined,
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const mapQuery = encodeURIComponent("Namakkal, Tamil Nadu, India");

  return (
    <section id="contact" className="section-pad bg-white/60">
      <div className="container-px">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect"
          subtitle="Have an opportunity or just want to say hello? I'd love to hear from you."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal direction="right">
            <div className="flex h-full flex-col gap-4">
              {details.map((item) => {
                const content = (
                  <div className="card flex items-center gap-4 p-5 transition-transform hover:-translate-y-1">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                      <item.icon size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        {item.label}
                      </p>
                      <p className="truncate font-medium text-slate-700">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}

              <div className="flex gap-4 pt-1">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-full border border-slate-200 bg-white p-3 text-slate-600 transition-all hover:-translate-y-1 hover:text-primary hover:shadow-soft"
                >
                  <FiGithub size={18} />
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-full border border-slate-200 bg-white p-3 text-slate-600 transition-all hover:-translate-y-1 hover:text-primary hover:shadow-soft"
                >
                  <FiLinkedin size={18} />
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  aria-label="Email"
                  className="rounded-full border border-slate-200 bg-white p-3 text-slate-600 transition-all hover:-translate-y-1 hover:text-primary hover:shadow-soft"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left">
            <div className="card p-7">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[320px] flex-col items-center justify-center text-center"
                >
                  <CheckCircle2 className="text-secondary" size={56} />
                  <h3 className="mt-4 text-xl font-bold">Thank you!</h3>
                  <p className="mt-2 text-slate-500">
                    Your email client should have opened. I&apos;ll get back to
                    you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-medium text-slate-600"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      className="w-full rounded-xl border border-slate-200 bg-surface px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium text-slate-600"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      className="w-full rounded-xl border border-slate-200 bg-surface px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-medium text-slate-600"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      className="w-full resize-none rounded-xl border border-slate-200 bg-surface px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                      placeholder="Write your message..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-8 overflow-hidden rounded-3xl border border-slate-100 shadow-soft">
            <iframe
              title="Location map"
              src={`https://maps.google.com/maps?q=${mapQuery}&z=11&output=embed`}
              className="h-72 w-full grayscale-[20%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
