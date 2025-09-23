import React from "react";
import { Sparkles } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-lg shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-2">
          <Sparkles className="text-blue-600" />
          <h1 className="text-xl font-bold">El Leithy Coatings</h1>
        </div>
        <nav className="hidden md:flex space-x-6 font-medium">
          <a href="#hero" className="hover:text-blue-600 transition">Home</a>
          <a href="#services" className="hover:text-blue-600 transition">Services</a>
          <a href="#gallery" className="hover:text-blue-600 transition">Gallery</a>
          <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
