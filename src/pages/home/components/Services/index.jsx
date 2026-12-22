import {
  LuUserRound,
  LuBuilding2,
  LuShoppingBag,
  LuPanelsTopLeft,
  LuGraduationCap,
} from "react-icons/lu";
import { IoHeart } from "react-icons/io5";

const Services = () => {
  return (
    <section id="services">
      <div className="app-container">
        <div className="flex flex-col gap-3 items-center mb-10">
          <h2>چه وب سایتی میخوای سفارش بدی؟</h2>
          <div className="text-[var(--color-primary)]/70">
            از سایت شخصی و شرکتی تا فروشگاه آنلاین و لندینگ پیج؛ ایده‌هات رو به
            یک وب‌سایت کاربردی و زیبا تبدیل می‌کنم
          </div>
          <div className="flex items-center gap-1">
            <div className="w-[50px] h-[1px] bg-[var(--color-glow)]/50"></div>
            <div>
              <IoHeart color="var(--color-glow)" />
            </div>
            <div className="w-[50px] h-[1px] bg-[var(--color-glow)]/50"></div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-7 rounded-4xl bg-white shadow-2xl place-items-center p-7 scroll-anim" style={{ "--from": "translateY(100px)"}}>
          <div className="flex flex-col gap-5 items-center text-center lg:border-l lg:border-gray-200 lg:pl-5">
            <div className="bg-[var(--color-accent)]/10 w-fit p-4 rounded-full">
              <LuUserRound size="30px" color="var(--color-accent)" />
            </div>
            <div className="text-lg font-bold">سایت شخصی و پورتفولیو</div>
            <div>
              برای معرفی خودت، نمایش مهارت‌ها، تجربیات و نمونه‌کارها در یک فضای
              حرفه‌ای و اختصاصی
            </div>
          </div>
          <div className="flex flex-col gap-5 items-center text-center lg:border-l lg:border-gray-200 lg:pl-5">
            <div className="bg-[var(--color-accent)]/10 w-fit p-4 rounded-full">
              <LuBuilding2 size="30px" color="var(--color-accent)" />
            </div>
            <div className="text-lg font-bold">سایت شرکتی</div>
            <div>
              برای معرفی شرکت، خدمات، تیم و فعالیت‌های مجموعه، با طراحی یک
              وب‌سایت حرفه‌ای و جذاب
            </div>
          </div>
          <div className="flex flex-col gap-5 items-center text-center lg:border-l lg:border-gray-200 lg:pl-5">
            <div className="bg-[var(--color-accent)]/10 w-fit p-4 rounded-full">
              <LuShoppingBag size="30px" color="var(--color-accent)" />
            </div>
            <div className="text-lg font-bold">فروشگاه آنلاین</div>
            <div>
              یک فروشگاه اینترنتی برای معرفی محصولات، دسته‌بندی، سبد خرید و
              تجربه خرید آسان
            </div>
          </div>
          <div className="flex flex-col gap-5 items-center text-center lg:border-l lg:border-gray-200 lg:pl-5">
            <div className="bg-[var(--color-accent)]/10 w-fit p-4 rounded-full">
              <LuPanelsTopLeft size="30px" color="var(--color-accent)" />
            </div>
            <div className="text-lg font-bold">لندینگ پیج اختصاصی</div>
            <div>
              یک صفحه هدفمند برای معرفی محصول، خدمات یا کمپین تبلیغاتی با تمرکز
              بر جذب مخاطب
            </div>
          </div>
          <div className="flex flex-col gap-5 items-center text-center">
            <div className="bg-[var(--color-accent)]/10 w-fit p-4 rounded-full">
              <LuGraduationCap size="30px" color="var(--color-accent)" />
            </div>
            <div className="text-lg font-bold">پروژه‌های دانشجویی</div>
            <div>
              طراحی و پیاده‌سازی پروژه‌های وب با JavaScript و React، متناسب با
              موضوع و نیاز پروژه‌های آموزشی
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Services;
