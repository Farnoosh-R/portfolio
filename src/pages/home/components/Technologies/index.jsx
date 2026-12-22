import leaf from "../../assets/images/leaf.jpg";
import lamp from "../../assets/images/lamp.jpg";
import coffee from "../../assets/images/coffee.jpg";
import sentence3 from "../../assets/images/sentence3.png";
import { IoHeart } from "react-icons/io5";
import { SiReact, SiJavascript, SiHtml5 } from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";

const Technologies = () => {
  return (
    <section id="technologies" className="bg-[var(--color-accent)]/20 py-20">
      <div className="app-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 place-items-center gap-10">
          <div className="flex gap-2">
            <div>
              <div className="img-holder overflow-hidden rounded-4xl border border-[var(--color-glow)]">
                <img src={lamp} className="w-full h-100 object-cover" alt="" />
              </div>
            </div>
            <div className="relative flex flex-col gap-2 w-70">
              <div className="img-holder h-45 overflow-hidden rounded-4xl border border-[var(--color-glow)]">
                <img
                  src={leaf}
                  className="object-cover w-full h-full"
                  alt=""
                />
              </div>
              <div className="img-holder h-50 overflow-hidden rounded-4xl border border-[var(--color-glow)]">
                <img src={coffee} className="object-cover w-full" alt="" />
              </div>

              <img
                src={sentence3}
                className="absolute -bottom-10 left-0 lg:-left-30 w-50 object-cover"
                alt=""
              />
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 ">
            <div className="flex flex-col gap-3 items-center mb-5">
              <h2>درباره تکنولوژی و تخصص</h2>
              <div className="text-[var(--color-primary)]/70">
                در پیاده‌سازی پروژه‌ها از React و JavaScript استفاده می‌کنم تا
                وب‌سایت‌هایی سریع، تعاملی و قابل توسعه داشته باشیم. ساختار و
                تکنولوژی هر پروژه هم متناسب با نیازهای همون پروژه انتخاب می‌شه.
              </div>
              <div className="flex items-center gap-1">
                <div className="w-[50px] h-[1px] bg-[var(--color-glow)]/50"></div>
                <div>
                  <IoHeart color="var(--color-glow)" />
                </div>
                <div className="w-[50px] h-[1px] bg-[var(--color-glow)]/50"></div>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex gap-10 justify-center items-center mx-auto">
                <div className="bg-[var(--color-primary)]/10 p-5 rounded-full">
                  <SiReact size="50px" color="var(--color-primary)" />
                </div>
                <div className="bg-[var(--color-primary)]/10 p-5 rounded-full">
                  <SiJavascript size="50px" color="var(--color-primary)" />
                </div>
              </div>
              <div className="flex gap-10 justify-center items-center mx-auto">
                <div className="bg-[var(--color-primary)]/10 p-5 rounded-full">
                  <SiHtml5 size="50px" color="var(--color-primary)" />
                </div>
                <div className="bg-[var(--color-primary)]/10 p-5 rounded-full">
                  <FaCss3Alt size="50px" color="var(--color-primary)" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* </div> */}
    </section>
  );
};
export default Technologies;
