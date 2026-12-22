import { useEffect, useState } from "react";
import { FiMap } from "react-icons/fi";
import { GiHamburgerMenu } from "react-icons/gi";
import MenuItem from "./menuItem.jsx";
import { Link } from "react-router-dom";
import logo from "../../../assets/images/logo.png";
import { FaPhone } from "react-icons/fa";
import { LuShoppingCart, LuHeadset } from "react-icons/lu";
import Button from "../../shared/Button/index.jsx";

const menuData = [
  {
    label: "صفحه اصلی",
    path: "/",
  },
  {
    label: "خدمات",
    children: [
      {
        label: "سایت شخصی و پورتفولیو",
        path: "/#",
      },
      {
        label: "سایت شرکتی",
        path: "/#",
      },
      {
        label: "فروشگاه آنلاین",
        path: "/#",
      },
      {
        label: "لندینگ پیج اختصاصی",
        path: "/#",
      },
      {
        label: "پروژه‌های دانشجویی",
        path: "/#",
      },
    ],
  },
  {
    label: "نمونه‌کارها",
    path: "/portfolio",
  },
  {
    label: "مجله",
    path: "/blog",
  },
  {
    label: "درباره من",
    path: "/about",
  },
  {
    label: "تماس با من",
    path: "/contact",
  },
  {
    label: "پیگیری پروژه",
    path: "/track-project",
  },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`
    fixed top-0 left-0 w-full z-50
    flex items-center justify-between
    h-[80px]
    border-b
    transition-all duration-300
    ${
      scrolled
        ? "bg-[var(--color-primary)] border-b-[var(--color-primary)]/20 shadow-lg"
        : "bg-[var(--color-primary)] border-b-[var(--color-secondary)]/20"
    }
  `}
    >
      {/* Right Side */}
      <div className="flex app-container items-center gap-4">
        {/* Logo */}
        <Link to="/">
          <img src={logo} className="w-11 rounded-xl bg-[var(--color-light)]" />
        </Link>

        {/* Menu */}
        <div
          className={`
    absolute lg:static
    top-full left-0
    w-full lg:w-auto
    transition-all duration-300
    bg-[var(--color-primary)] lg:bg-transparent
    lg:opacity-100 lg:visible lg:pointer-events-auto

    ${mobileOpen ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"}
  `}
        >
          <ul
            className="flex flex-col lg:flex-row gap-2 lg:gap-6 p-4 lg:p-0"
            onClick={() => setMobileOpen(false)}
          >
            {menuData.map((item) => (
              <MenuItem key={item.label} item={item} />
            ))}
          </ul>
        </div>
        <Button variant="glow" to="/start-project">
          سفارش پروژه
        </Button>

        <div className="flex gap-1 items-center">
          <div className="flex flex-col gap-1">
            <div className="text-[var(--color-light)] text-xs">
              مشاوره و پشتیبانی
            </div>
            <a
              href="https://t.me/StudioFarSupportBot"
              className="text-[var(--color-glow)] hover:text-[var(--color-glow)]/70 text-xs"
              target="_blank"
              rel="noopener noreferrer"
            >
              ارتباط مستقیم با من
            </a>
          </div>
          <a
            href=""
            className="flex justify-center items-center rounded-full"
          >
            <LuHeadset color="var(--color-glow)" size={18} />
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-2xl"
        >
          <GiHamburgerMenu color="var(--color-light)" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
