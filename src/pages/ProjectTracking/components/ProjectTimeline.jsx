
import {
  LuCheck,
  LuCircle,
  LuClock,
  LuHistory,
} from "react-icons/lu";

const statusLabels = {
  new_request: "درخواست جدید",
  initial_review: "در حال بررسی اولیه",
  awaiting_contract: "در انتظار امضای قرارداد",
  contract_review: "در حال بررسی قرارداد",
  awaiting_first_payment: "در انتظار پرداخت اول (۲۰٪)",
  first_payment_review: "در حال بررسی پرداخت اول",
  demo_in_progress: "در حال طراحی دمو",
  awaiting_demo_approval: "در انتظار تأیید دمو",
  awaiting_second_payment: "در انتظار پرداخت دوم (۲۰٪)",
  second_payment_review: "در حال بررسی پرداخت دوم",
  development_in_progress: "در حال پیاده‌سازی",
  awaiting_final_approval: "در انتظار تأیید نسخه نهایی",
  awaiting_final_payment: "در انتظار پرداخت نهایی (۶۰٪)",
  final_payment_review: "در حال بررسی پرداخت نهایی",
  completed: "پروژه تحویل داده شده",
  rejected: "درخواست تأیید نشده",
  cancelled: "پروژه لغو شده",
  project_created: "درخواست پروژه ثبت شد",
};

const ProjectTimeline = ({ project }) => {
  const history = Array.isArray(project.history)
    ? [...project.history].reverse()
    : [];

  const currentStatus =
    project.status_label ||
    statusLabels[project.status] ||
    project.status ||
    "در حال بررسی";

const formatDate = (date) => {
  if (!date) return "تاریخ نامشخص";

  const normalizedDate = date.includes(" ")
    ? `${date.replace(" ", "T")}Z`
    : date;

  const parsedDate = new Date(normalizedDate);

  if (Number.isNaN(parsedDate.getTime())) {
    return "تاریخ نامشخص";
  }

  return parsedDate.toLocaleString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

  return (
    <section className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8">
      <div className="mb-7 flex items-center gap-3">
        <div className="rounded-xl bg-[var(--color-glow)]/15 p-3 text-[var(--color-primary)]">
          <LuHistory size={22} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-[var(--color-primary)]">
            تاریخچه پروژه
          </h2>

          <p className="mt-1 text-xs text-[var(--color-muted)]">
            آخرین تغییرات و مراحل انجام پروژه
          </p>
        </div>
      </div>

      <div className="mb-7 rounded-2xl bg-[var(--color-background)] p-5">
        <p className="mb-2 text-xs text-[var(--color-muted)]">
          وضعیت فعلی پروژه
        </p>

        <div className="flex items-center gap-2">
          <LuClock
            size={19}
            className="text-[var(--color-glow)]"
          />

          <p className="text-sm font-bold text-[var(--color-primary)]">
            {currentStatus}
          </p>
        </div>
      </div>

      {history.length > 0 ? (
        <div className="relative space-y-7 pr-2">
          {history.map((event, index) => {
            const isLatest = index === 0;

            return (
              <div
                key={`${event.timestamp || "event"}-${index}`}
                className="relative flex gap-4"
              >
                {index !== history.length - 1 && (
                  <div className="absolute right-[11px] top-7 h-full w-px bg-[var(--color-border)]" />
                )}

                <div
                  className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                    isLatest
                      ? "bg-[var(--color-glow)] text-[var(--color-primary)]"
                      : "bg-[var(--color-background)] text-[var(--color-muted)]"
                  }`}
                >
                  {isLatest ? (
                    <LuCheck size={15} />
                  ) : (
                    <LuCircle size={12} />
                  )}
                </div>

                <div className="min-w-0 flex-1 pb-1">
                  <p className="text-sm font-semibold text-[var(--color-primary)]">
                    {event.label ||
                      statusLabels[event.event_type] ||
                      event.event_type ||
                      "به‌روزرسانی پروژه"}
                  </p>

                  <p className="mt-2 text-xs text-[var(--color-muted)]">
                    {formatDate(event.timestamp)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="rounded-xl bg-[var(--color-background)] p-5 text-center text-sm leading-7 text-[var(--color-muted)]">
          هنوز رویدادی برای این پروژه ثبت نشده است.
        </p>
      )}
    </section>
  );
};

export default ProjectTimeline;
