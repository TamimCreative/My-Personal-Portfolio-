import React, { useState } from "react";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiYoutube,
  SiWordpress,
  SiNodedotjs,
  SiGoogle,
  SiGithub,
  SiAdobephotoshop,
  SiDigitalocean,
  SiPhp,
  SiMongodb,
  SiExpress,
  SiBootstrap,
} from "react-icons/si";

const skills = [
  { name: "HTML", level: 95, icon: <SiHtml5 className="text-orange-600 w-6 h-6" /> },
  { name: "CSS", level: 90, icon: <SiCss3 className="text-blue-600 w-6 h-6" /> },
  { name: "JavaScript", level: 85, icon: <SiJavascript className="text-yellow-400 w-6 h-6" /> },
  { name: "React", level: 80, icon: <SiReact className="text-cyan-400 w-6 h-6" /> },
  { name: "Tailwind CSS", level: 75, icon: <SiTailwindcss className="text-teal-400 w-6 h-6" /> },
  { name: "YouTube Content Creation", level: 70, icon: <SiYoutube className="text-red-600 w-6 h-6" /> },
  { name: "WordPress", level: 75, icon: <SiWordpress className="text-blue-700 w-6 h-6" /> },
  { name: "Node.js", level: 65, icon: <SiNodedotjs className="text-green-600 w-6 h-6" /> },
  { name: "SEO", level: 60, icon: <SiGoogle className="text-green-500 w-6 h-6" /> },
  { name: "Git & GitHub", level: 70, icon: <SiGithub className="text-gray-300 w-6 h-6" /> },
  { name: "Photoshop", level: 55, icon: <SiAdobephotoshop className="text-blue-500 w-6 h-6" /> },
  { name: "Digital Marketing", level: 50, icon: <SiDigitalocean className="text-blue-400 w-6 h-6" /> },
  { name: "PHP", level: 60, icon: <SiPhp className="text-purple-700 w-6 h-6" /> },
  { name: "MongoDB", level: 65, icon: <SiMongodb className="text-green-700 w-6 h-6" /> },
  { name: "Express.js", level: 60, icon: <SiExpress className="text-gray-400 w-6 h-6" /> },
  { name: "Bootstrap", level: 70, icon: <SiBootstrap className="text-purple-600 w-6 h-6" /> },
];

function ExperienceAndSkills() {
  const totalExperienceYears = 3;
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-purple-950 to-black text-white px-6">
      <div className="max-w-6xl mx-auto">
        {/* Experience Summary */}
        <div className="mb-16 text-center">
          <h2 className="text-5xl font-bold mb-4">My Experience</h2>
          <p className="text-xl text-gray-300">
            I have <span className="text-purple-500 font-semibold">{totalExperienceYears} years</span> of professional experience in
            web development, design, and digital marketing.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {skills.map(({ name, level, icon }, idx) => (
            <div
              key={idx}
              className="bg-gray-800 rounded-xl p-6 shadow-lg cursor-pointer"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span>{icon}</span>
                  <h3 className="text-lg font-semibold">{name}</h3>
                </div>
                <span className="text-sm text-gray-300">{level}%</span>
              </div>

              <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
                <div
                  className={`bg-purple-600 h-4 rounded-full transition-all duration-700 ease-in-out`}
                  style={{
                    width: hoveredIndex === idx ? `${level}%` : "0%",
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperienceAndSkills;
