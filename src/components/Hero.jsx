import React, { useRef } from "react";
import heroImage from "../assets/tamim.jpg";
import { Link } from "react-router-dom";

import {
  SiCss3,
  SiJavascript,
  SiReact,
  SiVite,
  SiGithub,
  SiNextdotjs,
  SiMongodb,
} from "react-icons/si";
import { motion, useInView } from "framer-motion";

const icons = [
  { icon: <SiCss3 />, name: "CSS3", color: "text-blue-500" },
  { icon: <SiJavascript />, name: "JavaScript", color: "text-yellow-400" },
  { icon: <SiReact />, name: "React", color: "text-sky-400" },
  { icon: <SiVite />, name: "Vite", color: "text-purple-500" },
  { icon: <SiGithub />, name: "GitHub", color: "text-gray-400" },
  { icon: <SiNextdotjs />, name: "Next.js", color: "text-white" },
  { icon: <SiMongodb />, name: "MongoDB", color: "text-green-500" },
];

// Letter animation variants for headings
const sentence = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.3,
    },
  },
};

const letter = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

// Icons fade-in & scale animation variant with stagger
const iconVariants = {
  hidden: { opacity: 0, scale: 0.5, borderRadius: "50%" },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    borderRadius: "50%",
    transition: {
      delay: i * 0.4,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

// Overlay animation on hover (opacity change)
const overlayVariants = {
  rest: { opacity: 0.3 },
  hover: {
    opacity: 0.55,
    transition: { duration: 0.5 },
  },
};

function AnimatedText({ text, className }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.span
      className={className}
      variants={sentence}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      ref={ref}
      style={{ display: "inline-block", overflow: "hidden" }}
    >
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          variants={letter}
          style={{ display: "inline-block" }}
          aria-hidden="true"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative bg-gradient-to-r from-purple-900 via-indigo-950 to-black text-white min-h-[80vh] flex items-center">
      <div className="container mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center gap-20">
        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left space-y-6">
          <h2 className="text-indigo-400 uppercase tracking-widest font-semibold select-none">
            <AnimatedText text="Introduction" />
          </h2>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400 drop-shadow-lg">
            <AnimatedText text="I am Tamim" />
          </h1>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-purple-400 tracking-wide">
            <AnimatedText text="Professional Web Developer" />
          </h3>

          <motion.p
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 1 }}
            className="text-base sm:text-lg md:text-xl text-indigo-300 max-w-xl leading-relaxed tracking-wide"
          >
            I turn your digital dreams into reality with modern web design and development.
            Crafting unique and custom solutions to make your brand stand out.
          </motion.p>

          <div className="flex justify-center md:justify-start gap-8 mt-6 flex-wrap">
            <Link
              to="/portfolio"
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-indigo-700 hover:from-indigo-700 hover:to-purple-600 transition rounded-full text-white font-semibold shadow-lg whitespace-nowrap"
            >
              View My Work
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 border-2 border-purple-600 text-purple-300 hover:text-white hover:bg-purple-600 transition rounded-full font-semibold shadow-lg whitespace-nowrap"
            >
              Contact Me
            </Link>
          </div>
        </div>

        {/* Image + Orbiting Icons */}
        <div
          className="md:w-1/2 flex justify-center items-center relative"
          style={{ width: 380, height: 380, minWidth: 380 }}
        >
          {/* Profile Image container with overlay */}
          <motion.div
            className="relative w-[380px] h-[380px] overflow-hidden rounded-lg border-8 border-purple-700 shadow-[0_20px_50px_rgba(123,47,247,0.7)] bg-gradient-to-br from-purple-900 to-indigo-950 cursor-pointer"
            initial="rest"
            whileHover="hover"
            animate="rest"
          >
            <img
              src={heroImage}
              alt="Tamim - Web Developer"
              className="w-full h-full object-cover object-center"
              style={{ userSelect: "none" }}
            />
            {/* Overlay */}
            <motion.div
              className="absolute inset-0 bg-purple-900 rounded-lg pointer-events-none"
              variants={overlayVariants}
            />
          </motion.div>

          {/* Orbit container (fixed position icons in circle) */}
          <div
            className="absolute top-1/2 left-1/2"
            style={{
              width: 380,
              height: 380,
              marginTop: -190,
              marginLeft: -190,
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          >
            {icons.map(({ icon, name, color }, idx) => {
              const angle = (idx / icons.length) * 2 * Math.PI;
              const radius = 170;
              const x = radius * Math.cos(angle);
              const y = radius * Math.sin(angle);

              return (
                <motion.div
                  key={idx}
                  title={name}
                  className={`absolute rounded-full bg-purple-800 ${color} text-3xl flex items-center justify-center shadow-lg select-none`}
                  custom={idx}
                  initial="hidden"
                  animate="visible"
                  variants={iconVariants}
                  style={{
                    width: 50,
                    height: 50,
                    top: "50%",
                    left: "50%",
                    marginLeft: -25,
                    marginTop: -25,
                    x,
                    y,
                    pointerEvents: "auto",
                    userSelect: "none",
                  }}
                  whileHover={{
                    scale: 1.4,
                    backgroundColor: "rgba(123, 47, 247, 1)",
                    boxShadow: "0 0 15px rgba(123, 47, 247, 0.9)",
                  }}
                >
                  {icon}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
