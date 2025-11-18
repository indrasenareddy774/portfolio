import React from "react";
import { motion } from "framer-motion";
import profileImg from "../assets/profile_img.jpeg";


const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-800 px-6 text-center">
      <motion.h2
        className="text-4xl font-bold text-white mb-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>

      <motion.div
        className="max-w-4xl mx-auto text-gray-300 text-lg leading-relaxed"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <img
        src={profileImg}
        alt="Profile"
        className="w-40 h-40 rounded-full mx-auto mb-6 border-4 border-pink-500 shadow-lg"
        />


        <p>
          I am a passionate Full Stack Python Developer with experience in
          Flask, Django, React.js, PostgreSQL, AWS, and DevOps tooling.  
        </p>

        <p className="mt-4">
          I enjoy building scalable backend services and beautiful front-end
          interfaces with modern technologies.
        </p>
      </motion.div>
    </section>
  );
};

export default About;
