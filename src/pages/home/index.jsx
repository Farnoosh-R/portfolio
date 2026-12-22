import { Helmet } from "react-helmet-async";
import Cta from "./components/CTA";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import Technologies from "./components/Technologies";
import WorkFlow from "./components/WorkFlow";

const Home = () => {
  return (
    <div id="home" className="page flex flex-col gap-20">
      <Helmet>
        <title>طراحی سایت اختصاصی | استودیو فر</title>

        <meta
          name="description"
          content="طراحی سایت شخصی، شرکتی، فروشگاهی و لندینگ پیج اختصاصی با استودیو فار."
        />

        <link rel="canonical" href="https://studiofar.ir/" />
      </Helmet>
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
