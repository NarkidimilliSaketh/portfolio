import React from "react";
import { motion } from "framer-motion";
import skillsData from "../data/skills.json"; // Import data
import { backgrounds } from "../styles/backgrounds"; // Add this import at the top


const Skills = () => {
  return (
    
    <section id="skills" className={`py-20 px-4 text-white ${backgrounds.neutral}`}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-3">Skills</h2>
          <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full"></div>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-900/50 p-6 rounded-xl border border-purple-800/50 shadow-lg"
            >
              <h3 className="text-xl font-semibold text-purple-400 mb-4">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill, i) => (
                  <li key={i} className="flex items-center">
                    <span className="text-purple-500 mr-2">▪</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;