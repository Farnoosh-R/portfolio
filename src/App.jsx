import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Portfolio from "./pages/portfolio";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/home";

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
        <Route  path="/" element={<Home />}/>
        <Route  path="/portfolio" element={<Portfolio />}/>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
