import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="hero"
      className="h-screen flex flex-col justify-center items-center text-center px-4"
    >
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold text-white"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        INDRASENA  
        <span className="text-pink-500"> Developer</span>
      </motion.h1>

      <motion.p
        className="text-xl md:text-2xl text-gray-300 mt-4 max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        A short tagline about what you do. Example:  
        “I build modern full-stack web applications.”
      </motion.p>

      <motion.a
        href="#projects"
        className="mt-10 px-8 py-3 text-lg font-semibold rounded-full bg-pink-600 text-white hover:bg-pink-700 shadow-lg transition"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        View My Work
      </motion.a>
    </section>
  );
};

export default Hero;
