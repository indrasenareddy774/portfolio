import React, { useState } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-gray-900/90 backdrop-blur-lg shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-6">
        <motion.a
          href="#"
          className="text-2xl font-bold text-accent-neon"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          {/* &lt;PORTFOLIO/&gt; */}
          PROFILE
        </motion.a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-10">
          {navLinks.map((item, i) => (
            <motion.a
              key={item.name}
              href={item.href}
              className="text-gray-300 hover:text-accent-neon transition"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {item.name}
            </motion.a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gray-200 text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden bg-gray-800 p-4 space-y-3">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block text-gray-300 text-lg hover:text-accent-neon"
              onClick={() => setOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
