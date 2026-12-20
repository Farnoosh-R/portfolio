
import { useRef, useState } from "react";
import { LuSend, LuCopy, LuCheck } from "react-icons/lu";
import { createProjectRequest } from "../../../services/projectApi";
import { Link } from "react-router-dom";

const ProjectRequestForm = ({ plan }) => {
  const isSpecialPlan =
    plan.id === "custom" || plan.id === "consultation";

  const submittingRef = useRef(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    description: "",
    website: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [copyError, setCopyError] = useState("");
  const [successData, setSuccessData] = useState(null);
  const [storageWarning, setStorageWarning] = useState("");
  const [copied, setCopied] = useState(false);

  // Convert Persian and Arabic digits to English digits.
  const normalizeDigits = (value) => {
    return value
      .replace(/[۰-۹]/g, (digit) =>
        String(digit.charCodeAt(0) - 1776)
      )
      .replace(/[٠-٩]/g, (digit) =>
        String(digit.charCodeAt(0) - 1632)
      );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSubmitError("");
  };

  const validateForm = () => {
    const newErrors = {};

    const fullName = formData.fullName.trim();
    const phone = normalizeDigits(formData.phone).trim();
    const email = formData.email.trim();
    const description = formData.description.trim();

    if (!fullName) {
      newErrors.fullName = "لطفاً نام و نام خانوادگی را وارد کنید.";
    } else if (fullName.length > 120) {
      newErrors.fullName = "نام و نام خانوادگی نباید بیشتر از ۱۲۰ کاراکتر باشد.";
    }

    if (!/^09\d{9}$/.test(phone)) {
      newErrors.phone = "شماره موبایل باید با 09 شروع شده و 11 رقم باشد.";
    }

    if (
      email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      newErrors.email = "فرمت ایمیل صحیح نیست.";
    }

    if (!description) {
      newErrors.description = "لطفاً توضیحات پروژه را وارد کنید.";
    } else if (description.length > 10000) {
      newErrors.description = "توضیحات پروژه نباید بیشتر از ۱۰۰۰۰ کاراکتر باشد.";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent duplicate submissions.
    if (submittingRef.current) return;

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitError("");
    setStorageWarning("");

    try {
      const result = await createProjectRequest({
        customer_name: formData.fullName.trim(),
        customer_phone: normalizeDigits(formData.phone).trim(),
        customer_email: formData.email.trim(),
        project_type: plan.id,
        project_description: formData.description.trim(),
        website: formData.website,
      });

      // The backend returns project information inside data.
      const project = result?.data;

      if (
        !result?.success ||
        !project?.project_id ||
        !project?.tracking_token
      ) {
        throw new Error(
          "پاسخ سرور معتبر نیست. لطفاً وضعیت درخواست را قبل از ارسال مجدد بررسی کنید."
        );
      }

      const projectData = {
        project_id: project.project_id,
        tracking_token: project.tracking_token,
        created_at: new Date().toISOString(),
      };

      // Saving locally is optional and must not affect API success.
      try {
        const storedData = localStorage.getItem("studiofar_projects");

        const savedProjects = storedData
          ? JSON.parse(storedData)
          : [];

        if (!Array.isArray(savedProjects)) {
          throw new Error("Invalid local project data.");
        }

        localStorage.setItem(
          "studiofar_projects",
          JSON.stringify([projectData, ...savedProjects])
        );

      } catch {
        setStorageWarning(
          "درخواستت با موفقیت ثبت شده، اما ذخیره اطلاعات در مرورگر انجام نشد. حتماً کد پیگیری را در جای امنی نگه دار."
        );
      }

      setSuccessData(projectData);

    } catch (error) {
      setSubmitError(
        error.message ||
          "در ثبت درخواست مشکلی پیش آمد. لطفاً دوباره تلاش کنید."
      );

    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleCopyToken = async () => {
    if (!successData?.tracking_token) return;

    setCopyError("");

    try {
      await navigator.clipboard.writeText(
        successData.tracking_token
      );

      setCopied(true);

      setTimeout(() => setCopied(false), 2000);

    } catch {
      setCopyError(
        "کپی کد پیگیری انجام نشد. لطفاً آن را به‌صورت دستی کپی کنید."
      );
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-primary)] outline-none transition placeholder:text-[var(--color-muted)] focus:border-[var(--color-glow)]";

  const errorClass = "mt-2 text-xs text-red-500";

  if (successData) {
    return (
      <section className="mt-8 rounded-3xl bg-[var(--color-surface)] p-6 shadow-sm md:p-8">
        <div className="mx-auto max-w-xl text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-glow)]/15 text-[var(--color-primary)]">
            <LuCheck size={30} />
          </div>

          <h2 className="mb-3 text-xl font-bold text-[var(--color-primary)]">
            درخواستت با موفقیت ثبت شد!
          </h2>

          <p className="mb-7 text-sm leading-7 text-[var(--color-muted)]">
            درخواست پروژه‌ات ثبت شد. بعد از بررسی اطلاعات،
            برای ادامه مراحل باهات تماس می‌گیرم.
          </p>

          {storageWarning && (
            <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-right">
              <p className="text-sm leading-6 text-amber-800">
                {storageWarning}
              </p>
            </div>
          )}

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)] p-5">

            <p className="mb-2 text-sm text-[var(--color-muted)]">
              شماره پروژه
            </p>

            <p className="mb-5 text-2xl font-bold text-[var(--color-primary)]">
              {successData.project_id}
            </p>

            <p className="mb-2 text-sm text-[var(--color-muted)]">
              کد اختصاصی پیگیری
            </p>

            <div className="flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">

              <code
                dir="ltr"
                className="flex-1 break-all text-xs text-[var(--color-primary)]"
              >
                {successData.tracking_token}
              </code>

              <button
                type="button"
                onClick={handleCopyToken}
                className="shrink-0 rounded-lg bg-[var(--color-glow)] p-2 text-[var(--color-primary)] transition hover:opacity-80"
                aria-label="کپی کد پیگیری"
              >
                {copied ? (
                  <LuCheck size={18} />
                ) : (
                  <LuCopy size={18} />
                )}
              </button>

            </div>

            {copyError && (
              <p className="mt-2 text-right text-xs text-red-500">
                {copyError}
              </p>
            )}

            <p className="mt-4 text-xs leading-6 text-[var(--color-muted)]">
              این کد برای مشاهده وضعیت پروژه ضروری است.
              آن را در جای امنی ذخیره کن و در اختیار دیگران قرار نده.
            </p>

          </div>

          <Link
             to="/track-project"
            className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-[var(--color-glow)] px-6 py-4 text-sm font-bold text-[var(--color-primary)] transition hover:opacity-80"
          >
            مشاهده وضعیت پروژه
          </Link>

        </div>
      </section>
    );
  }

  return (
    <section className="mt-8 rounded-3xl bg-[var(--color-surface)] p-6 shadow-sm md:p-8">

      <div className="mb-7">
        <h2 className="mb-3 text-xl font-bold text-[var(--color-primary)]">
          ثبت درخواست پروژه
        </h2>

        <p className="text-sm leading-7 text-[var(--color-muted)]">
          اطلاعات زیر رو وارد کن تا درخواستت رو بررسی کنم و برای
          ادامه مراحل باهات تماس بگیرم.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--color-primary)]">
            نام و نام خانوادگی
            <span className="text-red-500"> *</span>
          </label>

          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="نام و نام خانوادگی"
            maxLength={120}
            className={inputClass}
          />

          {errors.fullName && (
            <p className={errorClass}>{errors.fullName}</p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--color-primary)]">
              شماره موبایل
              <span className="text-red-500"> *</span>
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="09123456789"
              maxLength={11}
              dir="ltr"
              className={inputClass}
            />

            {errors.phone && (
              <p className={errorClass}>{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[var(--color-primary)]">
              ایمیل
              <span className="mr-1 text-xs text-[var(--color-muted)]">
                (اختیاری)
              </span>
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              dir="ltr"
              className={inputClass}
            />

            {errors.email && (
              <p className={errorClass}>{errors.email}</p>
            )}
          </div>

        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-[var(--color-primary)]">
            {isSpecialPlan
              ? "توضیحات و نیازمندی‌های پروژه"
              : "امکانات یا نیازمندی‌های اضافه"}

            <span className="text-red-500"> *</span>
          </label>

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={5}
            maxLength={10000}
            placeholder={
              isSpecialPlan
                ? "ایده یا نیازت رو با جزئیات برام توضیح بده..."
                : "اگر امکانات یا درخواست اضافه‌ای داری، اینجا توضیح بده..."
            }
            className={`${inputClass} resize-y`}
          />

          {errors.description && (
            <p className={errorClass}>{errors.description}</p>
          )}
        </div>

        {!isSpecialPlan && (
          <div className="rounded-xl bg-[var(--color-glow)]/10 p-4">
            <p className="text-xs leading-7 text-[var(--color-primary)]">
              در صورت درخواست امکانات خارج از موارد ذکرشده،
              هزینه و زمان تحویل پروژه پس از بررسی نیازمندی‌ها
              قابل تغییر خواهد بود و پیش از شروع پروژه به شما
              اطلاع داده می‌شود.
            </p>
          </div>
        )}

        {/* Honeypot field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>

          <input
            id="website"
            type="text"
            name="website"
            value={formData.website}
            onChange={handleChange}
            tabIndex="-1"
            autoComplete="off"
          />
        </div>

        {submitError && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4">
            <p className="text-sm leading-6 text-red-600">
              {submitError}
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--color-glow)] px-6 py-4 text-sm font-bold text-[var(--color-primary)] transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LuSend size={18} />

          {isSubmitting
            ? "در حال ارسال..."
            : "ثبت درخواست پروژه"}
        </button>

        <p className="text-center text-xs leading-6 text-[var(--color-muted)]">
          ثبت درخواست به معنی تأیید نهایی پروژه یا شروع قرارداد نیست.
          پس از بررسی اطلاعات، برای هماهنگی با شما تماس می‌گیرم.
        </p>

      </form>
    </section>
  );
};

export default ProjectRequestForm;
