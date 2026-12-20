
import { LuClock, LuWallet } from "react-icons/lu";

const ProjectInfo = ({ plan }) => {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm md:p-8">
      <div className="mb-8">
        <h1 className="mb-4 text-2xl font-bold text-[var(--color-primary)] md:text-3xl">
          {plan.title}
        </h1>

        <p className="text-sm leading-8 text-gray-600 md:text-base">
          {plan.description}
        </p>
      </div>

      {/* Price and Delivery */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-[var(--color-accent)]/10 p-5">
          <div className="mb-3 flex items-center gap-2 text-[var(--color-primary)]">
            <LuWallet size={20} />
            <span className="text-sm font-medium">هزینه پروژه</span>
          </div>

          <p className="font-bold text-[var(--color-primary)]">
            {plan.price}
          </p>

          <span className="mt-2 block text-xs text-gray-500">
            قیمت نهایی پس از بررسی درخواست مشخص می‌شود.
          </span>
        </div>

        <div className="rounded-2xl bg-[var(--color-accent)]/10 p-5">
          <div className="mb-3 flex items-center gap-2 text-[var(--color-primary)]">
            <LuClock size={20} />
            <span className="text-sm font-medium">زمان تحویل</span>
          </div>

          <p className="font-bold text-[var(--color-primary)]">
            {plan.deliveryTime}
          </p>

          <span className="mt-2 block text-xs text-gray-500">
            زمان نهایی پس از بررسی نیازمندی‌ها اعلام می‌شود.
          </span>
        </div>
      </div>

      {/* Features */}
      {plan.features.length > 0 && (
        <div>
          <h2 className="mb-5 text-lg font-bold text-[var(--color-primary)]">
            امکانات و خدمات این پلن:
          </h2>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {plan.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-glow)] text-xs text-[var(--color-primary)]">
                  ✓
                </span>

                <span className="text-sm leading-7 text-gray-600">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Additional Features Notice */}
      <div className="mt-8 rounded-2xl border border-[#95c100]/30 bg-[var(--color-glow)]/5 p-5">
        <p className="text-sm leading-8 text-[var(--color-primary)]">
          در صورت درخواست امکانات خارج از موارد ذکرشده، هزینه و زمان
          تحویل پروژه پس از بررسی نیازمندی‌ها قابل تغییر خواهد بود
          و پیش از شروع پروژه به شما اطلاع داده می‌شود.
        </p>
      </div>
    </section>
  );
};

export default ProjectInfo;
