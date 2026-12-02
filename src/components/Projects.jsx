import React from "react";
import { motion } from "framer-motion";

const PROJECTS = [
  {
    name: "Road Master",
    description:
      "MERN Stack | Developed an online road failure reporting system. Users reported issues with location and images, while admins managed and updated issue statuses in real time.",
    link: "https://github.com/AshanDilakshana/Road_Master?tab=readme-ov-file#-login-page",
    tags: ["MERN", "React", "Node.js", "MongoDB", "Express"],
    demo: "",
    github: "https://github.com/AshanDilakshana/Road_Master.git",
    image: "/roadmaster.png",
  }
    ,
  {
    name: "Factory Management System",
    description:
      "React, Node.js, MongoDB | Built a full-stack MERN application with JWT auth, covering production, inventory, employee scheduling, and sales. Deployed using React and JavaScript.",
    link: "https://github.com/AshanDilakshana/factoryManagementSystem/blob/main/README.md#welcome--access",
    tags: ["React", "Node.js", "MongoDB", "JWT"],
    demo: "",
    github: "https://github.com/yourusername/factory-management",
    image: "/factory.png",
  },
  {
    name: "vehicle spare parts management system ",
    description:
      "Java, MySQL | Designed and implemented a web-based system for managing inventory, orders, and suppliers. Features included real-time stock updates, user authentication, and automated report generation for efficient resource management.",
    link: "#",
    tags: ["Java", "MySQL"],
    demo: "",
    github: "https://github.com/yourusername/spare-parts-management",
    image: "/vehical.png",
  },
  {
    name: "LearnHub Web App",
    description:
      "React, Spring Boot | Developed an online knowledge-sharing platform with a React frontend and Spring Boot backend, enabling users to efficiently share and access educational content.",
    link: "#",
    tags: ["React", "Spring Boot"],
    demo: "/",
    github: "https://github.com/yourusername/learnhub",
    image: "/learnhub.png",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16">
      <h2 className="section-title">My Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6 md:gap-8">
        {PROJECTS.map((p, i) => (
          <motion.div
            key={p.name}
            className="group glass-panel overflow-hidden flex flex-col h-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
          >
            {/* Project Image */}
            <div className="relative aspect-video overflow-hidden border-b border-black/5 dark:border-white/10">
              <div className="absolute inset-0 bg-brand-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay" />
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 dark:ring-white/10 z-20 pointer-events-none" />
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                {p.name}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed flex-grow">
                {p.description}
              </p>
              
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 shadow-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="mt-6 flex gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-btn flex-1 text-center"
                >
                  Live Demo
                </a>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="soft-btn flex-1 text-center"
                >
                  Source Code
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
