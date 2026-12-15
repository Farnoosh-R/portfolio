import Cta from "./components/CTA";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import Technologies from "./components/Technologies";
import WorkFlow from "./components/WorkFlow";

const Home = () => {
  return (
    <div id="home" className="page flex flex-col gap-20">
      <Hero />
      <Services />
      <Technologies />
      <Portfolio />
      <WorkFlow />
      <Cta />
    </div>
  );
};
export default Home;
