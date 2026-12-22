import { projectPlans } from "./projectPlans";
import ProjectTypeCard from "./components/ProjectTypeCard";
import { IoHeart } from "react-icons/io5";
import { Helmet } from "react-helmet-async";

const StartProject = () => {
  return (
    <main className="page min-h-screen bg-[#f5f0ec] mb-20 ">
      <Helmet>
        <title>سفارش طراحی سایت و ثبت پروژه | استودیو فر</title>

        <meta
          name="description"
          content="برای سفارش طراحی سایت شخصی، شرکتی، فروشگاه اینترنتی، لندینگ پیج اختصاصی یا پروژه دانشجویی، درخواست خود را در استودیو فر ثبت کنید."
        />

        <link rel="canonical" href="https://studiofar.ir/start-project" />

        <meta property="og:title" content="سفارش طراحی سایت | استودیو فر" />
        <meta
          property="og:description"
          content="ثبت سفارش طراحی سایت شخصی، شرکتی، فروشگاهی و اختصاصی در استودیو فر."
        />
        <meta property="og:url" content="https://studiofar.ir/start-project" />
      </Helmet>
      <div className="app-container">
        {/* Heading */}
        <div className="flex flex-col gap-3 justify-center items-center mb-10">
          <div className="">
            <div className="tracking-[16px] text-[var(--color-primary)]/40">
              WEBSITE ORDER
            </div>
            <h2>سفارش وب سایت</h2>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-[50px] h-[1px] bg-[var(--color-glow)]/50"></div>
            <div>
              <IoHeart color="var(--color-glow)" />
            </div>
            <div className="w-[50px] h-[1px] bg-[var(--color-glow)]/50"></div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-[20px] font-bold"> چه وب‌سایتی نیاز داری؟</div>

            <p className="text-sm leading-8 text-gray-600 md:text-base">
              نوع پروژه‌ات رو انتخاب کن تا با جزئیات خدمات، امکانات و مراحل ثبت
              درخواست آشنا بشی
            </p>
          </div>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Object.values(projectPlans).map((plan) => (
            <ProjectTypeCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default StartProject;
