"use client";

import { motion } from "framer-motion";
import { Download, Eye, FileText } from "lucide-react";
import Reveal from "./Reveal";
import { profile } from "@/data/resume";

export default function ResumeSection() {
  return (
    <section id="resume" className="section-pad">
      <div className="container-px">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-1">
            <div className="rounded-[22px] bg-white p-8 sm:p-12">
              <div className="grid items-center gap-10 md:grid-cols-2">
                <div>
                  <span className="inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
                    Resume
                  </span>
                  <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                    My complete <span className="gradient-text">résumé</span>
                  </h2>
                  <p className="mt-4 max-w-md leading-relaxed text-slate-600">
                    Prefer the classic format? Preview or download my full resume
                    with all my education, projects, internships and
                    certifications in one PDF.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <a
                      href={profile.resumeFile}
                      download
                      className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
                    >
                      <Download size={18} />
                      Download PDF
                    </a>
                    <a
                      href={profile.resumeFile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                    >
                      <Eye size={18} />
                      Preview
                    </a>
                  </div>
                </div>

                <motion.a
                  href={profile.resumeFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -6, rotate: 1 }}
                  className="mx-auto flex aspect-[3/4] w-56 flex-col items-center justify-center rounded-2xl border border-slate-100 bg-surface shadow-soft"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-gradient text-white shadow-glow">
                    <FileText size={40} />
                  </div>
                  <p className="mt-5 font-bold">Sajitha_CV.pdf</p>
                  <p className="mt-1 text-xs text-slate-400">PDF Document</p>
                </motion.a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
