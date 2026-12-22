import { IoRocketOutline, IoHeart } from "react-icons/io5";

import sentence4 from "../../assets/images/sentence4.png";
import sentence5 from "../../assets/images/sentence5.png";
import Button from "../../../../components/shared/Button";
import { FaInstagram, FaLinkedinIn, FaTelegramPlane } from "react-icons/fa";

const Cta = () => {
  return (
    <section id="cta" className="mb-20">
      <div className="app-container">
        <div className="grid grid-cols-1 lg:grid-cols-5 p-10 rounded-4xl bg-[var(--color-accent)]/20 place-items-center">
          <div className="col-span-2">
            <h2 className="mb-4 text-[var(--color-primary)]/80">ایده‌ای برای ساخت سایت داری؟</h2>
            <div className="flex flex-col gap-3 text-[16px] text-[var(--color-primary)]/70">
              <div>فرقی نمی‌کنه یک سایت شخصی بخوای یا یک فروشگاه آنلاین</div>
              <div>
                جزئیات پروژه‌ات رو برام بفرست تا با هم درباره بهترین راه‌حل صحبت
                کنیم
              </div>
              <div className="flex gap-3 items-center">
                <img src={sentence4} className="w-40 " alt="" />
                <div className="flex items-center">
                  <a
                    href="https://t.me/StudioFarSupportBot"
                    className="group flex items-center justify-center w-10 h-10 rounded-full text-[var(--color-primary)]/70 transition-all duration-300 hover:bg-[#95c100]/10 hover:text-[var(--color-primary)] hover:-translate-y-1"
                  >
                    <FaInstagram size={19} />
                  </a>

                  <a
                    href="#"
                    className="group flex items-center justify-center w-10 h-10 rounded-full text-[var(--color-primary)]/70 transition-all duration-300 hover:bg-[#95c100]/10 hover:text-[var(--color-primary)] hover:-translate-y-1"
                  >
                    <FaLinkedinIn size={19} />
                  </a>

                  <a
                    href="#"
                    className="group flex items-center justify-center w-10 h-10 rounded-full text-[var(--color-primary)]/70 transition-all duration-300 hover:bg-[#95c100]/10 hover:text-[var(--color-primary)] hover:-translate-y-1"
                  >
                    <FaTelegramPlane size={19} />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-1 border-4 border-[var(--color-accent)]/70 rounded-full p-5 w-fit bg-[var(--color-primary)]">
            <IoRocketOutline size="70" color="var(--color-glow)" />
          </div>
          <div className="flex flex-col items-center col-span-2">
            <img src={sentence5} className="mb-0 lg:-mb-12" alt="" />
            <h2 className="text-[var(--color-accent)] mb-3">GROW YOUR BUSINESS</h2>
            <Button variant="glow" size="lg"  to="https://t.me/StudioFarSupportBot" external>نیاز به مشاوره دارم</Button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Cta;
