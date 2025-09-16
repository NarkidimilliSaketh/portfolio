import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import certificationsData from "../data/certifications.json"; // Import the new data
import { backgrounds } from "../styles/backgrounds";

const Certifications = () => {
  return (
    <section id="certifications" className={`py-20 px-4 text-white ${backgrounds.neutral}`}>
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-3">Certifications</h2>
          <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-gray-900/50 p-6 rounded-xl border border-purple-800/50 shadow-lg flex flex-col"
            >
              <h3 className="text-xl font-bold text-purple-400 mb-2">{cert.title}</h3>
              <p className="text-gray-400 mb-4 flex-grow">Issued by: {cert.issuedBy}</p>
              <div className="mt-auto">
                <a 
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-purple-300 hover:text-white transition-colors"
                >
                  View Credential
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;