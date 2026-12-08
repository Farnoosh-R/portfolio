import workFlow from "../../assets/images/workFlow.png";
import { IoHeart } from "react-icons/io5";

const WorkFlow = () => {
  return (
    <section id="workFlow">
      <div className="app-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 bg-[var(--color-primary)] rounded-4xl">
          <div className="flex flex-col items-center justify-center p-10">
            <div className="flex flex-col gap-3 items-center mb-10">
              <h2 className="text-[var(--color-light)]">مراحل انجام پروژه</h2>
              <div className="text-[var(--color-light)]/70">
                همکاری رو ساده و مرحله‌به‌مرحله پیش می‌بریم تا در تمام مسیر
                بدونی پروژه در چه مرحله‌ای قرار داره
              </div>
              <div className="flex items-center gap-1">
                <div className="w-[50px] h-[1px] bg-[var(--color-glow)]/50"></div>
                <div>
                  <IoHeart color="var(--color-glow)" />
                </div>
                <div className="w-[50px] h-[1px] bg-[var(--color-glow)]/50"></div>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="flex flex-col gap-3">
                <div>2</div>
                <div>2</div>
                <div>2</div>
              </div>
              <div className="flex flex-col gap-3">
                <div>2</div>
                <div>2</div>
                <div>2</div>
              </div>
            </div>
          </div>
          <div>
            <div className="img-holder">
              <img
                src={workFlow}
                className="object-cover w-full h-full"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default WorkFlow;
