import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Portfolio from "./pages/portfolio";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import StartProject from "./pages/startProject";
import ProjectDetails from "./pages/startProject/ProjectDetails";
import ProjectTracking from "./pages/ProjectTracking";
import Blog from "./pages/blog/Blog";
import BlogDetails from "./pages/blog/BlogDetails";

export function useScrollAnimation() {
  const location = useLocation();

  useEffect(() => {
    let observer;

    // کمی صبر برای رندر کامل محتوای صفحه
    const timeout = setTimeout(() => {
      const elements = document.querySelectorAll(".scroll-anim");

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("show");
            } else {
              entry.target.classList.remove("show");
            }
          });
        },
        {
          threshold: 0.1,
        },
      );

      elements.forEach((el) => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timeout);
      observer?.disconnect();
    };
  }, [location.pathname]);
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

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
