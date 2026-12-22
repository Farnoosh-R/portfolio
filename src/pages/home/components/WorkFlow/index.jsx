import workFlow from "../../assets/images/workFlow.png";
import { IoHeart } from "react-icons/io5";
import steakyNote from "../../assets/images/steakyNote.png"

const WorkFlow = () => {
  return (
    <section id="workFlow">
      <div className="app-container">
        <img src={steakyNote} className="w-30 -mb-25" alt="steakyNote" />
        <div className="grid grid-cols-1 lg:grid-cols-3 bg-[var(--color-primary)] rounded-4xl overflow-hidden">
          <div className="flex flex-col col-span-2 items-center justify-center px-10 py-20">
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
            <div className="flex flex-col lg:flex-row gap-5 lg:gap-30">
              <div className="flex flex-col gap-5 scroll-anim" style={{ "--from": "translateX(100px)"}}>
                <div className="flex gap-3 items-center">
                  <div className="flex text-[var(--color-glow)]/30 font-bold text-xl border-2 rounded-full p-5 w-7 h-7 justify-center items-center">
                    <div className="text-2xl text-[var(--color-glow)]">1</div>
                  </div>
                  <div className="text-lg text-[var(--color-light)]">
                    ثبت درخواست پروژه
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <div className="flex text-[var(--color-glow)]/30 font-bold text-xl border-2 rounded-full p-5 w-7 h-7 justify-center items-center">
                    <div className="text-2xl text-[var(--color-glow)]">3</div>
                  </div>
                  <div className="text-lg text-[var(--color-light)]">امضای قرارداد</div>
                </div>
                <div className="flex gap-3 items-center">
                  <div className="flex text-[var(--color-glow)]/30 font-bold text-xl border-2 rounded-full p-5 w-7 h-7 justify-center items-center">
                    <div className="text-2xl text-[var(--color-glow)]">5</div>
                  </div>
                  <div className="text-lg text-[var(--color-light)]">
                    پرداخت پیش‌پرداخت (۲۰٪)
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <div className="flex text-[var(--color-glow)]/30 font-bold text-xl border-2 rounded-full p-5 w-7 h-7 justify-center items-center">
                    <div className="text-2xl text-[var(--color-glow)]">7</div>
                  </div>
                  <div className="text-lg text-[var(--color-light)]">
                    تأیید دمو و پرداخت دوم (۲۰٪)
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <div className="flex text-[var(--color-glow)]/30 font-bold text-xl border-2 rounded-full p-5 w-7 h-7 justify-center items-center">
                    <div className="text-lg text-2xl text-[var(--color-glow)]">9</div>
                  </div>
                  <div className="text-lg text-[var(--color-light)]">
                    تأیید نهایی و تسویه (۶۰٪)
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-5 scroll-anim" style={{ "--from": "translateX(200px)"}}>
                <div>
                  <div className="flex gap-3 items-center">
                    <div className="flex text-[var(--color-glow)]/30 font-bold text-xl border-2 rounded-full p-5 w-7 h-7 justify-center items-center">
                      <div className="text-2xl text-[var(--color-glow)]">2</div>
                    </div>
                    <div className="text-lg text-[var(--color-light)]">
                      بررسی و تأیید اولیه
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <div className="flex text-[var(--color-glow)]/30 font-bold text-xl border-2 rounded-full p-5 w-7 h-7 justify-center items-center">
                    <div className="text-2xl text-[var(--color-glow)]">4</div>
                  </div>
                  <div className="text-lg text-[var(--color-light)]">
                    بررسی و تأیید قرارداد
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <div className="flex text-[var(--color-glow)]/30 font-bold text-xl border-2 rounded-full p-5 w-7 h-7 justify-center items-center">
                    <div className="text-2xl text-[var(--color-glow)]">6</div>
                  </div>
                  <div className="text-lg text-[var(--color-light)]">
                    طراحی و ارائه دمو
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <div className="flex text-[var(--color-glow)]/30 font-bold text-xl border-2 rounded-full p-5 w-7 h-7 justify-center items-center">
                    <div className="text-2xl text-[var(--color-glow)]">8</div>
                  </div>
                  <div className="text-lg text-[var(--color-light)]">
                    تکمیل و ارائه نسخه نهایی
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <div className="flex text-[var(--color-glow)]/30 bg-[var(--color-glow)] font-bold text-xl border-2 rounded-full p-5 w-7 h-7 justify-center items-center">
                    <div className="text-2xl text-[var(--color-light)]">10</div>
                  </div>
                  <div className="text-lg text-[var(--color-light)]">
                    تحویل نهایی پروژه
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-1">
            <div className="img-holder">
              <img
                src={workFlow}
                className="object-cover w-full h-60 lg:h-150"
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
