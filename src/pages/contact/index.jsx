import contact from "./assets/images/contact.jpg";
// import { FaInstagram, FaTelegram, FaEnvelope } from "react-icons/fa";
import { FaInstagram, FaTelegramPlane, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <div id="contact" className="my-20 ">
      <div className="bg-[var(--color-primary)] py-20">
        <div className="app-container flex flex-col gap-2 ">
          <div className="tracking-[16px] text-[var(--color-light)]/20">
            CONTACT
          </div>
          <div className="flex gap-2">
            <h2 className="text-[var(--color-light)]">ارتباط با</h2>
            <div className="flex">
              <h2 className="text-[var(--color-glow)]">Far</h2>
              <h2 className="text-[var(--color-glow)]">.</h2>
              <h2 className="text-[var(--color-glow)]/60">Studio</h2>
            </div>
          </div>
          <div className="text-[var(--color-light)]/80 text-[16px] leading-10">
            <div>
              اگر درباره طراحی وب‌سایت یا شروع یک پروژه سؤالی دارید، خوشحال
              می‌شم با شما در ارتباط باشم.
            </div>
            <div>
              از طریق بات تلگرام پیام بدید تا درباره ایده‌تون صحبت کنیم و بهترین
              راهکار رو با هم پیدا کنیم.
            </div>
          </div>
        </div>
      </div>

      <div className="app-container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 place-content-center">
          <div className="col-span-2 flex gap-10 justify-center items-center">
            <a
              href="https://t.me/StudioFarSupportBot"
              className="flex flex-col gap-3 font-bold justify-center items-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTelegramPlane color="var(--color-primary)" size={40} />
              <div>StudioFar Support</div>
            </a>

            <a
              href="https://t.me/StudioFarSupportBot"
              className="flex flex-col gap-3 font-bold justify-center items-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaEnvelope color="var(--color-primary)" size={40} />
              <div>studiofar@gmail.com</div>
            </a>
            <a
              href="https://t.me/StudioFarSupportBot"
              className="flex flex-col gap-3 font-bold justify-center items-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram color="var(--color-primary)" size={40} />
              <div>studiofar</div>
            </a>
          </div>
          <div className="col-span-1">
            <div className="img-holder rounded-4xl mt-0 lg:-mt-60 border-2 border-[var(--color-glow)] h-130">
              <img
                src={contact}
                className="object-cover w-full h-full"
                alt="contact"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Contact;
