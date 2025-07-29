import React from "react";
import {
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiJavascript,
  SiReact,
  SiMongodb,
  SiFirebase,
  SiNodedotjs,
  SiWordpress,
  SiPhp,
  SiAdobephotoshop,
  SiYoutube,
  SiGoogleads,
  SiGoogletranslate,
} from "react-icons/si";
import { FaDigitalTachograph } from "react-icons/fa";

const skills = [
  { icon: <SiHtml5 />, name: "HTML5" },
  { icon: <SiCss3 />, name: "CSS3" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiReact />, name: "React" },
  { icon: <SiMongodb />, name: "MongoDB" },
  { icon: <SiFirebase />, name: "Firebase" },
  { icon: <SiNodedotjs />, name: "Node.js" },
  { icon: <SiWordpress />, name: "WordPress" },
  { icon: <SiPhp />, name: "PHP (Basic)" },
  { icon: <SiAdobephotoshop />, name: "Graphic Design (Basic)" },
  { icon: <SiYoutube />, name: "YouTube Content Creation" },
  { icon: <SiGoogleads />, name: "Digital Marketing" },
  { icon: <SiGoogletranslate />, name: "English Language" },
  
];

const services = [
  {
    icon: <SiReact />,
    title: "Web Development",
    description:
      "Building modern responsive websites using React, Tailwind, JavaScript, and Node.js.",
  },
  {
    icon: <SiWordpress />,
    title: "WordPress Customization",
    description:
      "Creating & customizing WordPress websites with themes, plugins, and SEO optimizations.",
  },
  {
    icon: <FaDigitalTachograph />,
    title: "Digital Marketing",
    description:
      "Promoting brands with SEO, social media marketing, and YouTube content strategies.",
  },
  {
    icon: <SiAdobephotoshop />,
    title: "Graphic Design",
    description:
      "Designing logos, banners, thumbnails, and other visual content to boost brand identity.",
  },
  {
    icon: <SiYoutube />,
    title: "YouTube Channel Management",
    description:
      "Creating, editing, and optimizing YouTube videos and managing channels for growth.",
  },
  {
    icon: <SiPhp />,
    title: "Backend Support",
    description:
      "Basic PHP coding and backend support for websites and web applications.",
  },
];

function SkillsAndServices() {
  return (
    <section
      id="skills"
      className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-950 text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl font-bold mb-3 text-center drop-shadow-lg">
          What I Can Do
        </h2>
        <p className="max-w-3xl mx-auto text-center text-indigo-300 mb-12 leading-relaxed">
          I have a wide range of skills and services to help your projects succeed.
          Here are the technologies I work with and the services I offer.
        </p>

        {/* Skills Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-8 mb-16 justify-center">
          {skills.map(({ icon, name }, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center space-y-2 text-indigo-100 hover:text-purple-400 transition cursor-default select-none"
              title={name}
            >
              <div className="text-5xl drop-shadow-lg">{icon}</div>
              <span className="text-sm font-semibold">{name}</span>
            </div>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {services.map(({ icon, title, description }, idx) => (
            <div
              key={idx}
              className="bg-indigo-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              <div className="text-4xl text-purple-400 mb-4">{icon}</div>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-indigo-300">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsAndServices;
