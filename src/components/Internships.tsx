"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { internships } from "@/data/resume";

export default function Internships() {
  return (
    <section id="internships" className="section-pad">
      <div className="container-px">
        <SectionHeading
          eyebrow="Internships"
          title="Hands-on experience"
          subtitle="Practical experience gained through industry internships."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {internships.map((item, i) => (
            <Reveal key={item.role + item.company} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="card h-full p-7"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                    <Briefcase size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{item.role}</h3>
                    <p className="text-sm font-medium text-primary">
                      {item.company}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-surface px-3 py-1 text-xs font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
