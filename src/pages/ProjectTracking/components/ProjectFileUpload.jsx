
import { useEffect, useRef, useState } from "react";

import {
  FaUpload,
  FaFileAlt,
  FaCheck,
  FaExclamationCircle,
  FaSpinner,
} from "react-icons/fa";

import { uploadProjectFile } from "../../../services/projectApi";

const fileOptions = [
  {
    value: "contract",
    title: "قرارداد امضاشده",
    description: "نسخه امضاشده قرارداد را ارسال کن.",
    icon: FaFileAlt,
  },
  {
    value: "first_payment",
    title: "رسید پرداخت اول",
    description: "رسید پرداخت مرحله اول (۲۰٪).",
    icon: FaFileAlt,
  },
  {
    value: "second_payment",
    title: "رسید پرداخت دوم",
    description: "رسید پرداخت مرحله دوم (۲۰٪).",
    icon: FaFileAlt,
  },
  {
    value: "final_payment",
    title: "رسید پرداخت نهایی",
    description: "رسید پرداخت مرحله نهایی (۶۰٪).",
    icon: FaFileAlt,
  },
];

const allowedTypesByStatus = {
  awaiting_contract: ["contract"],
  awaiting_first_payment: ["first_payment"],
  awaiting_second_payment: ["second_payment"],
  awaiting_final_payment: ["final_payment"],
};

const MAX_FILE_SIZE = 20 * 1024 * 1024;

const allowedExtensions = ["pdf", "jpg", "jpeg", "png", "webp"];

