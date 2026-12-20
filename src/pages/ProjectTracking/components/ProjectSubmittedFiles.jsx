
import {
  FaFileAlt,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

const statusStyles = {
  submitted: {
    label: "در انتظار بررسی",
    icon: FaClock,
    className: "bg-amber-50 text-amber-700",
  },
  approved: {
    label: "تأیید شده",
    icon: FaCheckCircle,
    className: "bg-green-50 text-green-700",
  },
  rejected: {
    label: "رد شده",
    icon: FaTimesCircle,
    className: "bg-red-50 text-red-600",
  },
};

/**
 * Parse WordPress UTC dates.
 */
const parseDate = (date) => {
  if (!date) return null;

  if (typeof date !== "string") {
    const parsed = new Date(date);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }

  const normalizedDate = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(
    date
  )
    ? `${date.replace(" ", "T")}Z`
    : date;

  const parsed = new Date(normalizedDate);

  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const formatDate = (date) => {
  const parsedDate = parseDate(date);

  if (!parsedDate) return "نامشخص";

  return parsedDate.toLocaleString("fa-IR");
};

const formatFileSize = (size) => {
  if (!size || size <= 0) return "";

  return size < 1024 * 1024
    ? `${Math.round(size / 1024)} کیلوبایت`
    : `${(size / (1024 * 1024)).toFixed(2)} مگابایت`;
};

const ProjectSubmittedFiles = ({ files = [] }) => {
  if (!Array.isArray(files) || files.length === 0) {
    return null;
  }

  // Group files by document type.
  const groupedFiles = files.reduce((groups, file) => {
    if (!file || typeof file !== "object") return groups;

    const type = file.type || "other";

    if (!groups[type]) {
      groups[type] = [];
    }

    groups[type].push(file);

    return groups;
  }, {});

  return (
    <section className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm md:p-8">
      <div className="mb-6">
        <h2 className="font-bold text-[var(--color-primary)]">
          مدارک و فایل‌های ارسالی
        </h2>

        <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
          تمام نسخه‌های ارسال‌شده از قرارداد و رسیدهای پرداختی،
          به همراه وضعیت بررسی هر نسخه، در این بخش نمایش داده می‌شوند.
        </p>
      </div>

      <div className="space-y-6">
        {Object.entries(groupedFiles).map(([type, versions]) => {
          // Sort versions from oldest to newest.
          const sortedVersions = versions
            .map((file, index) => ({
              file,
              index,
              date: parseDate(file.uploaded_at),
            }))
            .sort((a, b) => {
              if (!a.date && !b.date) return a.index - b.index;
              if (!a.date) return -1;
              if (!b.date) return 1;

              return a.date.getTime() - b.date.getTime();
            })
            .map((item) => item.file);

          const latestFile =
            sortedVersions[sortedVersions.length - 1];

          return (
            <div
              key={type}
              className="rounded-2xl border border-[var(--color-border)] p-4 md:p-5"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold text-[var(--color-primary)]">
                  {latestFile.label || "مدرک ارسالی"}
                </h3>

                <span className="rounded-full bg-[var(--color-glow)]/15 px-3 py-1.5 text-xs text-[var(--color-primary)]">
                  {sortedVersions.length} نسخه ارسال‌شده
                </span>
              </div>

              <div className="space-y-4">
                {sortedVersions.map((file, index) => {
                  const status =
                    statusStyles[file.status] || statusStyles.submitted;

                  const StatusIcon = status.icon;

                  const versionNumber = index + 1;

                  return (
                    <div
                      key={file.id || `${type}-${index}`}
                      className="rounded-xl border border-[var(--color-border)] bg-white/50 p-4"
                    >
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-sm font-bold text-[var(--color-primary)]">
                          نسخه {versionNumber}

                          {index === sortedVersions.length - 1 && (
                            <span className="mr-2 text-xs font-normal text-[var(--color-muted)]">
                              (آخرین نسخه)
                            </span>
                          )}
                        </span>

                        <div
                          className={`flex w-fit shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs font-medium ${status.className}`}
                        >
                          <StatusIcon size={15} />

                          {file.status_label || status.label}
                        </div>
                      </div>

                      <div className="flex min-w-0 items-start gap-3">
                        <div className="shrink-0 rounded-xl bg-[var(--color-glow)]/15 p-3 text-[var(--color-primary)]">
                          <FaFileAlt size={20} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="break-all text-sm font-medium text-[var(--color-primary)]">
                            {file.original_name || "بدون نام"}
                          </p>

                          <div className="mt-2 flex flex-wrap gap-3 text-xs text-[var(--color-muted)]">
                            <span>
                              تاریخ ارسال: {formatDate(file.uploaded_at)}
                            </span>

                            {file.size > 0 && (
                              <span>
                                حجم: {formatFileSize(file.size)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {file.status === "rejected" && (
                        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4">
                          <p className="mb-2 text-sm font-bold text-red-700">
                            دلیل رد مدرک
                          </p>

                          <p className="text-sm leading-7 text-red-600">
                            {file.rejection_reason ||
                              "این مدرک تأیید نشده است. لطفاً برای هماهنگی با من تماس بگیر."}
                          </p>

                          <p className="mt-3 text-xs text-red-500">
                            لطفاً پس از اصلاح، نسخه جدید مدرک را ارسال کن.
                          </p>
                        </div>
                      )}

                      {file.status === "approved" && (
                        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-green-700">
                          <FaCheckCircle />

                          <span>
                            این نسخه تأیید شده است.
                          </span>

                          {file.reviewed_at && (
                            <span className="text-[var(--color-muted)]">
                              تاریخ بررسی: {formatDate(file.reviewed_at)}
                            </span>
                          )}
                        </div>
                      )}

                      {file.status === "submitted" && (
                        <p className="mt-4 flex items-center gap-2 text-xs text-amber-700">
                          <FaClock />

                          این نسخه در انتظار بررسی من است.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectSubmittedFiles;
