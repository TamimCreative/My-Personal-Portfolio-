import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-900 text-indigo-300 shadow-inner mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* 1. About Me */}
        <div className="space-y-4">
          <h2 className="text-3xl font-extrabold text-purple-400 drop-shadow-lg select-none">
            About Me
          </h2>
          <p className="text-gray-400 max-w-xs leading-relaxed">
            I am Tamim, a passionate professional web developer crafting modern,
            responsive websites with a focus on user experience and clean design.
          </p>
          <p className="text-gray-400 max-w-xs leading-relaxed">
            Let’s work together to turn your ideas into reality!
          </p>
        </div>

        {/* 2. Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-purple-300 mb-5">
            Quick Links
          </h3>
          <ul className="space-y-3">
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? "text-purple-400 font-semibold"
                    : "hover:text-purple-400 transition duration-300 font-medium"
                }
              >
                About Me
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/portfolio"
                className={({ isActive }) =>
                  isActive
                    ? "text-purple-400 font-semibold"
                    : "hover:text-purple-400 transition duration-300 font-medium"
                }
              >
                Portfolio
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/pricing"
                className={({ isActive }) =>
                  isActive
                    ? "text-purple-400 font-semibold"
                    : "hover:text-purple-400 transition duration-300 font-medium"
                }
              >
                Pricing
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive
                    ? "text-purple-400 font-semibold"
                    : "hover:text-purple-400 transition duration-300 font-medium"
                }
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </div>

        {/* 3. Social Icons */}
        <div>
          <h3 className="text-xl font-semibold text-purple-300 mb-5">
            Connect With Me
          </h3>
          <div className="flex space-x-8 text-indigo-300 text-2xl md:text-3xl">
            {/* Facebook */}
            <a
              href="#"
              className="hover:text-purple-400 transition-transform duration-300 hover:scale-110 shadow-md"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF />
            </a>

            {/* Instagram */}
            <a
              href="#"
              className="hover:text-purple-400 transition-transform duration-300 hover:scale-110 shadow-md"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>

            {/* LinkedIn (Twitter replaced) */}
            <a
              href="https://www.linkedin.com/in/tamim-ahamed-b983ab386/"
              className="hover:text-blue-500 transition-transform duration-300 hover:scale-110 shadow-md"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn />
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/@TamimArtLens"
              className="hover:text-red-600 transition-transform duration-300 hover:scale-110 shadow-md"
              aria-label="YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* 4. Map */}
        <div className="rounded-lg overflow-hidden shadow-lg border border-purple-700">
          <iframe
            title="My Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.902524815012!2d90.39083491541676!3d23.75090308459145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7efbdf5f2a3%3A0x4e43c71bcb8e981f!2sMirpur%2C%20Dhaka%201207!5e0!3m2!1sen!2sbd!4v1690707374662!5m2!1sen!2sbd"
            width="100%"
            height="220"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="filter grayscale contrast-90 hover:filter-none transition duration-700"
          ></iframe>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-indigo-400 text-sm pt-6 border-t border-indigo-700 select-none">
        © {new Date().getFullYear()} My Portfolio. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
