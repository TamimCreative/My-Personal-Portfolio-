import React, { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About Me", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Experience", path: "/experiences" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Pricing", path: "/pricing" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 bg-opacity-95 backdrop-blur-md shadow-xl z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
       <div
  className="
    text-3xl font-extrabold select-none tracking-wider
    bg-gradient-to-r from-purple-500 via-indigo-400 to-purple-600
    bg-clip-text text-transparent
    drop-shadow-[0_2px_5px_rgba(131,58,180,0.8)]
    cursor-pointer
    transition-transform duration-300 ease-in-out
    hover:scale-110 hover:drop-shadow-[0_0_15px_rgba(131,58,180,0.9)]
    animate-[pulse_3s_ease-in-out_infinite]
  "
  title="My Portfolio"
>
  MyPortfolio
</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-10">
          {links.map(({ name, path }) => (
            <li key={name} className="relative group">
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `font-medium text-indigo-200 transition-colors duration-300 hover:text-purple-400 ${
                    isActive ? "text-purple-400 font-bold" : ""
                  }`
                }
              >
                {name}
                <span
                  className={`absolute left-0 bottom-0 w-0 h-0.5 bg-purple-400 transition-all duration-300 group-hover:w-full ${
                    window.location.pathname === path ? "w-full" : ""
                  }`}
                />
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 cursor-pointer group"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span
            className={`block h-1 w-7 rounded-sm bg-indigo-300 transform transition duration-300 ease-in-out origin-left ${
              open ? "rotate-45 translate-y-2.5" : ""
            }`}
          ></span>
          <span
            className={`block h-1 w-7 rounded-sm bg-indigo-300 my-1 transition-opacity duration-300 ease-in-out ${
              open ? "opacity-0" : "opacity-100"
            }`}
          ></span>
          <span
            className={`block h-1 w-7 rounded-sm bg-indigo-300 transform transition duration-300 ease-in-out origin-left ${
              open ? "-rotate-45 -translate-y-2.5" : ""
            }`}
          ></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <ul
        className={`md:hidden bg-indigo-900 bg-opacity-90 backdrop-blur-md shadow-inner px-6 py-8 space-y-6 transform transition-all duration-300 origin-top ${
          open ? "scale-y-100 max-h-screen" : "scale-y-0 max-h-0 overflow-hidden"
        }`}
      >
        {links.map(({ name, path }) => (
          <li key={name}>
            <NavLink
              to={path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block text-indigo-200 hover:text-purple-400 font-semibold transition-colors duration-300 ${
                  isActive ? "text-purple-400 font-bold" : ""
                }`
              }
            >
              {name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
