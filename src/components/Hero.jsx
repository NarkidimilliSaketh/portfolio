import React from "react";
import { motion } from "framer-motion";
import { Linkedin, Github, Download, ExternalLink } from "lucide-react";
import { backgrounds } from "../styles/backgrounds";
import socialsData from "../data/socials.json"; // Import the social links

const Hero = () => {
  return (
    <section className={`h-screen flex flex-col justify-center items-center text-white text-center px-4 ${backgrounds.neutral}`}>
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-bold"
      >
        Hi, I'm Saketh 👋
      </motion.h1>
      <p className="mt-4 text-lg">AI & ML Enthusiast | Developer | Innovator</p>

      {/* --- ADD THIS BLOCK FOR THE NEW BUTTONS --- */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-8 flex flex-col sm:flex-row items-center gap-4"
      >
        {/* LinkedIn Button */}
        <a
          href={socialsData.linkedin}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-6 py-3 font-semibold text-white bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg shadow-lg hover:scale-105 hover:shadow-purple-500/50 transition-all duration-300"
        >
          <Linkedin size={20} />
          LinkedIn
          <ExternalLink size={16} />
        </a>

        {/* GitHub Button */}
        <a
          href={socialsData.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-6 py-3 font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-700 rounded-lg shadow-lg hover:scale-105 hover:shadow-indigo-500/50 transition-all duration-300"
        >
          <Github size={20} />
          GitHub
          <ExternalLink size={16} />
        </a>

        {/* Resume Button */}
        <a
          href={socialsData.resume}
          download
          className="flex items-center gap-2 px-6 py-3 font-semibold text-white bg-gradient-to-r from-indigo-700 to-blue-800 rounded-lg shadow-lg hover:scale-105 hover:shadow-blue-500/50 transition-all duration-300"
        >
          <Download size={20} />
          Resume
        </a>
      </motion.div>
      {/* --- END OF BLOCK --- */}
      
    </section>
  );
};

export default Hero;