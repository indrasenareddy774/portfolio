import React from "react";
import { motion } from "framer-motion";

const skills = [
  "Python", "Flask", "Django", "React.js",
  "Node.js", "PostgreSQL", "AWS", "Docker",
  "Tailwind CSS", "GitHub Actions", "MongoDB",
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gray-800 px-6">
      <motion.h2
        className="text-4xl font-bold text-center text-white mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Skills
      </motion.h2>

      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-gray-900 p-5 text-center rounded-lg text-gray-300 border border-gray-700 hover:border-pink-500 transition"
          >
            {skill}
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
