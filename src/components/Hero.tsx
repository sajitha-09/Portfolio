"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Download, Mail } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { useRef } from "react";
import TypingText from "./TypingText";
import Blobs from "./Blobs";
import { contact, profile } from "@/data/resume";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yPhoto = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 sm:pt-28"
    >
      <Blobs />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-brand-gradient opacity-[0.06] animate-gradient-x"
        style={{ backgroundSize: "200% 200%" }}
      />

      <div className="container-px grid items-center gap-12 md:grid-cols-2">
        <motion.div style={{ y: yText }} className="order-2 md:order-1">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
            Available for opportunities
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-3 flex flex-wrap items-center gap-2 text-lg font-semibold text-slate-700 sm:text-2xl"
          >
            <span>I&apos;m a</span>
            <TypingText words={profile.typingRoles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-3 text-sm font-medium uppercase tracking-wide text-slate-400"
          >
            {profile.titles.join(" • ")}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-600"
          >
            {profile.objective}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href={profile.resumeFile}
              download
              className="group inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5"
            >
              <Download size={18} />
              Download Resume
            </a>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
            >
              View Projects
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-secondary/40 hover:text-secondary"
            >
              <Mail size={18} />
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-8 flex items-center gap-4"
          >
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
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: yPhoto }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
          className="order-1 flex justify-center md:order-2"
        >
          <div className="relative">
            <div className="absolute -inset-6 rounded-[42%_58%_63%_37%/42%_44%_56%_58%] bg-brand-gradient opacity-30 blur-2xl animate-blob" />
            <div className="relative h-72 w-72 animate-float overflow-hidden rounded-[42%_58%_63%_37%/42%_44%_56%_58%] border-4 border-white shadow-soft sm:h-80 sm:w-80 lg:h-96 lg:w-96">
              <Image
                src={profile.photo}
                alt={profile.name}
                fill
                priority
                sizes="(max-width: 768px) 288px, 384px"
                className="object-cover object-top"
              />
            </div>
            <div className="absolute -right-2 top-6 rounded-2xl border border-white bg-white/90 px-4 py-2 text-sm font-semibold shadow-soft backdrop-blur">
              <span className="gradient-text">CGPA 8.35</span>
            </div>
            <div className="absolute -left-4 bottom-8 rounded-2xl border border-white bg-white/90 px-4 py-2 text-sm font-semibold shadow-soft backdrop-blur">
              💻 Software Developer
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
