import SwiperSlider from "../../components/ui/slider/SwiperSlider";
import slide1 from "../../assets/images/layout/slide1.png";
import slide2 from "../../assets/images/layout/slide2.png";
import slide3 from "../../assets/images/layout/slide3.png";
import slide4 from "../../assets/images/layout/slide4.png";
import slide5 from "../../assets/images/layout/slide5.png";
import forest from "../../assets/images/layout/forest.jpg";
import {
  FaInstagram,
  FaTelegramPlane,
  FaWhatsapp,
  FaLinkedin,
  FaLightbulb,
} from "react-icons/fa";
import { HiCheck } from "react-icons/hi";
import Button from "../../components/shared/Button";
import { Helmet } from "react-helmet-async";

const Portfolio = () => {
  const slides = [
    {
      id: 1,
      image: slide1,
      title: "Luxury Resort",
      buttonText: "Explore",
    },
    {
      id: 2,
      image: slide2,
      title: "Luxury Resort",
      buttonText: "Explore",
    },
    {
      id: 3,
      image: slide3,
      title: "Luxury Resort",
      buttonText: "Explore",
    },
    {
      id: 4,
      image: slide4,
      title: "Luxury Resort",
      buttonText: "Explore",
    },
    {
      id: 5,
      image: slide5,
      title: "Luxury Resort",
      buttonText: "Explore",
    },
  ];

  return (
    <div
      id="portfolio"
      className="relative min-h-[100dvh] bg-cover overflow-y-auto flex flex-col gap-5 items-center justify-center py-10"
      style={{
        backgroundImage: `url(${forest})`,
        // "--from": "scale(0.9)",
      }}
    >
      <Helmet>
        <title>نمونه کار طراحی سایت | پروژه‌های استودیو فر</title>

        <meta
          name="description"
          content="نمونه‌کارهای طراحی سایت استودیو فر را مشاهده کنید؛ مجموعه‌ای از پروژه‌های شخصی، شرکتی، فروشگاهی و لندینگ پیج با طراحی اختصاصی."
        />

        <link rel="canonical" href="https://studiofar.ir/portfolio" />

        <meta
          property="og:title"
          content="نمونه‌کارهای طراحی سایت | استودیو فر"
        />
        <meta
          property="og:description"
          content="مشاهده پروژه‌های طراحی و پیاده‌سازی وب‌سایت استودیو فر."
        />
        <meta property="og:url" content="https://studiofar.ir/portfolio" />
      </Helmet>
      <div className="absolute inset-0 bg-black/50 z-0" />
      <div className="relative mt-20 app-container-portfo grid grid-cols-1 lg:grid-cols-2 border-3 border-white/20 rounded-4xl overflow-hidden">
        <div className="flex flex-col gap-4 p-10">
          <h2
            className="bg-center bg-cover bg-clip-text text-transparent drop-shadow-2xl block sm:hidden"
            style={{ backgroundImage: `url(${forest})` }}
          >
            DIGITAL DREAMS
          </h2>
          <div className="h-giant text-white text-left drop-shadow-2xl -ml-9 hidden sm:block">
            TAL
          </div>

          <SwiperSlider items={slides} />
        </div>

        <div className="relative p-10 flex flex-col gap-7 text-white">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-md z-0" />

          <div className="relative z-10 flex flex-col gap-7">
            <div className="-mr-10 hidden sm:block">
              <div
                className="h-giant bg-center bg-cover bg-clip-text text-transparent drop-shadow-2xl"
                style={{ backgroundImage: `url(${forest})` }}
              >
                DIGI
              </div>

              <div
                className="h-giant bg-center bg-cover bg-clip-text text-transparent drop-shadow-2xl"
                style={{ backgroundImage: `url(${forest})` }}
              >
                DREAMS
              </div>
            </div>
            <div className="flex flex-col gap-10">
              <h4 className="text-[var(--text-secondary)]">
                ترکیب طراحی و کدنویسی برای ساخت تجربه‌های دیجیتال جذاب و کاربردی
              </h4>

              <div className="flex flex-col gap-5">
                <div className="flex gap-1">
                  <FaLightbulb color="var(--color-glow)" size={15} />
                  <div className="text-white">
                    ساخت UI های مدرن، سبک و کاربرمحور
                  </div>
                </div>
                <div className="flex gap-1">
                  <FaLightbulb color="var(--color-glow)" size={15} />
                  <div className="text-white">
                    هر پروژه نتیجه ترکیب طراحی و کدنویسی تمیز
                  </div>
                </div>
                <div className="flex gap-1">
                  <FaLightbulb color="var(--color-glow)" size={15} />
                  <div className="text-white">
                    تبدیل ایده‌ها به رابط‌های واقعی و قابل استفاده
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-10 justify-center sm:justify-between mt-10">
              <div>
                <div className="flex flex-col items-end gap-3 items-center text-[16px]">
                  <div className="flex gap-1">
                    <a
                      href="https://demo1.farnooshstudio.ir"
                      target="_blank"
                      className="hover:text-[var(--color-glow)]"
                    >
                      demo1.farnooshstudio.ir
                    </a>
                    <HiCheck color="var(--color-glow)" size={18} />
                  </div>
                  <div className="flex gap-1">
                    <a
                      href="https://demo2.farnooshstudio.ir"
                      target="_blank"
                      className="hover:text-[var(--color-glow)]"
                    >
                      demo2.farnooshstudio.ir
                    </a>
                    <HiCheck color="var(--color-glow)" size={18} />
                  </div>
                  <div className="flex gap-1">
                    <a
                      href="https://demo3.farnooshstudio.ir/"
                      target="_blank"
                      className="hover:text-[var(--color-glow)]"
                    >
                      demo3.farnooshstudio.ir
                    </a>
                    <HiCheck color="var(--color-glow)" size={18} />
                  </div>
                  <div className="flex gap-1">
                    <a
                      href="https://demo4.farnooshstudio.ir/"
                      target="_blank"
                      className="hover:text-[var(--color-glow)]"
                    >
                      demo4.farnooshstudio.ir
                    </a>
                    <HiCheck color="var(--color-glow)" size={18} />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-7 items-end">
                <Button
                  variant="glow"
                  size="lg"
                  to="https://t.me/StudioFarSupportBot"
                  external
                >
                  تماس بگیرید
                </Button>
                <div className="flex justify-end gap-0 sm:gap-4">
                  <a
                    className="scroll-anim cursor-pointer p-2 hover:border hover:rounded-full transition-all duration-300 hover:text-white-500 hover:scale-125 hover:drop-shadow-[0_0_10px_rgba(197,257,0,1)]"
                    style={{ "--from": "scale(0.9)" }}
                  >
                    <FaInstagram color="var(--text-primary)" size={20} />
                  </a>
                  <a
                    className="scroll-anim cursor-pointer p-2 hover:border hover:rounded-full transition-all duration-300 hover:text-white-500 hover:scale-125 hover:drop-shadow-[0_0_10px_rgba(197,257,0,1)]"
                    style={{ "--from": "scale(0.9)" }}
                  >
                    <FaTelegramPlane color="var(--text-primary)" size={20} />
                  </a>
                  <a
                    className="scroll-anim cursor-pointer p-2 hover:border hover:rounded-full transition-all duration-300 hover:text-white-500 hover:scale-125 hover:drop-shadow-[0_0_10px_rgba(197,257,0,1)]"
                    style={{ "--from": "scale(0.9)" }}
                  >
                    <FaWhatsapp color="var(--text-primary)" size={20} />
                  </a>
                  <a
                    className="scroll-anim cursor-pointer p-2 hover:border hover:rounded-full transition-all duration-300 hover:text-white-500 hover:scale-125 hover:drop-shadow-[0_0_10px_rgba(197,257,0,1)]"
                    style={{ "--from": "scale(0.9)" }}
                  >
                    <FaLinkedin color="var(--text-primary)" size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="flex gap-1">
        <div className="text-[var(--color-glow)]">Farnoosh</div>
        <div>Designed & Developed by</div>
        <div>|</div>
        <div>2026©</div>
      </div> */}
    </div>
  );
};
export default Portfolio;
