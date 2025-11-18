import React from "react";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gray-900 px-6">
      <motion.h2
        className="text-4xl font-bold text-center text-white mb-12"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Experience
      </motion.h2>

      <div className="max-w-5xl mx-auto space-y-8">
        <motion.div
          className="bg-gray-800 p-6 rounded-xl border border-gray-700"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-accent-neon">
            Full Stack Python Developer – Sujanix Pvt Ltd
          </h3>
          <p className="text-gray-400 italic">Dec 2024 – Present</p>

          <ul className="list-disc ml-6 text-gray-300 mt-4 space-y-2">
            <li>Developed full-stack applications with Flask, Django & React.</li>
            <li>Implemented secure authentication & REST APIs.</li>
            <li>Built and deployed apps on AWS using Docker.</li>
            <li>Developed CI/CD pipelines using GitHub Actions.</li>
            <li>Collaborated in Agile teams to deliver products efficiently.</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
