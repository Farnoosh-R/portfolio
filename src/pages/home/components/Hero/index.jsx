import hero from "../../assets/images/hero.png";
import { IoHeart } from "react-icons/io5";
import sentence from "../../assets/images/sentence.png";
import sentence1 from "../../assets/images/sentence1.png";
import Button from "../../../../components/shared/Button";

const Hero = () => {
  return (
    <section id="hero">
      <div className="app-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          <div className="flex flex-col items-center gap-5 scroll-anim" style={{ "--from": "translateX(100px)"}}>
            <div className="flex flex-col items-center">
              <h1 className="text-[var(--color-primary)]">
                طراحی و پیاده‌سازی
              </h1>
              <h1 className="text-[var(--color-accent)]">وب‌سایت شما</h1>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-[50px] h-[1px] bg-[var(--color-glow)]/50"></div>
              <div>
                <IoHeart color="var(--color-glow)" />
              </div>
              <div className="w-[50px] h-[1px] bg-[var(--color-glow)]/50"></div>
            </div>
            <div className="flex gap-2">
              <Button variant="primary" size="lg" to="/start-project">
                سفارش پروژه
              </Button>
              <Button variant="secondary" size="lg" to="https://t.me/StudioFarSupportBot" external>
               دریافت مشاوره
              </Button>
            </div>
            <img src={sentence} className="w-50" alt="" />
          </div>
          <div className="relative mt-10 lg:mt-0 scroll-anim" style={{ "--from": "translateX(-100px)"}}>
            <img
              src={sentence1}
              className="absolute right-10 top-0  w-70"
              alt=""
            />
            <div className="absolute -top-10 left-10 w-[200px] h-[200px] -z-1 rounded-full bg-[#eadacb]"></div>
            <div className="absolute top-3 left-0 lg:-left-15 w-[150px] h-[150px] lg:w-[400px] lg:h-[400px] -z-1 rounded-full bg-[var(--color-primary)]"></div>

            <div className="img-holder">
              <img src={hero} alt="hero" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
