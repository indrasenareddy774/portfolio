import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  useEffect(() => {
    document.body.classList.add("bg-gray-950", "text-white");
  }, []);

  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;


// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";

// // SVG Icons
// const CodeIcon = (props) => (
//   <svg {...props} width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
// );
// const UserIcon = (props) => (
//   <svg {...props} width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
// );
// const BriefcaseIcon = (props) => (
//   <svg {...props} width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
// );
// const MailIcon = (props) => (
//   <svg {...props} width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M22 7L12 13 2 7"></path></svg>
// );

// // Skill + Project Data
// const SKILLS = [
//   { name: "React", icon: "⚛️", level: "95%" },
//   { name: "JavaScript", icon: "💡", level: "90%" },
//   { name: "Tailwind CSS", icon: "🎨", level: "98%" },
//   { name: "Framer Motion", icon: "✨", level: "85%" },
//   { name: "Node.js", icon: "📦", level: "70%" },
//   { name: "Figma", icon: "📐", level: "80%" },
// ];

// const PROJECTS = [
//   {
//     title: "Collaborative Editor",
//     description: "A real-time editor using Firebase.",
//     tags: ["React", "Firestore", "Real-time"],
//   },
//   {
//     title: "3D Product Viewer",
//     description: "3D viewer with Three.js & R3F.",
//     tags: ["Three.js", "React", "3D"],
//   },
//   {
//     title: "AI Chatbot Integration",
//     description: "Gemini API based chatbot.",
//     tags: ["Gemini", "AI", "Node.js"],
//   },
//   {
//     title: "E-commerce Redesign",
//     description: "Modern UI with Next.js.",
//     tags: ["Next.js", "Tailwind", "UX"],
//   },
// ];

// // Animations
// const container = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: { staggerChildren: 0.15 },
//   },
// };

// const item = {
//   hidden: { opacity: 0, y: 50 },
//   show: { opacity: 1, y: 0 },
// };

// // Navbar
// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const navItems = [
//     { name: "About", href: "#about", icon: UserIcon },
//     { name: "Skills", href: "#skills", icon: CodeIcon },
//     { name: "Projects", href: "#projects", icon: BriefcaseIcon },
//     { name: "Contact", href: "#contact", icon: MailIcon },
//   ];

//   return (
//     <nav className="fixed top-0 left-0 w-full bg-gray-900/90 backdrop-blur-lg shadow-xl z-50">
//       <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
//         <motion.a
//           href="#"
//           className="text-2xl font-bold text-accent-neon"
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//         >
//           &lt;IndrasenaReddy /&gt;
//         </motion.a>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex space-x-8">
//           {navItems.map((item, index) => (
//             <motion.a
//               key={item.name}
//               href={item.href}
//               className="text-gray-300 hover:text-accent-neon transition"
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//             >
//               {item.name}
//             </motion.a>
//           ))}
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-gray-300"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           ☰
//         </button>
//       </div>

//       {/* Mobile Drawer */}
//       {isOpen && (
//         <div className="md:hidden bg-gray-800 px-4 py-3 space-y-3">
//           {navItems.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               onClick={() => setIsOpen(false)}
//               className="flex items-center gap-2 text-gray-300 hover:text-accent-neon"
//             >
//               <item.icon className="w-5 h-5" />
//               {item.name}
//             </a>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// };

// // Hero Section
// const HeroSection = () => (
//   <section id="hero" className="h-screen flex flex-col justify-center items-center text-center">
//     <motion.h1 className="text-6xl font-bold text-white">
//        B. <span className="text-pink-500">Keerthana Reddy</span>
//     </motion.h1>
//     <p className="text-xl text-gray-300 mt-4">I build dynamic web experiences.</p>
//   </section>
// );

// // Section Title Component
// const SectionTitle = ({ children }) => (
//   <h2 className="text-4xl font-bold text-center mb-10 text-white">{children}</h2>
// );

// // Skills Section
// const SkillsSection = () => (
//   <section id="skills" className="py-20 bg-gray-900">
//     <SectionTitle>My Core Skills</SectionTitle>
//     <motion.div
//       className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto"
//       variants={container}
//       initial="hidden"
//       whileInView="show"
//     >
//       {SKILLS.map((skill) => (
//         <motion.div key={skill.name} variants={item} className="p-6 bg-gray-800 rounded-xl text-center">
//           <p className="text-5xl">{skill.icon}</p>
//           <h3 className="text-white mt-3">{skill.name}</h3>
//         </motion.div>
//       ))}
//     </motion.div>
//   </section>
// );

// // Projects Section
// const ProjectsSection = () => (
//   <section id="projects" className="py-20 bg-gray-800">
//     <SectionTitle>Featured Projects</SectionTitle>
//     <motion.div
//       className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto"
//       variants={container}
//       initial="hidden"
//       whileInView="show"
//     >
//       {PROJECTS.map((project) => (
//         <motion.div key={project.title} variants={item} className="p-8 bg-gray-900 rounded-xl border border-gray-700">
//           <h3 className="text-3xl font-bold text-accent-neon">{project.title}</h3>
//           <p className="text-gray-300 mt-3">{project.description}</p>
//         </motion.div>
//       ))}
//     </motion.div>
//   </section>
// );

// // Contact Section
// const ContactSection = () => (
//   <section id="contact" className="py-20 bg-gray-900 text-center">
//     <SectionTitle>Contact Me</SectionTitle>

//     <p className="text-gray-300">Send me a message anytime!</p>
//   </section>
// );

// // Footer
// const Footer = () => (
//   <footer className="py-6 text-center bg-gray-950 text-gray-500 border-t border-gray-800">
//     © {new Date().getFullYear()} Alex J.
//   </footer>
// );

// const App = () => {
//   useEffect(() => {
//     document.body.classList.add("bg-gray-950", "text-white");
//   }, []);

//   return (
//     <div>
//       <Navbar />
//       <HeroSection />
//       <section id="about" className="py-20 bg-gray-800 text-center text-gray-300">
//         <SectionTitle>About Me</SectionTitle>
//         <p className="max-w-3xl mx-auto">
//           I am a passionate full-stack developer focused on building animated and responsive web interfaces.
//         </p>
//       </section>
//       <SkillsSection />
//       <ProjectsSection />
//       <ContactSection />
//       <Footer />
//     </div>
//   );
// };

// export default App;
