import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Crux MDM",
    desc: "ChromeOS-style admin console using Flask + React.",
  },
  {
    title: "Teamxel.com",
    desc: "Task tracking & employee management platform.",
  },
  {
    title: "LaTeX Online Editor",
    desc: "JWT-authenticated editor with Flask + PostgreSQL.",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-900 px-6">
      <motion.h2
        className="text-4xl font-bold text-center text-white mb-12"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Projects
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            className="p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-pink-500 transition"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
          >
            <h3 className="text-2xl font-bold text-accent-neon">{p.title}</h3>
            <p className="text-gray-300 mt-4">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
