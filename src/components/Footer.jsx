import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import socialsData from "../data/socials.json"; // Import the social links

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-6 text-center">
      <p>© 2025 Saketh | All Rights Reserved</p>
      <div className="flex justify-center gap-6 mt-4">
        <a 
          href={socialsData.github} 
          target="_blank" 
          rel="noreferrer" 
          className="hover:text-white transition-colors"
        >
          <Github />
        </a>
        <a 
          href={socialsData.linkedin} 
          target="_blank" 
          rel="noreferrer" 
          className="hover:text-white transition-colors"
        >
          <Linkedin />
        </a>
        <a 
          href={`mailto:${socialsData.email}`} 
          className="hover:text-white transition-colors"
        >
          <Mail />
        </a>
      </div>
    </footer>
  );
};

export default Footer;