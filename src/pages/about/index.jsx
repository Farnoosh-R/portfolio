import work from "./assets/images/work.jpg";
import sentence3 from "../home/assets/images/sentence3.png";
import lamp3 from "./assets/images/lamp3.jpg";
import Button from "../../components/shared/Button";
import { Helmet } from "react-helmet-async";

const About = () => {
  return (
    <section id="about" className="page mb-10">
      <Helmet>
        <title>درباره استودیو فر | طراح و توسعه‌دهنده وب‌سایت</title>

        <meta
          name="description"
          content="با استودیو فر آشنا شوید؛ ارائه‌دهنده خدمات طراحی و پیاده‌سازی وب‌سایت‌های شخصی، شرکتی، فروشگاهی و لندینگ پیج اختصاصی."
        />

        <link rel="canonical" href="https://studiofar.ir/about" />

        <meta property="og:title" content="درباره استودیو فر" />
        <meta
          property="og:description"
          content="آشنایی با استودیو فر و خدمات طراحی و توسعه وب‌سایت."
        />
        <meta property="og:url" content="https://studiofar.ir/about" />
      </Helmet>
      <div className="app-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 place-items-center">
          <div
            className="flex flex-col gap-3 scroll-anim"
            style={{ "--from": "translateX(100px)" }}
          >
            <div className="flex flex-col gap-5">
              <div className="">
                <div className="tracking-[16px] text-[var(--color-primary)]/40">
                  ABOUT
                </div>
                <h2>درباره استودیو فر</h2>
              </div>
              <div className="leading-8">
                من در StudioFar روی طراحی و توسعه وب‌سایت با استفاده از
                تکنولوژی‌هایی مثل React و JavaScript تمرکز دارم. هدفم اینه که
                برای هر پروژه، متناسب با نیاز و هدفش راه‌حلی مناسب طراحی و
                پیاده‌سازی کنم. از یک وب‌سایت شخصی و پورتفولیو گرفته تا سایت
                شرکتی، فروشگاه اینترنتی و لندینگ پیج؛ هر پروژه برای من فرصتیه تا
                ایده‌ای رو به یک تجربه آنلاین کاربردی تبدیل کنم.
              </div>
              <div className="leading-8">
                هدفم اینه که همکاری برای ساخت یک وب‌سایت، تجربه‌ای ساده، شفاف و
                قابل اعتماد باشه؛ جایی که ایده‌های شما شنیده بشن و در نهایت به
                وب‌سایتی تبدیل بشن که واقعاً پاسخ‌گوی نیازتون باشه.
              </div>
              <div className="flex gap-2 mb-10">
                <Button variant="glow" size="lg" to="/start-project">
                  سفارش پروژه
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  to="https://t.me/StudioFarSupportBot"
                  external
                >
                  نیاز به مشاوره دارم
                </Button>
              </div>
            </div>
          </div>
          <div
            className="flex gap-2 scroll-anim"
            style={{ "--from": "translateX(-100px)" }}
          >
            <div className="relative ">
              <div className="img-holder w-50 rounded-4xl border-2 border-[var(--color-glow)]">
                <img src={work} className="object-cover w-full h-full" alt="" />
              </div>
              <div className=" ">
                <img
                  src={sentence3}
                  className="absolute bottom-10 left-0"
                  alt=""
                />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="img-holder w-50 rounded-4xl ">
                <img
                  src={lamp3}
                  className="object-cover w-full h-full"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;
