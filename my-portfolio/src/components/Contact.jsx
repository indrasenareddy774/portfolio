import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-800 text-center px-6">
      <motion.h2
        className="text-4xl font-bold text-white mb-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Contact
      </motion.h2>

      <motion.div
        className="text-gray-300 text-lg space-y-3"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        <p>📞 Phone: +91 6301320414</p>
        <p>📧 Email: indrasenareddy279@gmail.com</p>
        <a
          href="https://www.linkedin.com/in/indra-sena-reddy-undefined-707934390/"
          className="text-accent-neon hover:underline"
          target="_blank"
        >
          LinkedIn
        </a>
        <br />
        <a
          href="https://github.com/indrasenareddy5966"
          className="text-accent-neon hover:underline"
          target="_blank"
        >
          GitHub
        </a>
      </motion.div>
    </section>
  );
};

export default Contact;
