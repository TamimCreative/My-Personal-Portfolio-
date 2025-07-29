import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "./Footer";


function Root() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 shadow-lg bg-gradient-to-r from-indigo-900 via-purple-800 to-indigo-900 backdrop-blur-md bg-opacity-80">
        <Navbar />
      </header>

      {/* Main content wrapper with padding-top to avoid header overlap */}
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="mt-auto">
        <Footer></Footer>
      </footer>
    </div>
  );
}

export default Root;
