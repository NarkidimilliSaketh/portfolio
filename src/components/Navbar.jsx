import React, { useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";

const Navbar = () => {
  const [dark, setDark] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = ["Home", "About", "Education", "Experience", "Skills", "Projects", "Achievements", "Gallery", "Contact"];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-purple-900 to-indigo-900 text-white sticky top-0 z-50 shadow-lg">
      <h1 className="text-xl font-bold">Saketh Narkidimilli</h1>
      
      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-6">
        {navItems.map((item) => (
          <li key={item} className="hover:text-purple-400 cursor-pointer transition-colors duration-300">
            <a href={`#${item.toLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-4">
        
        
        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full h-screen bg-gray-950 md:hidden">
          <ul className="flex flex-col items-center justify-center h-full gap-8">
            {navItems.map((item) => (
              <li 
                key={item} 
                className="text-2xl hover:text-purple-400 cursor-pointer"
              >
                <a href={`#${item.toLowerCase()}`} onClick={handleLinkClick}>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;