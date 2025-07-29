import React from "react";
import {
  CodeBracketIcon,
  DeviceTabletIcon,
  ChartBarIcon,
  PencilSquareIcon,
  GlobeAltIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/solid";

const services = [
  {
    id: 1,
    icon: <CodeBracketIcon className="h-10 w-10 text-purple-500" />,
    title: "Web Development",
    description:
      "Building fast, responsive, and SEO-optimized websites using React, Tailwind CSS, and modern JavaScript.",
  },
  {
    id: 2,
    icon: <DeviceTabletIcon className="h-10 w-10 text-purple-500" />,
    title: "WordPress Customization",
    description:
      "Professional WordPress theme and plugin customization tailored to your needs.",
  },
  {
    id: 3,
    icon: <ChartBarIcon className="h-10 w-10 text-purple-500" />,
    title: "Digital Marketing",
    description:
      "SEO, Google Ads, and YouTube channel growth strategies for maximum online visibility.",
  },
  {
    id: 4,
    icon: <PencilSquareIcon className="h-10 w-10 text-purple-500" />,
    title: "UI/UX Design",
    description:
      "Intuitive and attractive user interfaces with a focus on user experience and branding.",
  },
  {
    id: 5,
    icon: <GlobeAltIcon className="h-10 w-10 text-purple-500" />,
    title: "Content Creation",
    description:
      "High-quality content for blogs, websites, and social media platforms.",
  },
  {
    id: 6,
    icon: <VideoCameraIcon className="h-10 w-10 text-purple-500" />,
    title: "YouTube Channel Management",
    description:
      "Content strategy, video editing, and growth tactics for successful YouTube channels.",
  },
];

function About() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-gray-900 via-purple-900 to-indigo-900 text-white px-6 py-20">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h1 className="text-5xl font-extrabold mb-10 text-center md:text-left">
          About Me
        </h1>

        <div className="flex flex-col md:flex-row md:gap-16 items-center">
          {/* Left side: Image */}
          <div className="w-full md:w-1/3 mb-10 md:mb-0 flex justify-center md:justify-start">
            <img
              src="/src/assets/tamim.png"
              alt="Tamim Ahamed"
              className="rounded-3xl shadow-2xl max-w-xs md:max-w-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Right side: Content */}
          <div className="w-full md:w-2/3 space-y-8">
            {/* Introduction */}
            <div>
              <h2 className="text-3xl font-semibold mb-4">Hi, I’m Tamim Ahamed</h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                I am a passionate Software Developer and Digital Creator with over{" "}
                <span className="text-purple-400 font-bold">3 years</span> of
                experience specializing in front-end development using React, Tailwind
                CSS, and JavaScript. I also have hands-on experience with backend
                technologies like Node.js and MongoDB, making me a versatile full-stack
                developer.
              </p>
            </div>

            {/* Professional Skills */}
            <div>
              <h3 className="text-2xl font-semibold mb-6">Professional Skills & Services</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {services.map(({ id, icon, title, description }) => (
                  <div
                    key={id}
                    className="bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-purple-600 transition-shadow duration-300 flex gap-5"
                  >
                    <div>{icon}</div>
                    <div>
                      <h4 className="text-xl font-semibold mb-2 text-purple-400">
                        {title}
                      </h4>
                      <p className="text-gray-300 text-sm">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Work Philosophy */}
            <div>
              <h3 className="text-2xl font-semibold mb-3">My Work Philosophy</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                I believe in delivering high-quality work with great attention to
                detail, clear communication, and timely delivery. My approach combines
                creativity and technical expertise to solve problems effectively and
                help clients grow their online presence. I am always eager to learn and
                adapt to the latest technologies and trends.
              </p>
            </div>

            {/* Personal Interests */}
            <div>
              <h3 className="text-2xl font-semibold mb-3">Personal Interests</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                When I am not coding or creating content, I enjoy exploring new
                technologies, reading about AI and software development, and watching
                tech tutorials. I’m also passionate about digital marketing strategies
                and online branding.
              </p>
            </div>

            {/* Contact CTA */}
            <div className="mt-6">
              <a
                href="/contact"
                className="inline-block bg-purple-600 hover:bg-purple-700 transition px-8 py-3 rounded-full font-semibold text-white shadow-lg"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <h4 className="text-4xl font-extrabold text-purple-400 mb-2">3+</h4>
            <p className="text-gray-300">Years of Experience</p>
          </div>
          <div>
            <h4 className="text-4xl font-extrabold text-purple-400 mb-2">50+</h4>
            <p className="text-gray-300">Projects Completed</p>
          </div>
          <div>
            <h4 className="text-4xl font-extrabold text-purple-400 mb-2">100%</h4>
            <p className="text-gray-300">Client Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
