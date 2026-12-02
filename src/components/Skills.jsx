// src/components/Skills.jsx
import React from 'react'
import { motion } from 'framer-motion'
import {
  Code2,
  Wind,
  Cpu,
  Box,
  Server,
  Cloud,
  Database,
  Leaf,
  Coffee,
  Layers,
  GitBranch,
} from 'lucide-react'

const SKILLS = [
  // Core UI / Frontend
  { name: 'React', Icon: Code2 },
  { name: 'Vite', Icon: RocketIcon },
  { name: 'TypeScript', Icon: Cpu },
  { name: 'Tailwind CSS', Icon: Wind },

  // Backend & DevOps
  { name: 'Node.js', Icon: Server },
  { name: 'Express', Icon: GitBranch },
  { name: 'Docker', Icon: Box },
  { name: 'AWS', Icon: Cloud },

  // Databases & Languages (updated per your request)
  { name: 'MongoDB', Icon: Leaf },
  { name: 'SQL', Icon: Database },
  { name: 'Java', Icon: Coffee },

  // Stacks (added per your request)
  { name: 'MERN Stack', Icon: Layers },
  { name: 'Spring Boot', Icon: Leaf },
]

// Minimal rocket glyph for Vite (no extra deps)
function RocketIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" {...props}>
      <path
        d="M14.5 3.5c2.9.3 5.8 3.2 6.1 6.1-2 .7-4.4 2.2-6.6 4.4-2.2 2.2-3.7 4.6-4.4 6.6-2.9-.3-5.8-3.2-6.1-6.1.9-.3 1.8-.9 2.8-1.9l1.2-1.2c.4-.4.6-.9.7-1.4.2-1.2.7-2.3 1.6-3.2 1.5-1.5 2.9-2.7 4.7-3.3z"
        fill="currentColor"
        opacity="0.9"
      />
      <circle cx="15.5" cy="8.5" r="1.5" fill="white" />
    </svg>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-16">
      <h2 className="section-title">Skills</h2>

      <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-8">
        {SKILLS.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04, ease: "easeOut" }}
            className="group relative flex items-center gap-3 px-5 py-3 rounded-full bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm backdrop-blur-md hover:bg-white/80 dark:hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(124,58,237,0.12)] cursor-default"
            title={s.name}
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-500/0 via-brand-500/5 to-brand-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <s.Icon className="w-5 h-5 text-slate-600 dark:text-slate-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors duration-300 relative z-10" />
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 relative z-10">{s.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
