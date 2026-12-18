import React, { useEffect } from "react";
import { meta } from "./config";
import Navbar from "./components/layout/Navbar";
import SocialSidebar from "./components/layout/SocialSidebar";
import Footer from "./components/layout/Footer";
import Home from "./components/sections/Home";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Work from "./components/sections/Work";
import Contact from "./components/sections/Contact";

function App() {
  // Keep the tab title / description in sync with src/config/site.js.
  useEffect(() => {
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  }, []);

  return (
    <>
      <Navbar />
      <SocialSidebar />
      <main>
        <Home />
        <About />
        <Skills />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
