import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Timeline from "../components/Timeline";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Achievements from "../components/Achievements";
import Certifications from "../components/certifications"; // Import the new component
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";

import timelineData from "../data/timeline.json";

const Home = () => {
  return (
    <>
      <div id="home"><Hero /></div>
      <div id="about"><About /></div>
      <div id="education"><Timeline title="Education" items={timelineData.education} /></div>
      <div id="experience"><Timeline title="Internship" items={timelineData.experience} /></div>
      <div id="skills"><Skills /></div>
      <div id="projects"><Projects /></div>
      <div id="certifications"><Certifications /></div>
      <div id="achievements"><Achievements /></div>
      <div id="gallery"><Gallery /></div>
      <div id="contact"><Contact /></div>
    </>
  );
};

export default Home;