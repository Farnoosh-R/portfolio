import logo from "../../../assets/images/logo.png";
import {
  FaInstagram,
  FaTelegram,
  FaWhatsapp,
  FaYoutube,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaPhone } from "react-icons/fa";
import sentence6 from "../../../assets/images/sentence6.png";
import { IoHeart } from "react-icons/io5";

const Footer = () => {
  return (
    <section id="footer" className="bg-[var(--color-primary)] pt-15 pb-5">
      <div className="flex flex-col gap-7 app-container text-[var(--color-muted)]">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10">
          <div className="flex flex-col gap-3">
            <img
              src={logo}
              className="w-11 bg-[var(--color-light)] rounded-xl"
              alt=""
            />
            <div>
              <div className="flex">
                <h4 className="text-[var(--color-glow)]">FAR</h4>
                <h4 className="text-[var(--color-glow)]">.</h4>
                <h4 className="text-[var(--color-light)]">STUDIO</h4>
              </div>
              <div className="text-[var(--color-light)]/80">
                همراه شما در طراحی و توسعه وب‌سایت‌های شخصی، شرکتی و فروشگاهی
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a
                href=""
                className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-accent)]/10 hover:shadow-md"
              >
                <FaInstagram
                  size={20}
                  className="text-[var(--color-accent)] hover:text-[var(--color-glow)] transition-colors duration-300"
                />
              </a>

              <a
                href="https://t.me/StudioFarSupportBot"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-accent)]/10 hover:shadow-md"
              >
                <FaTelegram
                  size={20}
                  className="text-[var(--color-accent)] hover:text-[var(--color-glow)] transition-colors duration-300"
                />
              </a>

              <a
                href=""
                className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-accent)]/10 hover:shadow-md"
              >
                <FaWhatsapp
                  size={20}
                  className="text-[var(--color-accent)] hover:text-[var(--color-glow)] transition-colors duration-300"
                />
              </a>

              <a
                href=""
                className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-accent)]/10 hover:shadow-md"
              >
                <FaLinkedin
                  size={20}
                  className="text-[var(--color-accent)] hover:text-[var(--color-glow)] transition-colors duration-300"
                />
              </a>

              <a
                href=""
                className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-accent)]/10 hover:shadow-md"
              >
                <FaYoutube
                  size={20}
                  className="text-[var(--color-accent)] hover:text-[var(--color-glow)] transition-colors duration-300"
                />
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-3 mt-3 lg:mt-0 text-[var(--color-light)]">
            <h5 className="text-[var(--color-secondary)]">دسترسی</h5>

            <Link
              to={"/about"}
              className="text-[var(--color-light)]/80 hover:text-[var(--color-light)]/60"
            >
              درباره ما
            </Link>
            <Link
              to={"/contact"}
              className="text-[var(--color-light)]/80 hover:text-[var(--color-light)]/60"
            >
              تماس با ما
            </Link>
            <Link
              to={"/start-project"}
              className="text-[var(--color-light)]/80 hover:text-[var(--color-light)]/60"
            >
              سفارش پروژه
            </Link>
            <Link
              to={"/track-project"}
              className="text-[var(--color-light)]/80 hover:text-[var(--color-light)]/60"
            >
              پیگیری پروژه
            </Link>
          </div>
          <div className="flex flex-col gap-3 mt-3 lg:mt-0">
            <h5 className="text-[var(--color-secondary)]">مقالات</h5>
            <Link className="text-[var(--color-light)]/80 hover:text-[var(--color-light)]/60">
              مقاله اول
            </Link>
            <Link className="text-[var(--color-light)]/80 hover:text-[var(--color-light)]/60">
              مفاله دوم
            </Link>
            <Link className="text-[var(--color-light)]/80 hover:text-[var(--color-light)]/60">
              مفاله سوم
            </Link>
            <Link className="text-[var(--color-light)]/80 hover:text-[var(--color-light)]/60">
              مقاله چهارم
            </Link>
          </div>
          <div className="flex flex-col gap-3 mt-3 lg:mt-0">
            <div className="flex gap-2">
              <FaPhone color="var(--color-accent)" />
              <div className="text-[var(--color-light)]/80">12346547 - 021</div>
            </div>
            <div className="flex gap-2">
              <FaEnvelope color="var(--color-accent)" />
              <div className="text-[var(--color-light)]/80">
                studiofar@gmail.com
              </div>
            </div>

            <div className="relative flex gap-1">
              <IoHeart
                color="var(--color-glow)"
                className="absolute top-2 -right-5"
              />
              <img src={sentence6} alt="" />
            </div>
          </div>
        </div>
        <div className="copy-right flex gap-1 justify-center h-10 items-center text-[var(--color-light)]/20">
          <a href="#" className="hover:text-[var(--color-accent)]">
            StudioFar
          </a>
          <div>Designed & Developed by</div>
          <div>|</div>
          <div>2026©</div>
        </div>
      </div>
    </section>
  );
};
export default Footer;
