import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaPaintBrush, FaYoutube, FaBullhorn } from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Web Development",
    price: "$800",
    duration: "10-14 Days Delivery",
    icon: <FaCode className="text-5xl text-purple-300" />,
    image: "/src/assets/services/01.png",
    features: [
      "Full-Stack Website",
      "Responsive + Optimized",
      "SEO & Speed Optimized",
      "E-commerce Ready",
      "Unlimited Revisions",
    ],
  },
  {
    id: 2,
    title: "Graphics Design",
    price: "$500",
    duration: "7 Days Delivery",
    icon: <FaPaintBrush className="text-5xl text-pink-300" />,
    image: "/src/assets/services/02.png",
    features: [
      "Logo & Branding",
      "Professional Banners",
      "Thumbnails & Social Media Kits",
      "Unlimited Concepts",
      "Source Files Included",
    ],
  },
  {
    id: 3,
    title: "YouTube Growth",
    price: "$600",
    duration: "15-20 Days Delivery",
    icon: <FaYoutube className="text-5xl text-red-400" />,
    image: "/src/assets/services/03.png",
    features: [
      "Channel Optimization",
      "Custom Thumbnails & Titles",
      "Trending Strategy",
      "Monetization Guidance",
      "2 Months Support",
    ],
  },
  {
    id: 4,
    title: "Digital Marketing",
    price: "$1000",
    duration: "30 Days Campaign",
    icon: <FaBullhorn className="text-5xl text-green-400" />,
    image: "/src/assets/services/04.png",
    features: [
      "Google & Facebook Ads",
      "Full SEO Strategy",
      "Lead Generation",
      "Social Media Management",
      "Detailed Analytics Reports",
    ],
  },
];

function Pricing() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-gray-900 via-black to-gray-950 text-white">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-5xl font-extrabold mb-4">Premium Services</h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          High-end, professional services designed to grow your brand, business, and online presence.
        </p>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {services.map((service, idx) => (
          <motion.div
            key={service.id}
            className="relative rounded-3xl shadow-xl overflow-hidden group h-[500px] flex flex-col justify-between text-center text-white transition-all duration-500"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: idx * 0.3 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${service.image})` }}
            ></div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/70 group-hover:bg-gradient-to-br group-hover:from-purple-600/70 group-hover:via-indigo-600/70 group-hover:to-pink-600/70 transition-all duration-700"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full justify-center items-center px-6">
              {service.icon}
              <h3 className="text-3xl font-bold mt-4">{service.title}</h3>
              <p className="text-4xl font-extrabold my-4">{service.price}</p>
              <p className="text-gray-300 mb-4">{service.duration}</p>

              {/* Features */}
              <ul className="space-y-3 text-gray-200 mb-6">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 justify-center">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-full font-semibold shadow-lg transition hover:scale-110">
                Get Started
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Pricing;
