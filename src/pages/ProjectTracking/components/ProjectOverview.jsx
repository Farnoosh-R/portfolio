
import {
  LuCalendarDays,
  LuFolder,
  LuUserRound,
} from "react-icons/lu";

const projectTypes = {
  personal: "سایت شخصی و پورتفولیو",
  corporate: "سایت شرکتی",
  ecommerce: "فروشگاه اینترنتی",
  landing: "لندینگ پیج",
  student: "پروژه دانشجویی",
  custom: "پروژه اختصاصی",
  consultation: "مشاوره و انتخاب نوع پروژه",
};

const ProjectOverview = ({ project }) => {
  const projectId = project.project_id || project.id;

  const projectName =
    project.project_type_label ||
    project.project_type_name ||
    project.type_label ||
    projectTypes[project.project_type] ||
    project.project_type ||
    "پروژه ثبت‌شده";

  const customerName =
    project.customer_name ||
    project.full_name ||
    "مشتری";

  const description =
    project.project_description ||
    project.description ||
    "";

  const createdAt = project.created_at
    ? new Date(project.created_at)
    : null;

  const formattedDate =
    createdAt && !Number.isNaN(createdAt.getTime())
      ? createdAt.toLocaleDateString("fa-IR")
      : "ثبت نشده";

  const infoItems = [
    {
      icon: LuUserRound,
      label: "نام مشتری",
      value: customerName,
    },
    {
      icon: LuFolder,
      label: "نوع پروژه",
      value: projectName,
    },
    {
      icon: LuCalendarDays,
      label: "تاریخ ثبت",
      value: formattedDate,
    },
  ];

  return (
    <section className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8">
      <div className="mb-6">
        <p className="mb-2 text-sm text-[var(--color-muted)]">
          شماره پروژه
        </p>

        <h2 className="text-2xl font-bold text-[var(--color-primary)]">
          #{projectId || "—"}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {infoItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="flex items-start gap-3 rounded-2xl bg-[var(--color-background)] p-4"
            >
              <div className="rounded-xl bg-[var(--color-glow)]/15 p-3 text-[var(--color-primary)]">
                <Icon size={20} />
              </div>

              <div className="min-w-0">
                <p className="mb-1 text-xs text-[var(--color-muted)]">
                  {item.label}
                </p>

                <p className="break-words text-sm font-semibold text-[var(--color-primary)]">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {description && (
        <div className="mt-6 border-t border-[var(--color-border)] pt-6">
          <h3 className="mb-3 text-sm font-bold text-[var(--color-primary)]">
            توضیحات پروژه
          </h3>

          <p className="whitespace-pre-wrap text-sm leading-8 text-[var(--color-muted)]">
            {description}
          </p>
        </div>
      )}
    </section>
  );
};

export default ProjectOverview;
