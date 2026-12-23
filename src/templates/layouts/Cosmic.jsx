import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Navbar from "../../components/layout/Navbar";
import SocialSidebar from "../../components/layout/SocialSidebar";
import Footer from "../../components/layout/Footer";
import Home from "../../components/sections/Home";
import About from "../../components/sections/About";
import Experience from "../../components/sections/Experience";
import Skills from "../../components/sections/Skills";
import Automation from "../../components/sections/Automation";
import Work from "../../components/sections/Work";
import Contact from "../../components/sections/Contact";

/** The original 3D galaxy portfolio. */
const Cosmic = () => {
  const { show } = usePortfolio();
  return (
    <div className="text-slate-300">
      <Navbar />
      <SocialSidebar />
      <main>
        <Home />
        {show("about") && <About />}
        {show("experience") && <Experience />}
        {show("skills") && <Skills />}
        {show("automation") && <Automation />}
        {show("work") && <Work />}
        {show("contact") && <Contact />}
      </main>
      <Footer />
    </div>
  );
};

export default Cosmic;
