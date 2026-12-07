import technologies from "../../assets/images/technologies.webp";
import chef1 from "../../assets/images/chef1.png";
import chef2 from "../../assets/images/chef2.png";
import sentence3 from "../../assets/images/sentence3.png";
import { IoHeart } from "react-icons/io5";
import {
  SiReact,
  SiJavascript,
  SiHtml5,
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";

const Technologies = () => {
  return (
    <section id="technologies">
      <div className="app-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 place-items-center gap-10">

          <div class="flex gap-2">
            <div class="flex flex-col gap-2">
              <div class="img-holder h-45 overflow-hidden rounded-4xl border border-[var(--color-glow)]">
                <img src={chef1} alt="" />
              </div>
              <div class="img-holder h-50 overflow-hidden rounded-4xl border border-[var(--color-glow)]">
                <img src={chef2} alt="" />
              </div>
            </div>
            <div>
              <div class="img-holder overflow-hidden rounded-4xl border border-[var(--color-glow)]">
                <img src={technologies} class="w-full object-cover" alt="" />
              </div>
              <img
                src={sentence3}
                class="w-50 object-cover -mt-15 mr-90"
                alt=""
              />
            </div>
          </div>
          <div class="flex flex-col items-center gap-2 ">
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
              <div class="flex gap-10 justify-center items-center mx-auto">
                <div className="bg-[var(--color-primary)]/10 p-5 rounded-full"><SiReact size="50px" color="var(--color-primary)"/></div>
                <div className="bg-[var(--color-primary)]/10 p-5 rounded-full"><SiJavascript size="50px" color="var(--color-primary)"/></div>
              </div>
              <div class="flex gap-10 justify-center items-center mx-auto">
                <div className="bg-[var(--color-primary)]/10 p-5 rounded-full"><SiHtml5 size="50px" color="var(--color-primary)"/></div>
                <div className="bg-[var(--color-primary)]/10 p-5 rounded-full"><FaCss3Alt size="50px" color="var(--color-primary)"/></div>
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
