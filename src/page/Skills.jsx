import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaWordpress, FaYoutube, FaGitAlt, FaPhp,
} from "react-icons/fa";
import {
  SiTailwindcss, SiMongodb, SiExpress, SiBootstrap, SiAdobephotoshop, SiGoogleanalytics,
} from "react-icons/si";

const skills = [
  { name: "HTML", level: 95, icon: <FaHtml5 className="text-orange-500" />, desc: "Expert in semantic markup & SEO-friendly coding." },
  { name: "CSS", level: 90, icon: <FaCss3Alt className="text-blue-500" />, desc: "Advanced styling with Flexbox, Grid & Animations." },
  { name: "JavaScript", level: 85, icon: <FaJs className="text-yellow-400" />, desc: "Dynamic websites, DOM manipulation, ES6+." },
  { name: "React", level: 80, icon: <FaReact className="text-cyan-400" />, desc: "SPA, state management & component-based design." },
  { name: "Tailwind CSS", level: 75, icon: <SiTailwindcss className="text-sky-400" />, desc: "Fast, utility-first CSS for responsive UI." },
  { name: "Node.js", level: 70, icon: <FaNodeJs className="text-green-500" />, desc: "Server-side scripting & REST APIs." },
  { name: "Express.js", level: 65, icon: <SiExpress className="text-gray-300" />, desc: "Backend frameworks for scalable apps." },
  { name: "MongoDB", level: 65, icon: <SiMongodb className="text-green-400" />, desc: "Database design & CRUD operations." },
  { name: "PHP", level: 60, icon: <FaPhp className="text-indigo-400" />, desc: "Dynamic backend scripting & CMS customization." },
  { name: "WordPress", level: 75, icon: <FaWordpress className="text-blue-400" />, desc: "Theme & plugin development, site optimization." },
  { name: "Bootstrap", level: 70, icon: <SiBootstrap className="text-purple-400" />, desc: "Rapid UI development with grid system." },
  { name: "YouTube Content Creation", level: 70, icon: <FaYoutube className="text-red-500" />, desc: "Video editing, thumbnails & channel growth." },
  { name: "SEO & Digital Marketing", level: 60, icon: <SiGoogleanalytics className="text-green-400" />, desc: "Optimized content, analytics & ads." },
  { name: "Git & GitHub", level: 70, icon: <FaGitAlt className="text-orange-400" />, desc: "Version control & collaboration workflows." },
  { name: "Photoshop", level: 55, icon: <SiAdobephotoshop className="text-blue-400" />, desc: "Basic image editing & creative design." },
];

function Skills() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-extrabold text-center mb-12">My Skills</h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {skills.map(({ name, level, icon, desc }, idx) => (
            <motion.div
              key={idx}
              className="bg-gray-800 hover:bg-gray-700 transition p-6 rounded-xl shadow-lg group transform hover:scale-105"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              {/* Skill Header */}
              <div className="flex items-center gap-4 mb-4">
                <motion.div
                  className="text-4xl"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {icon}
                </motion.div>
                <h3 className="text-2xl font-bold group-hover:text-purple-400 transition">
                  {name}
                </h3>
              </div>

              {/* Short Description */}
              <p className="text-gray-400 mb-4 text-sm">{desc}</p>

              {/* Progress Bar */}
              <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
                <motion.div
                  className="bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 h-4 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${level}%` }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
              </div>

              <p className="text-right mt-2 text-gray-300 font-semibold">{level}%</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
