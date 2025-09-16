import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import projectsData from "../data/projects.json"; // Import data
import { backgrounds } from "../styles/backgrounds"; // Add this import at the top


const Projects = () => {
  return (
    // ... inside the component ...
<section id="..." className={`py-20 px-4 text-white ${backgrounds.secondary}`}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-3">Featured Projects</h2>
          <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full"></div>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-gray-900/50 p-6 rounded-xl border border-purple-800/50 shadow-lg flex flex-col"
            >
              <h3 className="text-xl font-bold text-purple-400 mb-2">{project.title}</h3>
              <p className="text-gray-400 mb-4 flex-grow">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, i) => (
                  <span key={i} className="bg-purple-600/30 text-purple-300 text-xs font-semibold px-3 py-1 rounded-full">{tag}</span>
                ))}
              </div>
              <div className="flex items-center gap-4 mt-auto">
                <a href={project.githubLink} className="text-gray-400 hover:text-purple-400 transition-colors"><Github size={20} /></a>
                <a href={project.liveLink} className="text-gray-400 hover:text-purple-400 transition-colors"><ExternalLink size={20} /></a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;