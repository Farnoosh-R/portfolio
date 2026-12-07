import Hero from "./components/Hero";
import Services from "./components/Services";
import Technologies from "./components/Technologies";

const Home = () => {
  return (
    <div id="home" className="page flex flex-col gap-20">
      <Hero />
      <Services />
      <Technologies />
    </div>
  );
};
export default Home;
