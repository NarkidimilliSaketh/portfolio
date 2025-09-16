import React from "react";
import { motion } from "framer-motion";
import profileImage from "/images/profile.jpg";
import { backgrounds } from "../styles/backgrounds"; // Import styles

const About = () => {
  return (
    <section id="about" className={`py-20 px-4 text-white ${backgrounds.primary}`}>
      {/* ... rest of the component is unchanged ... */}
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-3">About Me</h2>
          <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full"></div>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center md:col-span-1"
          >
            <div className="relative w-64 h-64 p-1 rounded-full bg-gradient-to-br from-purple-600 to-pink-500">
              <img 
                src={profileImage} 
                alt="Saketh" 
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-2 space-y-8"
          >
            <div className="bg-gray-900/50 p-6 rounded-xl border border-purple-800/50 shadow-lg">
              <h3 className="text-2xl font-bold text-purple-400 mb-3">Passionate About Innovation</h3>
              <p className="text-gray-300 leading-relaxed">
                Final year Computer Science student (graduating 2026) with proven expertise in distributed systems, algorithms, and AI. Passionate about building scalable, customer-obsessed solutions and eager to
contribute to large-scale distributed environment to solve complex technical challenges. Solved 500+
DSA problems, demonstrating strong problem-solving abilities.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-gray-900/50 p-6 rounded-xl border border-purple-800/50 shadow-lg text-center">
                <h4 className="text-xl font-semibold text-purple-400">Education</h4>
                <p className="text-gray-300 mt-2">B.Tech CSE(AI)</p>
                <p className="text-gray-400 text-sm">CGPA: 9.15</p>
              </div>
              <div className="bg-gray-900/50 p-6 rounded-xl border border-purple-800/50 shadow-lg text-center">
                <h4 className="text-xl font-semibold text-purple-400">Experience</h4>
                <p className="text-gray-300 mt-2">Product Development Intern</p>
                <p className="text-gray-400 text-sm">NIT-AP</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;