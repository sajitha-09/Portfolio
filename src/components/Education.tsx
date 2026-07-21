"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { education } from "@/data/resume";

export default function Education() {
  return (
    <section id="education" className="section-pad bg-white/60">
      <div className="container-px">
        <SectionHeading
          eyebrow="Education"
          title="My academic journey"
          subtitle="The milestones that shaped my foundation in technology."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-4 top-0 h-full w-0.5 bg-gradient-to-b from-primary via-accent to-secondary sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-10">
            {education.map((item, i) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, x: i % 2 === 0 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`relative pl-12 sm:w-1/2 sm:pl-0 ${
                  i % 2 === 0
                    ? "sm:ml-auto sm:pl-12"
                    : "sm:mr-auto sm:pr-12 sm:text-right"
                }`}
              >
                <span
                  className={`absolute left-4 top-2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow sm:left-0 ${
                    i % 2 === 0 ? "sm:-left-4" : "sm:left-auto sm:-right-4"
                  }`}
                >
                  <GraduationCap size={16} />
                </span>

                <div className="card p-6">
                  <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                    {item.period}
                  </span>
                  <h3 className="mt-2 text-lg font-bold">{item.degree}</h3>
                  <p className="mt-1 text-sm font-medium text-slate-500">
                    {item.institution}
                  </p>
                  <span className="mt-3 inline-block rounded-full bg-secondary/10 px-3 py-1 text-sm font-semibold text-secondary">
                    {item.detail}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
