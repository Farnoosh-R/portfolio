
import { useState } from "react";

import {
  FaBell,
  FaCheck,
  FaCheckDouble,
  FaInfoCircle,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaFileAlt,
  FaCreditCard,
} from "react-icons/fa";

const notificationStyles = {
  info: {
    icon: FaInfoCircle,
    className: "bg-blue-50 text-blue-600",
  },
  success: {
    icon: FaCheckCircle,
    className: "bg-green-50 text-green-600",
  },
  warning: {
    icon: FaExclamationTriangle,
    className: "bg-amber-50 text-amber-600",
  },
  error: {
    icon: FaTimesCircle,
    className: "bg-red-50 text-red-600",
  },
  status: {
    icon: FaBell,
    className: "bg-purple-50 text-purple-600",
  },
  document: {
    icon: FaFileAlt,
    className: "bg-orange-50 text-orange-600",
  },
  payment: {
    icon: FaCreditCard,
    className: "bg-emerald-50 text-emerald-600",
  },
};

const formatNotificationDate = (date) => {
  if (!date) return "تاریخ نامشخص";

  const normalizedDate = date.includes(" ")
    ? `${date.replace(" ", "T")}Z`
    : date;

  const parsedDate = new Date(normalizedDate);

  if (Number.isNaN(parsedDate.getTime())) {
    return "تاریخ نامشخص";
  }

  return parsedDate.toLocaleString("fa-IR", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const ProjectNotifications = ({
  notifications = [],
  unreadCount = 0,
  isLoading = false,
  error = "",
  onMarkAsRead,
}) => {
  const [processingIds, setProcessingIds] = useState([]);

  const handleMarkAsRead = async (notificationId) => {
    if (
      processingIds.includes(notificationId) ||
      typeof onMarkAsRead !== "function"
    ) {
      return;
    }

    setProcessingIds((previous) => [
      ...previous,
      notificationId,
    ]);

    try {
      await onMarkAsRead(notificationId);
    } finally {
      setProcessingIds((previous) =>
        previous.filter((id) => id !== notificationId)
      );
    }
  };

  return (
    <section className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm md:p-8">

      {/* عنوان */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[var(--color-glow)]/15 p-3 text-[var(--color-primary)]">
            <FaBell size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[var(--color-primary)]">
              اعلان‌های پروژه
            </h2>

            <p className="mt-1 text-xs text-[var(--color-muted)]">
              آخرین اطلاع‌رسانی‌های مربوط به پروژه
            </p>
          </div>
        </div>

        {unreadCount > 0 && (
          <span className="flex min-w-8 items-center justify-center rounded-full bg-[var(--color-glow)] px-3 py-1 text-xs font-bold text-white">
            {unreadCount} خوانده‌نشده
          </span>
        )}
      </div>

      {/* خطا */}
      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="text-sm leading-7 text-red-600">
            {error}
          </p>
        </div>
      )}

      {/* بارگذاری */}
      {isLoading && (
        <div className="py-8 text-center">
          <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-4 border-[var(--color-border)] border-t-[var(--color-glow)]" />

          <p className="text-sm text-[var(--color-muted)]">
            در حال دریافت اعلان‌ها...
          </p>
        </div>
      )}

      {/* لیست اعلان‌ها */}
      {!isLoading && notifications.length > 0 && (
        <div className="space-y-3">
          {notifications.map((notification) => {
            const style =
              notificationStyles[notification.type] ||
              notificationStyles.info;

            const Icon = style.icon;
            const isProcessing = processingIds.includes(
              notification.id
            );

            return (
              <div
                key={notification.id}
                className={`rounded-2xl border p-4 transition ${
                  notification.is_read
                    ? "border-[var(--color-border)] bg-[var(--color-background)]"
                    : "border-[var(--color-glow)]/40 bg-[var(--color-glow)]/5"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`shrink-0 rounded-xl p-3 ${style.className}`}
                  >
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[var(--color-primary)]">
                        {notification.title}
                      </h3>

                      {!notification.is_read && (
                        <span className="rounded-full bg-[var(--color-glow)]/15 px-2 py-1 text-[10px] font-bold text-[var(--color-primary)]">
                          جدید
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                      {notification.message}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[var(--color-muted)]">
                        {formatNotificationDate(notification.created_at)}
                      </span>

                      {!notification.is_read ? (
                        <button
                          type="button"
                          onClick={() =>
                            handleMarkAsRead(notification.id)
                          }
                          disabled={isProcessing}
                          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--color-primary)] transition hover:text-[var(--color-glow)] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <FaCheck size={12} />
                          {isProcessing
                            ? "در حال ثبت..."
                            : "خواندم"}
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-xs text-[var(--color-muted)]">
                          <FaCheckDouble size={13} />
                          خوانده شده
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* بدون اعلان */}
      {!isLoading && !error && notifications.length === 0 && (
        <div className="rounded-2xl bg-[var(--color-background)] px-5 py-10 text-center">
          <FaBell
            size={28}
            className="mx-auto mb-3 text-[var(--color-muted)] opacity-50"
          />

          <p className="text-sm font-medium text-[var(--color-primary)]">
            هنوز اعلانی برای این پروژه ثبت نشده است.
          </p>

          <p className="mt-2 text-xs text-[var(--color-muted)]">
            اطلاع‌رسانی‌های جدید در این بخش نمایش داده می‌شوند.
          </p>
        </div>
      )}
    </section>
  );
};

export default ProjectNotifications;
