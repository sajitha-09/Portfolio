"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certifications } from "@/data/resume";

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad bg-white/60">
      <div className="container-px">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials & badges"
          subtitle="Certifications and badges earned across cloud, data and development."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="card group relative overflow-hidden p-6"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-gradient opacity-10 transition-transform duration-500 group-hover:scale-150" />
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow">
                  <Award size={22} />
                </div>
                <BadgeCheck className="text-secondary" size={22} />
              </div>
              <h3 className="mt-4 font-bold leading-snug">{cert.title}</h3>
              <p className="mt-1 text-sm font-medium text-slate-500">
                {cert.issuer}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
