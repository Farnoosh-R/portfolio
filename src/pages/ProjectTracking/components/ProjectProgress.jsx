const PROJECT_STEPS = [
  {
    title: "ثبت درخواست و تأیید قرارداد",
    description: "درخواست بررسی شده و توافق و قرارداد پروژه نهایی می‌شود.",
    statuses: [
      "new_request",
      "initial_review",
      "awaiting_contract",
      "contract_review",
      "contract_revision_required",
    ],
  },
  {
    title: "طراحی و تأیید دمو",
    description: "نسخه آزمایشی طراحی می‌شود و برای بررسی در اختیار شما قرار می‌گیرد.",
    statuses: ["demo_in_progress", "awaiting_demo_approval"],
  },
  {
    title: "پرداخت اول؛ ۴۰٪",
    description: "پس از تأیید دمو، رسید پرداخت مرحله اول ارسال و بررسی می‌شود.",
    statuses: [
      "awaiting_first_payment",
      "first_payment_review",
      "first_payment_revision_required",
    ],
  },
  {
    title: "پیاده‌سازی کامل سایت",
    description: "پس از تأیید پرداخت اول، توسعه و تکمیل امکانات سایت انجام می‌شود.",
    statuses: ["development_in_progress"],
  },
  {
    title: "بررسی و تأیید نسخه نهایی",
    description: "نسخه نهایی برای بررسی و اعلام نظر در اختیار شما قرار می‌گیرد.",
    statuses: ["awaiting_final_approval"],
  },
  {
    title: "پرداخت نهایی؛ ۶۰٪",
    description: "پس از تأیید نسخه نهایی، رسید تسویه ارسال و بررسی می‌شود.",
    statuses: [
      "awaiting_final_payment",
      "final_payment_review",
      "final_payment_revision_required",
    ],
  },
  {
    title: "انتقال به هاست و دامنه شما",
    description: "پس از تسویه کامل، سایت روی هاست و دامنه اختصاصی شما مستقر می‌شود.",
    statuses: ["deployment_in_progress"],
  },
];

const TERMINAL_STATUSES = {
  rejected: {
    title: "درخواست تأیید نشده",
    description: "در حال حاضر این درخواست وارد فرایند اجرا نشده است.",
    className: "border-red-200 bg-red-50 text-red-700",
  },
  cancelled: {
    title: "پروژه لغو شده",
    description: "فرایند اجرای این پروژه متوقف شده است.",
    className: "border-slate-200 bg-slate-50 text-slate-700",
  },
};

export default function ProjectProgress({ status }) {
  const terminal = TERMINAL_STATUSES[status];

  if (terminal) {
    return (
      <section className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-7">
        <h2 className="mb-4 text-lg font-bold text-[var(--color-primary)]">
          مسیر پیشرفت پروژه
        </h2>
        <div className={`rounded-2xl border p-4 ${terminal.className}`}>
          <p className="font-bold">{terminal.title}</p>
          <p className="mt-1 text-sm leading-7">{terminal.description}</p>
        </div>
      </section>
    );
  }

  const currentIndex =
    status === "completed"
      ? PROJECT_STEPS.length
      : Math.max(
          0,
          PROJECT_STEPS.findIndex((step) => step.statuses.includes(status))
        );

  const completedCount = status === "completed" ? PROJECT_STEPS.length : currentIndex;
  const progress = Math.round((completedCount / PROJECT_STEPS.length) * 100);
  const currentStep = PROJECT_STEPS[currentIndex];

  return (
    <section
      className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm md:p-7"
      aria-label="پیشرفت مراحل پروژه"
    >
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[var(--color-primary)]">
            مسیر پیشرفت پروژه
          </h2>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            مراحل انجام پروژه از ابتدا تا تحویل نهایی
          </p>
        </div>
        <span className="rounded-full bg-[var(--color-glow)]/15 px-3 py-1.5 text-sm font-bold text-[var(--color-primary)]">
          {status === "completed" ? "۱۰۰٪ تکمیل‌شده" : `${progress}٪ مراحل طی‌شده`}
        </span>
      </div>

      <div className="mb-6 h-2 overflow-hidden rounded-full bg-[var(--color-border)]">
        <div
          className="h-full rounded-full bg-emerald-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mb-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] p-4">
        <p className="text-xs text-[var(--color-muted)]">وضعیت فعلی پروژه</p>
        <p className="mt-1 font-bold text-[var(--color-primary)]">
          {status === "completed"
            ? "پروژه تحویل داده شده"
            : currentStep?.title || "در انتظار تعیین وضعیت"}
        </p>
        <p className="mt-1 text-sm leading-6 text-[var(--color-muted)]">
          {status === "completed"
            ? "پرداخت‌ها تسویه و پروژه تحویل داده شده است."
            : currentStep?.description || "وضعیت پروژه در حال بررسی است."}
        </p>
      </div>

      <ol className="space-y-0">
        {PROJECT_STEPS.map((step, index) => {
          const isDone = index < currentIndex || status === "completed";
          const isCurrent = index === currentIndex && status !== "completed";

          return (
            <li key={step.title} className="relative flex gap-3 pb-6 last:pb-0">
              <div className="relative flex w-7 shrink-0 justify-center">
                {index !== PROJECT_STEPS.length - 1 && (
                  <span
                    className={`absolute top-7 h-full w-0.5 ${
                      isDone ? "bg-emerald-500" : "bg-[var(--color-border)]"
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full border text-xs font-bold ${
                    isDone
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : isCurrent
                        ? "border-amber-500 bg-amber-50 text-amber-700 ring-4 ring-amber-500/10"
                        : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)]"
                  }`}
                >
                  {isDone ? "✓" : index + 1}
                </span>
              </div>

              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3
                    className={`text-sm font-bold ${
                      isDone || isCurrent
                        ? "text-[var(--color-primary)]"
                        : "text-[var(--color-muted)]"
                    }`}
                  >
                    {step.title}
                  </h3>
                  {isCurrent && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                      مرحله فعلی
                    </span>
                  )}
                  {isDone && (
                    <span className="text-[11px] font-semibold text-emerald-700">
                      انجام شده
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-6 text-[var(--color-muted)]">
                  {step.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
