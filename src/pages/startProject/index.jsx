import { projectPlans } from "./projectPlans";
import ProjectTypeCard from "./components/ProjectTypeCard";
import { IoHeart } from "react-icons/io5";

const StartProject = () => {
  return (
    <main className="page min-h-screen bg-[#f5f0ec] mb-20 ">
      <div className="app-container">
        {/* Heading */}
        <div className="flex flex-col gap-3 justify-center items-center mb-10">
          <h1 className="text-[var(--color-primary)]">سفارش وب سایت</h1>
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
