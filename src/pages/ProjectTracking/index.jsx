
import { useEffect, useState } from "react";
import { FaFolderOpen, FaSyncAlt } from "react-icons/fa";

import {
  lookupProject,
  getProjectNotifications,
  markProjectNotificationAsRead,
} from "../../services/projectApi";

import TrackingForm from "./components/TrackingForm";
import ProjectOverview from "./components/ProjectOverview";
import ProjectTimeline from "./components/ProjectTimeline";
import ProjectFileUpload from "./components/ProjectFileUpload";
import ProjectSubmittedFiles from "./components/ProjectSubmittedFiles";
import ProjectNotifications from "./components/ProjectNotifications";

const STORAGE_KEY = "studiofar_projects";

const getSavedProjects = () => {
  try {
    const projects = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return Array.isArray(projects) ? projects : [];
  } catch {
    return [];
  }
};

const ProjectTracking = () => {
  const [token, setToken] = useState("");
  const [savedProjects, setSavedProjects] = useState(getSavedProjects);
  const [project, setProject] = useState(null);

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const [isLoading, setIsLoading] = useState(false);
  const [isNotificationsLoading, setIsNotificationsLoading] =
    useState(false);

  const [error, setError] = useState("");
  const [notificationError, setNotificationError] = useState("");

  // دریافت اعلان‌های پروژه
  const loadNotifications = async (trackingToken) => {
    setIsNotificationsLoading(true);
    setNotificationError("");

    try {
      const result = await getProjectNotifications(trackingToken);

      if (result?.success === false) {
        throw new Error(
          result?.message || "دریافت اعلان‌ها با مشکل مواجه شد."
        );
      }

      const notificationData = result?.data || {};

      const items = Array.isArray(notificationData.notifications)
        ? notificationData.notifications
        : [];

      setNotifications(items);

      setUnreadCount(
        Number(notificationData.unread_count) || 0
      );
    } catch (err) {
      setNotifications([]);
      setUnreadCount(0);

      setNotificationError(
        err.message || "دریافت اعلان‌ها با مشکل مواجه شد."
      );
    } finally {
      setIsNotificationsLoading(false);
    }
  };

  // دریافت اطلاعات پروژه
  const handleLookup = async (trackingToken) => {
    const cleanToken = trackingToken.trim();

    if (!cleanToken) {
      setError("لطفاً کد پیگیری را وارد کنید.");
      return;
    }

    setIsLoading(true);
    setError("");

    setNotifications([]);
    setUnreadCount(0);
    setNotificationError("");

    try {
      const result = await lookupProject(cleanToken);

      const projectData =
        result?.project ||
        result?.data?.project ||
        result?.data ||
        result;

      if (result?.success === false || projectData?.success === false) {
        throw new Error(
          result?.message ||
            projectData?.message ||
            "پروژه‌ای با این کد پیدا نشد."
        );
      }

      if (
        !projectData ||
        (!projectData.id &&
          !projectData.project_id &&
          !projectData.status &&
          !Array.isArray(projectData.history))
      ) {
        throw new Error("اطلاعات پروژه از سرور قابل دریافت نیست.");
      }

      setProject(projectData);
      setToken(cleanToken);

// ذخیره پروژه در لیست پروژه‌های قبلی
try {
  const currentProjects = getSavedProjects();

  const alreadySaved = currentProjects.some(
    (item) => item.tracking_token === cleanToken
  );

  if (!alreadySaved) {
    const updatedProjects = [
      {
        project_id: projectData.project_id || projectData.id,
        tracking_token: cleanToken,
        created_at:
          projectData.created_at || new Date().toISOString(),
      },
      ...currentProjects,
    ];

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedProjects)
    );

    setSavedProjects(updatedProjects);
  }
} catch (storageError) {
  console.error(
    "Unable to save project in localStorage:",
    storageError
  );
}

      // دریافت اعلان‌ها پس از دریافت موفق پروژه
      await loadNotifications(cleanToken);

    } catch (err) {
      setProject(null);

      setError(
        err.message || "در دریافت اطلاعات پروژه مشکلی پیش آمد."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // ارسال فرم پیگیری
  const handleSubmit = (e) => {
    e.preventDefault();
    handleLookup(token);
  };

  // علامت‌گذاری اعلان به‌عنوان خوانده‌شده
  const handleMarkNotificationAsRead = async (notificationId) => {
    try {
      const result = await markProjectNotificationAsRead({
        trackingToken: token,
        notificationId,
      });

      if (result?.success === false) {
        throw new Error(
          result?.message || "تغییر وضعیت اعلان انجام نشد."
        );
      }

      setNotifications((previous) =>
        previous.map((notification) =>
          notification.id === notificationId
            ? { ...notification, is_read: true }
            : notification
        )
      );

      if (typeof result?.data?.unread_count === "number") {
        setUnreadCount(result.data.unread_count);
      } else {
        setUnreadCount((previous) => Math.max(0, previous - 1));
      }

    } catch (err) {
      setNotificationError(
        err.message || "خوانده‌شدن اعلان ثبت نشد."
      );
    }
  };

  // دریافت خودکار آخرین پروژه ذخیره‌شده
  useEffect(() => {
    if (savedProjects.length > 0) {
      const latestProject = savedProjects[0];

      if (latestProject?.tracking_token) {
        setToken(latestProject.tracking_token);
        handleLookup(latestProject.tracking_token);
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="page min-h-screen bg-[var(--color-background)]">
      <div className="app-container mx-auto max-w-5xl">

        {/* عنوان صفحه */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h1 className="mb-4 text-2xl font-bold text-[var(--color-primary)] md:text-3xl">
            پیگیری وضعیت پروژه
          </h1>

          <p className="text-sm leading-8 text-[var(--color-muted)]">
            با وارد کردن کد اختصاصی پیگیری، می‌تونی از آخرین وضعیت پروژه و مراحل
            انجام اون مطلع بشی.
          </p>
        </div>

        {/* فرم جستجوی پروژه */}
        <section className="mb-8 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm md:p-8">

          <TrackingForm
            token={token}
            setToken={setToken}
            onSubmit={handleSubmit}
            isLoading={isLoading}
          />

          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="text-sm leading-6 text-red-600">
                {error}
              </p>
            </div>
          )}

        </section>

        {/* پروژه‌های ذخیره‌شده */}
        {savedProjects.length > 0 && (
          <section className="mb-8 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8">

            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-[var(--color-glow)]/15 p-3 text-[var(--color-primary)]">
                <FaFolderOpen size={21} />
              </div>

              <div>
                <h2 className="font-bold text-[var(--color-primary)]">
                  پروژه‌های ثبت‌شده
                </h2>

                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  انتخاب یکی از پروژه‌های قبلی
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

              {savedProjects.map((item, index) => (
                <button
                  key={`${item.project_id}-${index}`}
                  type="button"
                  onClick={() => handleLookup(item.tracking_token)}
                  disabled={isLoading}
                  className="flex cursor-pointer items-center justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-4 text-right transition hover:border-[var(--color-glow)] disabled:opacity-50"
                >
                  <div>
                    <p className="text-sm font-bold text-[var(--color-primary)]">
                      پروژه شماره {item.project_id}
                    </p>

                    <p className="mt-2 text-xs text-[var(--color-muted)]">
                      {item.created_at
                        ? new Date(item.created_at).toLocaleDateString("fa-IR")
                        : "تاریخ نامشخص"}
                    </p>
                  </div>

                  <FaSyncAlt
                    size={17}
                    className="text-[var(--color-primary)]"
                  />
                </button>
              ))}

            </div>
          </section>
        )}

        {/* وضعیت بارگذاری پروژه */}
        {isLoading && (
          <div className="py-12 text-center">
            <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-[var(--color-border)] border-t-[var(--color-glow)]" />

            <p className="text-sm text-[var(--color-muted)]">
              در حال دریافت اطلاعات پروژه...
            </p>
          </div>
        )}

        {/* اطلاعات پروژه */}
        {project && !isLoading && (
          <div className="space-y-8">

            <ProjectOverview project={project} />

            {/* اعلان‌های پروژه */}
            <ProjectNotifications
              notifications={notifications}
              unreadCount={unreadCount}
              isLoading={isNotificationsLoading}
              error={notificationError}
              onMarkAsRead={handleMarkNotificationAsRead}
            />

            <ProjectTimeline project={project} />

            {/* مدارک ارسال‌شده توسط مشتری */}
            <ProjectSubmittedFiles
              files={project.customer_files || []}
            />

            {/* ارسال قرارداد و رسید پرداخت */}
            <ProjectFileUpload
              trackingToken={token}
              projectStatus={project.status}
              onUploaded={() => handleLookup(token)}
            />

          </div>
        )}

      </div>
    </main>
  );
};

export default ProjectTracking;
