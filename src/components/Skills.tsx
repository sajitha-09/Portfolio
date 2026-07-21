"use client";

import { motion } from "framer-motion";
import { Code2, Heart, Wrench } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { softSkills, technicalSkills, tools } from "@/data/resume";

function SkillBars({
  title,
  icon: Icon,
  skills,
}: {
  title: string;
  icon: typeof Code2;
  skills: { name: string; level: number }[];
}) {
  return (
    <div className="card p-7">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient text-white">
          <Icon size={20} />
        </div>
        <h3 className="text-lg font-bold">{title}</h3>
      </div>
      <div className="space-y-5">
        {skills.map((skill, i) => (
          <div key={skill.name}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700">{skill.name}</span>
              <span className="font-semibold text-slate-400">
                {skill.level}%
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div
                className="h-full rounded-full bg-brand-gradient"
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad bg-white/60">
      <div className="container-px">
        <SectionHeading
          eyebrow="Skills"
          title="What I work with"
          subtitle="Technical skills, developer tools and the soft skills I bring to a team."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal direction="right">
            <SkillBars
              title={technicalSkills.title}
              icon={Code2}
              skills={technicalSkills.skills}
            />
          </Reveal>
          <Reveal direction="left">
            <SkillBars title={tools.title} icon={Wrench} skills={tools.skills} />
          </Reveal>
        </div>

        <Reveal>
          <div className="card mt-6 p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                <Heart size={20} />
              </div>
              <h3 className="text-lg font-bold">Soft Skills</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-full border border-slate-200 bg-surface px-4 py-2 text-sm font-medium text-slate-700 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
