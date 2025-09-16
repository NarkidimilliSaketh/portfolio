import React from "react";
import { motion } from "framer-motion";
import { Award, Code, Users, Badge } from "lucide-react";
import achievementsData from "../data/achievements.json"; // Import data
import { backgrounds } from "../styles/backgrounds"; // Add this import at the top


const iconComponents = {
  Award,
  Code,
  Users,
  Badge,
};

const Achievements = () => {
  return (
    // ... inside the component ...
    <section id="achievements" className={`py-20 px-4 text-white ${backgrounds.neutral}`}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-3">Achievements & Recognition</h2>
          <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full"></div>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievementsData.map((achievement, index) => {
            const IconComponent = iconComponents[achievement.icon];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-gray-900/50 p-8 rounded-xl border border-purple-800/50 shadow-lg text-center flex flex-col items-center"
              >
                <div className="mb-4">
                  {IconComponent && <IconComponent size={32} className="text-purple-400" />}
                </div>
                <h3 className="text-xl font-bold text-purple-400 mb-3">{achievement.title}</h3>
                <p className="text-gray-400 leading-relaxed">{achievement.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;