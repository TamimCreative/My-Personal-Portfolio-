import React from "react";
import { Link } from "react-router-dom";

const services = [
  {
    id: 1,
    title: "Web Development",
    description: "Modern responsive websites using React, Tailwind, and Node.js.",
    image: "/src/assets/services/01.png",
  },
  {
    id: 2,
    title: "WordPress Customization",
    description: "Custom WordPress sites with themes, plugins, and SEO.",
    image: "/src/assets/services/02.png",
  },
  {
    id: 3,
    title: "Digital Marketing",
    description: "SEO, social media, and YouTube growth strategies.",
    image: "/src/assets/services/03.png",
  },
  {
    id: 4,
    title: "Graphic Design",
    description: "Logos, banners, thumbnails, and branding visuals.",
    image: "/src/assets/services/04.png",
  },
  {
    id: 5,
    title: "YouTube Channel Management",
    description: "Editing, optimization, and growth strategies for YouTube.",
    image: "/src/assets/services/05.png",
  },
  {
    id: 6,
    title: "Backend Support",
    description: "Basic PHP and backend development for web projects.",
    image: "/src/assets/services/06.png",
  },
];

function ServicesSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-purple-950 to-black text-white px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-12">My Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map(({ id, title, description, image }) => (
            <div
              key={id}
              className="relative group h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition"
            >
              {/* Background Image */}
              <img
                src={image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-80 group-hover:opacity-90 transition"></div>

              {/* Text Content */}
              <div className="absolute bottom-0 p-6 text-left">
                <h3 className="text-2xl font-bold mb-2">{title}</h3>
                <p className="text-gray-300 text-sm mb-4">{description}</p>
                <Link
                  to={`/services/${id}`}
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 rounded-full text-white font-semibold text-sm shadow-lg"
                >
                  See More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
