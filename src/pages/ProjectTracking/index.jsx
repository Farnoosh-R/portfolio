import { useEffect, useState } from "react";
import { FaFolderOpen, FaSyncAlt } from "react-icons/fa";
import { IoHeart } from "react-icons/io5";

import {
  lookupProject,
  getProjectNotifications,
  markProjectNotificationAsRead,
  approveProjectDemo,
  requestProjectDemoRevision,
  approveFinalVersion,
  requestFinalRevision,
} from "../../services/projectApi";

import TrackingForm from "./components/TrackingForm";
import ProjectOverview from "./components/ProjectOverview";
import ProjectProgress from "./components/ProjectProgress.jsx";
import ProjectTimeline from "./components/ProjectTimeline";
import ProjectFileUpload from "./components/ProjectFileUpload";
import ProjectSubmittedFiles from "./components/ProjectSubmittedFiles";
import ProjectPaymentCard from "./components/ProjectPaymentCard";
import ProjectNotifications from "./components/ProjectNotifications";
import { Helmet } from "react-helmet-async";

const STORAGE_KEY = "studiofar_projects";

const getSavedProjects = () => {
  try {
    const projects = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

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
  const [isNotificationsLoading, setIsNotificationsLoading] = useState(false);

  const [error, setError] = useState("");
  const [notificationError, setNotificationError] = useState("");

  const [demoActionLoading, setDemoActionLoading] = useState(false);
  const [revisionMessage, setRevisionMessage] = useState("");
  const [demoActionMessage, setDemoActionMessage] = useState("");
  const [demoActionError, setDemoActionError] = useState("");
  // Final version actions
  const [finalActionLoading, setFinalActionLoading] = useState(false);
  const [finalRevisionMessage, setFinalRevisionMessage] = useState("");
  const [finalActionMessage, setFinalActionMessage] = useState("");
  const [finalActionError, setFinalActionError] = useState("");

  // دریافت اعلان‌های پروژه
  const loadNotifications = async (trackingToken) => {
    setIsNotificationsLoading(true);
    setNotificationError("");

    try {
      const result = await getProjectNotifications(trackingToken);

      if (result?.success === false) {
        throw new Error(result?.message || "دریافت اعلان‌ها با مشکل مواجه شد.");
      }

      const notificationData = result?.data || {};

      const items = Array.isArray(notificationData.notifications)
        ? notificationData.notifications
        : [];

      setNotifications(items);

      setUnreadCount(Number(notificationData.unread_count) || 0);
    } catch (err) {
      setNotifications([]);
      setUnreadCount(0);

      setNotificationError(err.message || "دریافت اعلان‌ها با مشکل مواجه شد.");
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
        result?.project || result?.data?.project || result?.data || result;

      if (result?.success === false || projectData?.success === false) {
        throw new Error(
          result?.message ||
            projectData?.message ||
            "پروژه‌ای با این کد پیدا نشد.",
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
          (item) => item.tracking_token === cleanToken,
        );

        if (!alreadySaved) {
          const updatedProjects = [
            {
              project_id: projectData.project_id || projectData.id,
              tracking_token: cleanToken,
              created_at: projectData.created_at || new Date().toISOString(),
            },
            ...currentProjects,
          ];

          localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProjects));

          setSavedProjects(updatedProjects);
        }
      } catch (storageError) {
        console.error("Unable to save project in localStorage:", storageError);
      }

      // دریافت اعلان‌ها پس از دریافت موفق پروژه
      await loadNotifications(cleanToken);
    } catch (err) {
      setProject(null);

      setError(err.message || "در دریافت اطلاعات پروژه مشکلی پیش آمد.");
    } finally {
      setIsLoading(false);
    }
  };

  // ارسال فرم پیگیری
  const handleSubmit = (e) => {
    e.preventDefault();
    handleLookup(token);
  };

  // تأیید دمو توسط مشتری
  const handleApproveDemo = async () => {
    if (!token || demoActionLoading) return;

    const confirmed = window.confirm(
      "آیا از تأیید نسخه دمو اطمینان دارید؟ پس از تأیید، امکان ارسال رسید پیش‌پرداخت ۴۰٪ برای شما فعال می‌شود.",
    );

    if (!confirmed) return;

    setDemoActionLoading(true);
    setDemoActionMessage("");
    setDemoActionError("");

    try {
      const result = await approveProjectDemo(token);

      if (result?.success === false) {
        throw new Error(result?.message || "تأیید دمو انجام نشد.");
      }

      setDemoActionMessage(result?.message || "دمو با موفقیت تأیید شد.");

      await handleLookup(token);
    } catch (err) {
      setDemoActionError(err.message || "در تأیید دمو مشکلی پیش آمد.");
    } finally {
      setDemoActionLoading(false);
    }
  };

  // ثبت درخواست اصلاح دمو توسط مشتری
  const handleRequestDemoRevision = async () => {
    const message = revisionMessage.trim();

    if (!token || demoActionLoading) return;

    if (message.length < 5) {
      setDemoActionError("لطفاً توضیحات اصلاح را حداقل در ۵ کاراکتر بنویسید.");
      return;
    }

    setDemoActionLoading(true);
    setDemoActionMessage("");
    setDemoActionError("");

    try {
      const result = await requestProjectDemoRevision({
        trackingToken: token,
        message,
      });

      if (result?.success === false) {
        throw new Error(result?.message || "ثبت درخواست اصلاح انجام نشد.");
      }

      setRevisionMessage("");
      setDemoActionMessage(result?.message || "درخواست اصلاح شما ثبت شد.");

      await handleLookup(token);
    } catch (err) {
      setDemoActionError(err.message || "در ثبت درخواست اصلاح مشکلی پیش آمد.");
    } finally {
      setDemoActionLoading(false);
    }
  };

  // تأیید نسخه نهایی توسط مشتری
  const handleApproveFinal = async () => {
    if (!token || finalActionLoading) return;

    const confirmed = window.confirm(
      "آیا از تأیید نسخه نهایی اطمینان دارید؟ پس از تأیید، پروژه وارد مرحله پرداخت نهایی ۶۰٪ می‌شود.",
    );

    if (!confirmed) return;

    setFinalActionLoading(true);
    setFinalActionMessage("");
    setFinalActionError("");

    try {
      const result = await approveFinalVersion(token);

      if (result?.success === false) {
        throw new Error(result?.message || "تأیید نسخه نهایی انجام نشد.");
      }

      setFinalActionMessage(
        result?.message || "نسخه نهایی با موفقیت تأیید شد.",
      );

      await handleLookup(token);
    } catch (err) {
      setFinalActionError(err.message || "در تأیید نسخه نهایی مشکلی پیش آمد.");
    } finally {
      setFinalActionLoading(false);
    }
  };

  // درخواست اصلاح نسخه نهایی توسط مشتری
  const handleRequestFinalRevision = async () => {
    const message = finalRevisionMessage.trim();

    if (!token || finalActionLoading) return;

    if (message.length < 5) {
      setFinalActionError("لطفاً توضیحات اصلاح را حداقل در ۵ کاراکتر بنویسید.");
      return;
    }

    setFinalActionLoading(true);
    setFinalActionMessage("");
    setFinalActionError("");

    try {
      const result = await requestFinalRevision({
        trackingToken: token,
        message,
      });

      if (result?.success === false) {
        throw new Error(result?.message || "ثبت درخواست اصلاح انجام نشد.");
      }

      setFinalRevisionMessage("");

      setFinalActionMessage(
        result?.message || "درخواست اصلاح نسخه نهایی ثبت شد.",
      );

      await handleLookup(token);
    } catch (err) {
      setFinalActionError(err.message || "در ثبت درخواست اصلاح مشکلی پیش آمد.");
    } finally {
      setFinalActionLoading(false);
    }
  };

  // بررسی آخرین رویداد مربوط به نسخه نهایی
  const finalRevisionPending = (() => {
    const history = Array.isArray(project?.history) ? project.history : [];

    const finalEvents = history.filter((event) =>
      [
        "final_version_submitted",
        "final_revision_requested",
        "final_version_approved",
      ].includes(event.event_type),
    );

    const latestEvent = finalEvents[finalEvents.length - 1];

    return latestEvent?.event_type === "final_revision_requested";
  })();

  // علامت‌گذاری اعلان به‌عنوان خوانده‌شده
  const handleMarkNotificationAsRead = async (notificationId) => {
    try {
      const result = await markProjectNotificationAsRead({
        trackingToken: token,
        notificationId,
      });

      if (result?.success === false) {
        throw new Error(result?.message || "تغییر وضعیت اعلان انجام نشد.");
      }

      setNotifications((previous) =>
        previous.map((notification) =>
          notification.id === notificationId
            ? { ...notification, is_read: true }
            : notification,
        ),
      );

      if (typeof result?.data?.unread_count === "number") {
        setUnreadCount(result.data.unread_count);
      } else {
        setUnreadCount((previous) => Math.max(0, previous - 1));
      }
    } catch (err) {
      setNotificationError(err.message || "خوانده‌شدن اعلان ثبت نشد.");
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
      <Helmet>
        <title>پیگیری پروژه | استودیو فر</title>

        <meta
          name="description"
          content="وضعیت سفارش، مراحل اجرا و تاریخچه پروژه خود را در استودیو فر پیگیری کنید."
        />

        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="app-container mx-auto max-w-5xl">
        {/* عنوان صفحه */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <div className="">
            <div className="tracking-[16px] text-[var(--color-primary)]/40">
              TRACKING PROJECT
            </div>
            <h2>پیگیری وضعیت پروژه</h2>
          </div>
          <div className="flex items-center justify-center gap-1">
            <div className="w-[50px] h-[1px] bg-[var(--color-glow)]/50"></div>
            <div>
              <IoHeart color="var(--color-glow)" />
            </div>
            <div className="w-[50px] h-[1px] bg-[var(--color-glow)]/50"></div>
          </div>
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
              <p className="text-sm leading-6 text-red-600">{error}</p>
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
            <ProjectProgress status={project.status} />

            <ProjectPaymentCard
              projectStatus={project.status}
              paymentSummary={project.payment_summary}
              bankDetails={project.bank_details}
            />

            {/* نمایش دمو و دریافت تصمیم مشتری */}
            {project.demo_url &&
              project.status === "awaiting_demo_approval" && (
                <section className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8">
                  <div className="mb-5">
                    <h2 className="text-lg font-bold text-[var(--color-primary)]">
                      بررسی نسخه دمو
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                      نسخه آزمایشی پروژه آماده شده است. لطفاً آن را مشاهده کنید
                      و نتیجه را به ما اطلاع دهید.
                    </p>
                  </div>

                  <a
                    href={project.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mb-6 inline-flex items-center justify-center rounded-xl bg-[var(--color-glow)]/15 px-5 py-3 text-sm font-semibold text-[var(--color-primary)] transition hover:opacity-80"
                  >
                    مشاهده نسخه دمو
                  </a>

                  <div className="space-y-4 border-t border-[var(--color-border)] pt-5">
                    <div>
                      <label
                        htmlFor="demo-revision-message"
                        className="mb-2 block text-sm font-semibold text-[var(--color-primary)]"
                      >
                        درخواست اصلاح (در صورت نیاز)
                      </label>
                      <textarea
                        id="demo-revision-message"
                        value={revisionMessage}
                        onChange={(event) =>
                          setRevisionMessage(event.target.value)
                        }
                        rows={4}
                        maxLength={2000}
                        disabled={demoActionLoading}
                        placeholder="توضیح دهید چه بخش‌هایی از دمو نیاز به اصلاح دارند..."
                        className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-4 text-sm leading-7 text-[var(--color-primary)] outline-none focus:border-[var(--color-glow)] disabled:opacity-60"
                      />
                      <p className="mt-1 text-xs text-[var(--color-muted)]">
                        حداقل ۵ و حداکثر ۲۰۰۰ کاراکتر
                      </p>
                    </div>

                    {demoActionError && (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                      >
                        {demoActionError}
                      </p>
                    )}

                    {demoActionMessage && (
                      <p
                        role="status"
                        className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700"
                      >
                        {demoActionMessage}
                      </p>
                    )}

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={handleApproveDemo}
                        disabled={demoActionLoading}
                        className="rounded-xl bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {demoActionLoading ? "در حال ثبت..." : "تأیید دمو"}
                      </button>

                      <button
                        type="button"
                        onClick={handleRequestDemoRevision}
                        disabled={
                          demoActionLoading || revisionMessage.trim().length < 5
                        }
                        className="rounded-xl border border-[var(--color-border)] px-5 py-3 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-background)] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {demoActionLoading
                          ? "در حال ثبت..."
                          : "ارسال درخواست اصلاح"}
                      </button>
                    </div>
                  </div>
                </section>
              )}

            {/* نمایش نسخه نهایی و دریافت تصمیم مشتری */}
            {project.final_url &&
              project.status === "awaiting_final_approval" && (
                <section className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8">
                  <div className="mb-5">
                    <h2 className="text-lg font-bold text-[var(--color-primary)]">
                      بررسی نسخه نهایی پروژه
                    </h2>

                    <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                      نسخه نهایی پروژه آماده شده است. لطفاً آن را مشاهده و بررسی
                      کنید.
                    </p>
                  </div>

                  <a
                    href={project.final_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-[var(--color-glow)]/15 px-5 py-3 text-sm font-semibold text-[var(--color-primary)] transition hover:opacity-80"
                  >
                    مشاهده نسخه نهایی
                  </a>

                  {!finalRevisionPending ? (
                    <div className="mt-6 space-y-4 border-t border-[var(--color-border)] pt-5">
                      <div>
                        <label
                          htmlFor="final-revision-message"
                          className="mb-2 block text-sm font-semibold text-[var(--color-primary)]"
                        >
                          درخواست اصلاح نسخه نهایی (در صورت نیاز)
                        </label>

                        <textarea
                          id="final-revision-message"
                          value={finalRevisionMessage}
                          onChange={(event) =>
                            setFinalRevisionMessage(event.target.value)
                          }
                          rows={4}
                          maxLength={2000}
                          disabled={finalActionLoading}
                          placeholder="توضیح دهید چه بخش‌هایی از نسخه نهایی نیاز به اصلاح دارند..."
                          className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-4 text-sm leading-7 text-[var(--color-primary)] outline-none focus:border-[var(--color-glow)] disabled:opacity-60"
                        />

                        <p className="mt-1 text-xs text-[var(--color-muted)]">
                          حداقل ۵ و حداکثر ۲۰۰۰ کاراکتر
                        </p>
                      </div>

                      {finalActionError && (
                        <p
                          role="alert"
                          className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                        >
                          {finalActionError}
                        </p>
                      )}

                      {finalActionMessage && (
                        <p
                          role="status"
                          className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700"
                        >
                          {finalActionMessage}
                        </p>
                      )}

                      <div className="flex flex-col gap-3 sm:flex-row">
                        <button
                          type="button"
                          onClick={handleApproveFinal}
                          disabled={finalActionLoading}
                          className="rounded-xl bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {finalActionLoading
                            ? "در حال ثبت..."
                            : "تأیید نسخه نهایی"}
                        </button>

                        <button
                          type="button"
                          onClick={handleRequestFinalRevision}
                          disabled={
                            finalActionLoading ||
                            finalRevisionMessage.trim().length < 5
                          }
                          className="rounded-xl border border-[var(--color-border)] px-5 py-3 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-background)] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {finalActionLoading
                            ? "در حال ثبت..."
                            : "ارسال درخواست اصلاح"}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
                      <p className="text-sm font-semibold text-amber-800">
                        درخواست اصلاح شما ثبت شده است.
                      </p>

                      <p className="mt-2 text-sm leading-7 text-amber-700">
                        پس از بررسی درخواست و ارسال نسخه اصلاح‌شده، می‌توانید
                        دوباره نسخه نهایی را بررسی کنید.
                      </p>
                    </div>
                  )}
                </section>
              )}

            {/* آرشیو فایل‌ها پس از تحویل پروژه */}
            {project.status === "completed" && (
              <section className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 md:p-8">
                <div className="mb-6">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[var(--color-glow)]/15 p-3 text-[var(--color-primary)]">
                      <FaFolderOpen size={22} />
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-[var(--color-primary)]">
                        آرشیو فایل‌ها و لینک‌های پروژه
                      </h2>

                      <p className="mt-1 text-sm text-[var(--color-muted)]">
                        دسترسی به نسخه‌های پروژه پس از تحویل
                      </p>
                    </div>
                  </div>
                </div>

                {/* نسخه نهایی تحویلی */}
                {project.final_url && (
                  <div className="mb-5 rounded-2xl border-2 border-green-500/50 bg-green-500/5 p-5">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">🏆</span>

                        <h3 className="font-bold text-[var(--color-primary)]">
                          نسخه نهایی تحویلی
                        </h3>
                      </div>

                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                        نسخه اصلی
                      </span>
                    </div>

                    <p className="mb-4 text-sm leading-7 text-[var(--color-muted)]">
                      این آخرین نسخه نهایی تأییدشده پروژه شماست.
                    </p>

                    <a
                      href={project.final_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center rounded-xl bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                    >
                      مشاهده نسخه نهایی تحویلی
                    </a>
                  </div>
                )}

                {/* تاریخ تحویل */}
                {(() => {
                  const completedEvent = [...(project.history || [])]
                    .reverse()
                    .find((event) => event.event_type === "project_completed");

                  const completedDate = completedEvent?.timestamp
                    ? new Date(completedEvent.timestamp)
                    : null;

                  return completedDate &&
                    !Number.isNaN(completedDate.getTime()) ? (
                    <div className="mt-5 flex items-center gap-2 border-t border-[var(--color-border)] pt-5">
                      <span className="text-[var(--color-muted)]">📅</span>
                      <p className="text-sm text-[var(--color-muted)]">
                        تاریخ تحویل:{" "}
                        <strong className="text-[var(--color-primary)]">
                          {completedDate.toLocaleDateString("fa-IR")}
                        </strong>
                      </p>
                    </div>
                  ) : null;
                })()}
              </section>
            )}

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
            <ProjectSubmittedFiles files={project.customer_files || []} />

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
