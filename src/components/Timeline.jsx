import React from "react";
import { motion } from "framer-motion";
import { backgrounds } from "../styles/backgrounds";

const Timeline = ({ title, items }) => {
  return (
    <section className={`py-20 px-4 text-white ${backgrounds.secondary}`}>
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold mb-3">{title}</h2>
        <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full"></div>
      </motion.div>

      <div className="relative max-w-4xl mx-auto">
        <div className="absolute left-4 sm:left-1/2 w-0.5 h-full bg-purple-800/50"></div>
        
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className={`mb-12 flex items-center w-full ${index % 2 === 0 ? 'sm:justify-start' : 'sm:justify-end'}`}
          >
            <div className={`w-full sm:w-1/2 ${index % 2 === 0 ? 'sm:pr-8' : 'sm:pl-8'}`}>
              <div className="relative bg-gray-900/50 p-6 rounded-xl border border-purple-800/50 shadow-lg">
                {/* Dot on the timeline */}
                <div className="absolute w-4 h-4 bg-purple-500 rounded-full top-8 -translate-y-1/2 sm:left-auto sm:right-auto sm:-translate-x-1/2" 
                     style={index % 2 === 0 ? { right: '-2.5rem' } : { left: '-2.5rem' }}>
                </div>
                
                {/* --- MODIFIED HEADER SECTION --- */}
                {/* This Flexbox container prevents the title and date from overlapping */}
                <div className="flex justify-between items-start gap-4 mb-1">
                  <h3 className="text-xl font-bold text-purple-400">{item.title}</h3>
                  <span className="text-xs font-semibold bg-purple-600/50 text-purple-300 px-2 py-1 rounded-md whitespace-nowrap">
                    {item.date}
                  </span>
                </div>
                {/* --- END OF MODIFIED SECTION --- */}
                
                <p className="text-sm text-gray-400 mb-3">{item.subtitle}</p>
                <p className="text-gray-300 leading-relaxed">{item.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;