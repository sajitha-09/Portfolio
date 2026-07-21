"use client";

import { GraduationCap, Languages, MapPin, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import AnimatedCounter from "./AnimatedCounter";
import { languages, profile, stats } from "@/data/resume";

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    text: "B.Tech CSBS student at VSB Engineering College with a strong 8.35 CGPA.",
  },
  {
    icon: Sparkles,
    title: "Focus",
    text: "Java, Python and web development with a passion for problem solving.",
  },
  {
    icon: Languages,
    title: "Languages",
    text: languages.join(", "),
  },
  {
    icon: MapPin,
    title: "Location",
    text: "Namakkal, Tamil Nadu, India",
  },
];

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-px">
        <SectionHeading
          eyebrow="About Me"
          title="Get to know me"
          subtitle="A short introduction, my career objective, and what drives me."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal direction="right">
            <div className="card h-full p-8">
              <h3 className="text-xl font-bold">Career Objective</h3>
              <p className="mt-4 leading-relaxed text-slate-600">
                {profile.objective}
              </p>

              <div className="mt-8 space-y-4">
                {highlights.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-sm leading-relaxed text-slate-500">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal direction="left">
            <div className="grid h-full grid-cols-2 gap-5">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`card flex flex-col items-center justify-center p-6 text-center transition-transform hover:-translate-y-1 ${
                    i % 2 === 0 ? "sm:translate-y-3" : ""
                  }`}
                >
                  <span className="text-4xl font-extrabold gradient-text">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="mt-2 text-sm font-medium text-slate-500">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
