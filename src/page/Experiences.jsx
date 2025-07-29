import React from "react";
import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaLaptopCode,
  FaGraduationCap,
  FaReact,
  FaWordpress,
  FaNodeJs,
} from "react-icons/fa";
import { SiTailwindcss, SiMongodb } from "react-icons/si";

const experiences = [
  {
    year: "2023 - Present",
    title: "Front-End Developer",
    company: "Business Nove Limited",
    description:
      "Specialized in developing modern, responsive, and high-performing web applications using React, Tailwind CSS, and JavaScript. Worked on over 10+ live projects optimizing speed, SEO, and design consistency.",
    responsibilities: [
      "Created reusable React components with Tailwind CSS.",
      "Optimized website performance and SEO for client projects.",
      "Integrated APIs and handled complex UI animations.",
      "Collaborated with backend teams to deliver full-stack solutions.",
    ],
    skills: [<FaReact key="react" />, <SiTailwindcss key="tailwind" />, <FaNodeJs key="node" />],
    projectLink: "#",
    icon: <FaLaptopCode className="text-purple-400 text-4xl" />,
  },
  {
    year: "2022 - 2023",
    title: "WordPress Developer",
    company: "Freelance",
    description:
      "Developed 20+ WordPress websites for businesses, focusing on custom themes, plugin integration, and SEO. Delivered e-commerce solutions and optimized user experience.",
    responsibilities: [
      "Custom WordPress themes and plugins.",
      "Website migration and speed optimization.",
      "Integrated WooCommerce for e-commerce solutions.",
      "Ensured websites were SEO-friendly and mobile-optimized.",
    ],
    skills: [<FaWordpress key="wp" />, <SiTailwindcss key="tailwind" />],
    projectLink: "#",
    icon: <FaBriefcase className="text-green-400 text-4xl" />,
  },
  {
    year: "2021 - 2022",
    title: "Computer Science Student",
    company: "Payar Alli University",
    description:
      "Completed coursework on programming, data structures, and web technologies. Built multiple academic projects focusing on modern frontend frameworks.",
    responsibilities: [
      "Learned JavaScript, React, and Backend basics.",
      "Worked on academic group projects.",
      "Gained strong problem-solving and debugging skills.",
    ],
    skills: [<FaReact key="react" />, <SiMongodb key="mongo" />],
    projectLink: "#",
    icon: <FaGraduationCap className="text-blue-400 text-4xl" />,
  },
];

function Experiences() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold mb-4">My Experiences</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            A detailed look at my professional journey, from learning the fundamentals to developing full-scale projects for clients and companies.
          </p>
          <div className="mt-6 flex justify-center gap-6">
            <a
              href="/assets/TamimCV.pdf"
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-full shadow-lg text-lg font-semibold"
              download
            >
              Download CV
            </a>
            <a
              href="/contact"
              className="px-6 py-3 bg-gray-700 hover:bg-gray-800 rounded-full shadow-lg text-lg font-semibold"
            >
              Hire Me
            </a>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative border-l-4 border-purple-500 pl-8 space-y-16">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              className="relative bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition hover:bg-gray-700"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
            >
              {/* Icon Circle */}
              <div className="absolute -left-14 top-8 bg-gray-900 border-4 border-purple-500 rounded-full w-16 h-16 flex items-center justify-center shadow-xl">
                {exp.icon}
              </div>

              {/* Experience Content */}
              <span className="text-purple-400 font-semibold">{exp.year}</span>
              <h3 className="text-3xl font-bold mt-2">{exp.title}</h3>
              <h4 className="text-lg text-gray-300">{exp.company}</h4>
              <p className="text-gray-400 mt-4">{exp.description}</p>

              {/* Responsibilities */}
              <ul className="list-disc list-inside mt-4 space-y-2 text-gray-300">
                {exp.responsibilities.map((task, i) => (
                  <li key={i}>{task}</li>
                ))}
              </ul>

              {/* Skills Used */}
              <div className="flex items-center gap-4 mt-6 flex-wrap">
                {exp.skills.map((skill, i) => (
                  <div key={i} className="text-3xl">{skill}</div>
                ))}
              </div>

              {/* Project Link */}
              <div className="mt-6">
                <a
                  href={exp.projectLink}
                  className="inline-block px-5 py-2 bg-purple-600 hover:bg-purple-700 rounded-full text-white shadow-lg"
                >
                  View Project
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experiences;