const ProjectFileUpload = ({
  trackingToken,
  onUploaded,
  projectStatus,
}) => {
  const [selectedType, setSelectedType] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState(null);

  const fileInputRef = useRef(null);
  const uploadingRef = useRef(false);

  const availableFileOptions = fileOptions.filter((option) =>
    (allowedTypesByStatus[projectStatus] || []).includes(option.value)
  );

  // هماهنگ‌سازی نوع فایل با وضعیت پروژه
  useEffect(() => {
    const allowedTypes =
      allowedTypesByStatus[projectStatus] || [];

    setSelectedType(allowedTypes[0] || "");
    setSelectedFile(null);
    setMessage(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [projectStatus]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    setMessage(null);
    setSelectedFile(null);

    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      setMessage({
        type: "error",
        text: "فرمت فایل مجاز نیست. فقط PDF، JPG، PNG و WEBP پذیرفته می‌شوند.",
      });

      e.target.value = "";
      return;
    }

    if (file.size === 0) {
      setMessage({
        type: "error",
        text: "فایل انتخاب‌شده خالی است.",
      });

      e.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setMessage({
        type: "error",
        text: "حجم فایل نباید بیشتر از ۲۰ مگابایت باشد.",
      });

      e.target.value = "";
      return;
    }

    setSelectedFile(file);
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (uploadingRef.current) return;

    if (!trackingToken) {
      setMessage({
        type: "error",
        text: "کد پیگیری پروژه در دسترس نیست.",
      });
      return;
    }

    if (!selectedFile) {
      setMessage({
        type: "error",
        text: "ابتدا یک فایل انتخاب کن.",
      });
      return;
    }

    if (
      !availableFileOptions.some(
        (option) => option.value === selectedType
      )
    ) {
      setMessage({
        type: "error",
        text: "نوع فایل با مرحله فعلی پروژه مطابقت ندارد.",
      });
      return;
    }

    uploadingRef.current = true;
    setIsUploading(true);
    setMessage(null);

    try {
      const result = await uploadProjectFile({
        trackingToken,
        fileType: selectedType,
        file: selectedFile,
      });

      if (result?.success === false) {
        throw new Error(
          result.message || "ارسال فایل با مشکل مواجه شد."
        );
      }

      setMessage({
        type: "success",
        text: result.message || "فایل با موفقیت ارسال شد.",
      });

      setSelectedFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      await onUploaded?.();

    } catch (error) {
      setMessage({
        type: "error",
        text: error.message || "ارسال فایل انجام نشد.",
      });
    } finally {
      uploadingRef.current = false;
      setIsUploading(false);
    }
  };

  return (
    <section className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm md:p-8">

      <div className="mb-7">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-glow)]/15 text-[var(--color-primary)]">
          <FaUpload size={23} />
        </div>

        <h2 className="mb-2 text-lg font-bold text-[var(--color-primary)]">
          ارسال مدارک و رسید پرداخت
        </h2>

        <p className="text-sm leading-7 text-[var(--color-muted)]">
          قرارداد امضاشده یا رسید پرداخت مربوط به پروژه‌ات را
          از این بخش برای من ارسال کن.
        </p>
      </div>

      {availableFileOptions.length === 0 ? (
        <div className="rounded-xl bg-[var(--color-background)] p-5 text-center">
          <p className="text-sm leading-7 text-[var(--color-muted)]">
            در مرحله فعلی پروژه نیازی به ارسال قرارداد یا رسید پرداخت نیست.
            پس از تغییر وضعیت پروژه، در صورت نیاز این بخش فعال خواهد شد.
          </p>
        </div>
      ) : (
        <form onSubmit={handleUpload} className="space-y-5">

          <div>
            <label className="mb-3 block text-sm font-medium text-[var(--color-primary)]">
              نوع فایل ارسالی
            </label>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {availableFileOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = selectedType === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setSelectedType(option.value);
                      setMessage(null);
                    }}
                    disabled={isUploading}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-right transition disabled:cursor-not-allowed disabled:opacity-60 ${
                      isSelected
                        ? "border-[var(--color-glow)] bg-[var(--color-glow)]/10"
                        : "border-[var(--color-border)] bg-[var(--color-background)] hover:border-[var(--color-glow)]"
                    }`}
                  >
                    <div className="rounded-lg bg-[var(--color-surface)] p-2 text-[var(--color-primary)]">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[var(--color-primary)]">
                        {option.title}
                      </p>

                      <p className="mt-1 text-xs leading-6 text-[var(--color-muted)]">
                        {option.description}
                      </p>
                    </div>

                    {isSelected && (
                      <FaCheck
                        size={18}
                        className="shrink-0 text-[var(--color-primary)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-[var(--color-primary)]">
              انتخاب فایل
            </label>

            <label
              className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--color-border)] bg-[var(--color-background)] px-5 py-8 text-center transition hover:border-[var(--color-glow)] ${
                isUploading ? "pointer-events-none opacity-60" : ""
              }`}
            >
              <FaUpload
                size={28}
                className="mb-3 text-[var(--color-primary)]"
              />

              <span className="text-sm font-semibold text-[var(--color-primary)]">
                برای انتخاب فایل کلیک کن
              </span>

              <span className="mt-2 text-xs text-[var(--color-muted)]">
                PDF، JPG، PNG یا WEBP
              </span>

              <span className="mt-1 text-xs text-[var(--color-muted)]">
                حداکثر حجم: ۲۰ مگابایت
              </span>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                onChange={handleFileChange}
                disabled={isUploading}
                className="hidden"
              />
            </label>

            {selectedFile && (
              <div className="mt-3 flex items-center gap-3 rounded-xl bg-[var(--color-glow)]/10 p-4">
                <FaFileAlt
                  size={22}
                  className="shrink-0 text-[var(--color-primary)]"
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-[var(--color-primary)]">
                    {selectedFile.name}
                  </p>

                  <p className="mt-1 text-xs text-[var(--color-muted)]">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} مگابایت
                  </p>
                </div>

                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => {
                    setSelectedFile(null);

                    if (fileInputRef.current) {
                      fileInputRef.current.value = "";
                    }
                  }}
                  className="text-xs text-[var(--color-muted)] transition hover:text-red-500 disabled:opacity-50"
                >
                  حذف
                </button>
              </div>
            )}
          </div>

          {message && (
            <div
              className={`flex items-start gap-3 rounded-xl p-4 ${
                message.type === "success"
                  ? "bg-[var(--color-glow)]/10"
                  : "border border-red-200 bg-red-50"
              }`}
            >
              {message.type === "success" ? (
                <FaCheck
                  size={19}
                  className="mt-0.5 shrink-0 text-[var(--color-primary)]"
                />
              ) : (
                <FaExclamationCircle
                  size={19}
                  className="mt-0.5 shrink-0 text-red-500"
                />
              )}

              <p
                className={`text-sm leading-7 ${
                  message.type === "success"
                    ? "text-[var(--color-primary)]"
                    : "text-red-600"
                }`}
              >
                {message.text}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={isUploading || !selectedFile}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--color-glow)] px-6 py-4 text-sm font-bold text-[var(--color-primary)] transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isUploading ? (
              <>
                <FaSpinner size={19} className="animate-spin" />
                در حال ارسال فایل...
              </>
            ) : (
              <>
                <FaUpload size={19} />
                ارسال فایل
              </>
            )}
          </button>

        </form>
      )}
    </section>
  );
};

export default ProjectFileUpload;
