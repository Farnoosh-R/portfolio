import PortfoSlider from "../../../../components/shared/sliders/PortfoSlider";
import slide1 from "../../assets/images/slide1.png";
import slide2 from "../../assets/images/slide2.png";
import slide3 from "../../assets/images/slide3.png";
import slide4 from "../../assets/images/slide4.png";
import slide5 from "../../assets/images/slide5.png";
import slide6 from "../../assets/images/slide6.png";
import slide7 from "../../assets/images/slide7.png";
import slide8 from "../../assets/images/slide8.png";
import { IoHeart } from "react-icons/io5";

const portfolioItems = [
  {
    id: 1,
    title: "فروشگاه اینترنتی زرشیک",
    image: slide1,
    price: "React",
    link: "https://demo1.studiofar.ir",
  },
  {
    id: 2,
    title: "وب‌سایت رستوران Flavoria",
    image: slide2,
    price: "JavaScript",
    link: "#",
  },
  {
    id: 3,
    title: "وب‌سایت شخصی",
    image: slide3,
    price: "React",
    link: "https://demo4.studiofar.ir",
  },
  {
    id: 4,
    title: "وب‌سایت شرکتی",
    image: slide4,
    price: "React",
    link: "https://zarchic.ir",
  },
  {
    id: 5,
    title: "لندینگ پیج",
    image: slide5,
    price: "React",
    link: "https://demo3.studiofar.ir",
  },
  {
    id: 6,
    title: "لندینگ پیج",
    image: slide6,
    price: "React",
    link: "https://amiralighorbani.ir",
  },
  {
    id: 7,
    title: "لندینگ پیج",
    image: slide7,
    price: "React",
    link: "https://demo2.studiofar.ir",
  },
  {
    id: 8,
    title: "لندینگ پیج",
    image: slide8,
    price: "React",
    link: "#",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-0 lg:py-20">
      <div className="app-container mx-auto px-5">
        <div className="flex flex-col gap-3 items-center mb-10">
          <h2>نمونه‌کارهای من</h2>
          <div className="text-[var(--color-primary)]/70">
            تعدادی از پروژه‌هایی که طراحی و پیاده‌سازی کردم
          </div>
          <div className="flex items-center gap-1">
            <div className="w-[50px] h-[1px] bg-[var(--color-glow)]/50"></div>
            <div>
              <IoHeart color="var(--color-glow)" />
            </div>
            <div className="w-[50px] h-[1px] bg-[var(--color-glow)]/50"></div>
          </div>
        </div>
        <PortfoSlider items={portfolioItems} />
      </div>
    </section>
  );
};

export default Portfolio;
