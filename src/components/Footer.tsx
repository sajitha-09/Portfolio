"use client";

import { Mail } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { contact, navLinks, profile } from "@/data/resume";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-px py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a href="#home" className="text-2xl font-extrabold tracking-tight">
              Sajitha<span className="gradient-text">.M</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              {profile.titles.join(" • ")}. Building clean, reliable software and
              always learning.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-slate-200 p-2.5 text-slate-600 transition-all hover:-translate-y-1 hover:text-primary"
              >
                <FiGithub size={18} />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-slate-200 p-2.5 text-slate-600 transition-all hover:-translate-y-1 hover:text-primary"
              >
                <FiLinkedin size={18} />
              </a>
              <a
                href={`mailto:${contact.email}`}
                aria-label="Email"
                className="rounded-full border border-slate-200 p-2.5 text-slate-600 transition-all hover:-translate-y-1 hover:text-primary"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Quick Links
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-600 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Get in touch
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-primary"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.phoneHref}
                  className="transition-colors hover:text-primary"
                >
                  {contact.phone}
                </a>
              </li>
              <li>{contact.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-sm text-slate-400 sm:flex-row">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p>Built with Next.js, Tailwind CSS & Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
