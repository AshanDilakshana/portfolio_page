// src/components/About.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, Facebook } from "lucide-react";
import cvFile from '../../public/Ashan-Dilakshana-CV.pdf';

const WORDS = ["Designer", "Developer", "Freelancer"];

function Typewriter() {
  const [idx, setIdx] = useState(0); // index of current word
  const [sub, setSub] = useState(""); // current substring
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = WORDS[idx];
    const typing = 100;
    const deleting = 50;
    const hold = 1000;
    let t;

    if (!del && sub.length < word.length) {
      t = setTimeout(() => setSub(word.slice(0, sub.length + 1)), typing);
    } else if (!del && sub.length === word.length) {
      t = setTimeout(() => setDel(true), hold);
    } else if (del && sub.length > 0) {
      t = setTimeout(() => setSub(word.slice(0, sub.length - 1)), deleting);
    } else if (del && sub.length === 0) {
      setDel(false);
      setIdx((idx + 1) % WORDS.length);
    }

    return () => clearTimeout(t);
  }, [sub, del, idx]);

  return (
    <span>
      <span className="gradient-text">{sub}</span>
      <span className="ml-0.5 inline-block w-[2px] h-[1em] bg-current animate-pulse" />
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-title"
      ></motion.h2>

      <div className="grid gap-8 md:grid-cols-2 items-center">
        {/* Left side: text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {/* Name tag */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md px-4 py-1.5 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-500"></span>
            </span>
            <span className="text-sm font-semibold tracking-wide text-slate-800 dark:text-slate-200">Ashan Dilakshana</span>
          </div>

          {/* Typing line */}
          <p className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            <strong>I’m </strong>
            <Typewriter />
          </p>

          {/* Description */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed relative z-10">
              I’m a full-stack software engineer passionate about crafting elegant, performant applications. I specialize in <span className="font-medium text-brand-600 dark:text-brand-400">React</span>, motion design, and <span className="font-medium text-brand-600 dark:text-brand-400">AI-driven solutions</span>, translating complex problems into seamless, modern user experiences.
            </p>
          </div>
          <div className="flex gap-4 mt-6 items-center">
            <a
              href="https://github.com/AshanDilakshana"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/ashan-dikakshana-ranasingha-bb1391182/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://www.instagram.com/s_h_a_n___x___dr?igsh=MWltYjNvOHg1dDhvMA=="
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://www.facebook.com/share/1BJLxVt27C/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <Facebook size={20} />
            </a>
          </div>
          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap gap-3 justify-center items-center">
            <a href="#contact" className="primary-btn">
              Hire Me
            </a>
            <a
              href={cvFile}
              download
              className="soft-btn"
            >
              Download CV
            </a>
          </div>
        </motion.div>

        {/* Right side: image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative group"
        >
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/20 to-transparent rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
            <img
              src="/ashan-portrait-enhanced1.png"
              alt="Ashan Dilakshana"
              className="w-full max-w-md mx-auto rounded-3xl border border-white/40 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] object-cover relative z-10 transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
