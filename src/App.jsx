import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Portfolio from "./pages/portfolio";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import StartProject from "./pages/startProject";
import ProjectDetails from "./pages/startProject/ProjectDetails";
import ProjectTracking from "./pages/ProjectTracking";

export function useScrollAnimation() {
  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-anim");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("show");
            void entry.target.offsetWidth;
            entry.target.classList.add("show");
          } else {
            entry.target.classList.remove("show");
          }
        });
      },
      {
        threshold: 0.2,
      },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function App() {
  useScrollAnimation();

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Project Order */}
        <Route path="/start-project" element={<StartProject />} />
        <Route path="/start-project/:type" element={<ProjectDetails />} />
        <Route path="/track-project" element={<ProjectTracking />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
