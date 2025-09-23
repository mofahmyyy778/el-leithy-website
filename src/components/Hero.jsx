import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="hero"
      className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-gray-100 to-white"
    >
      <motion.h1
        className="text-5xl md:text-6xl font-bold mb-6"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Industrial Coating Excellence
      </motion.h1>
      <p className="text-lg text-gray-600 mb-8 max-w-xl">
        Specialized in protective coatings and surface treatments to extend the
        life of your equipment and structures.
      </p>
      <motion.a
        href="#services"
        className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-blue-700 transition"
        whileHover={{ scale: 1.05 }}
      >
        Explore Services <ArrowDown />
      </motion.a>
    </section>
  );
};

export default Hero;
