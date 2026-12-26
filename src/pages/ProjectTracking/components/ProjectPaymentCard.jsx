import { useState } from "react";
import {
  FaRegCopy,
  FaCreditCard,
  FaLandmark,
  FaRegCheckCircle,
} from "react-icons/fa";

const PAYMENT_STAGES = {
  awaiting_first_payment: {
    key: "first",
    percentage: 40,
    title: "پیش‌پرداخت مرحله اول",
    description: "پس از تأیید دمو، مبلغ ۴۰٪ قرارداد قابل پرداخت است.",
  },
  first_payment_revision_required: {
    key: "first",
    percentage: 40,
    title: "ارسال مجدد رسید پیش‌پرداخت",
    description: "رسید قبلی نیاز به اصلاح دارد. لطفاً رسید صحیح را ارسال کنید.",
  },
  awaiting_final_payment: {
    key: "final",
    percentage: 60,
    title: "تسویه نهایی پروژه",
    description: "پس از تأیید نسخه نهایی، مبلغ ۶۰٪ باقی‌مانده قابل پرداخت است.",
  },
  final_payment_revision_required: {
    key: "final",
    percentage: 60,
    title: "ارسال مجدد رسید تسویه نهایی",
    description: "رسید قبلی نیاز به اصلاح دارد. لطفاً رسید صحیح را ارسال کنید.",
  },
};

const formatToman = (value) =>
  `${new Intl.NumberFormat("fa-IR").format(Number(value) || 0)} تومان`;

const ProjectPaymentCard = ({
  projectStatus,
  paymentSummary,
  bankDetails,
}) => {
  const [copiedField, setCopiedField] = useState("");
  const stage = PAYMENT_STAGES[projectStatus];

  // کارت فقط در وضعیت‌های پرداخت یا اصلاح رسید نمایش داده می‌شود.
  if (!stage || !bankDetails || typeof bankDetails !== "object") {
    return null;
  }

  // حتی اگر مبلغ قرارداد هنوز در پنل مدیریت ثبت نشده باشد،
  // اطلاعات بانکی باید برای مشتری قابل مشاهده باشد.
  const installment = paymentSummary?.installments?.[stage.key];
  const totalAmount = Number(paymentSummary?.total_amount) || 0;
  const installmentAmount = Number(installment?.amount) || 0;
  const percentage = Number(installment?.percentage) || stage.percentage;

  const copyValue = async (value, field) => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(String(value));
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(""), 1800);
    } catch {
      setCopiedField("");
    }
  };

  const bankRows = [
    { label: "نام صاحب حساب", value: bankDetails.account_holder },
    { label: "بانک", value: bankDetails.bank_name },
    { label: "شماره کارت", value: bankDetails.card_number, copy: true },
    { label: "شماره شبا", value: bankDetails.iban, copy: true },
    { label: "شماره حساب", value: bankDetails.account_number, copy: true },
  ].filter((item) => item.value);

  if (!bankRows.length) return null;

  return (
    <section className="overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm">
      <div className="border-b border-[var(--color-border)] bg-[var(--color-glow)]/10 p-6 md:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[var(--color-glow)]/20 p-3 text-[var(--color-primary)]">
              <FaCreditCard size={22} />
            </div>

            <div>
              <h2 className="font-bold text-[var(--color-primary)]">
                {stage.title}
              </h2>
              <p className="mt-1 text-xs text-[var(--color-muted)]">
                {percentage}٪ مبلغ قرارداد
              </p>
            </div>
          </div>

          <span className="rounded-full bg-[var(--color-glow)]/20 px-3 py-1.5 text-xs font-semibold text-[var(--color-primary)]">
            {percentage}٪
          </span>
        </div>

        <p className="text-sm leading-7 text-[var(--color-muted)]">
          {stage.description}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <p className="mb-2 text-xs text-[var(--color-muted)]">
              مبلغ کل قرارداد
            </p>

            {totalAmount > 0 ? (
              <p className="text-lg font-bold text-[var(--color-primary)]">
                {formatToman(totalAmount)}
              </p>
            ) : (
              <p className="text-sm leading-6 text-[var(--color-muted)]">
                مبلغ قرارداد هنوز ثبت نشده است.
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-[var(--color-glow)]/40 bg-[var(--color-surface)] p-4">
            <p className="mb-2 text-xs text-[var(--color-muted)]">
              مبلغ قابل پرداخت این مرحله
            </p>

            {installmentAmount > 0 ? (
              <p className="text-xl font-extrabold text-[var(--color-primary)]">
                {formatToman(installmentAmount)}
              </p>
            ) : (
              <p className="text-sm leading-6 text-[var(--color-muted)]">
                مبلغ پس از ثبت مبلغ قرارداد محاسبه می‌شود.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8">
        <div className="mb-5 flex items-center gap-2">
          <FaLandmark
            className="text-[var(--color-primary)]"
            size={20}
          />
          <h3 className="font-bold text-[var(--color-primary)]">
            اطلاعات حساب بانکی استودیو فر
          </h3>
        </div>

        <div className="space-y-3">
          {bankRows.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-2 rounded-xl bg-[var(--color-background)] p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="mb-1 text-xs text-[var(--color-muted)]">
                  {item.label}
                </p>
                <p
                  className="break-all text-sm font-semibold text-[var(--color-primary)]"
                  dir="ltr"
                >
                  {item.value}
                </p>
              </div>

              {item.copy && (
                <button
                  type="button"
                  onClick={() => copyValue(item.value, item.label)}
                  disabled={!item.value}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--color-border)] px-3 py-2 text-xs font-medium text-[var(--color-primary)] transition hover:border-[var(--color-glow)] disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label={`کپی ${item.label}`}
                >
                  {copiedField === item.label ? (
                    <FaRegCheckCircle size={15} />
                  ) : (
                    <FaRegCopy size={15} />
                  )}
                  {copiedField === item.label ? "کپی شد" : "کپی"}
                </button>
              )}
            </div>
          ))}
        </div>

        <p className="mt-5 rounded-xl border border-[var(--color-border)] p-4 text-sm leading-7 text-[var(--color-muted)]">
          پس از واریز مبلغ، تصویر رسید پرداخت را از بخش «ارسال قرارداد و رسید
          پرداخت» در همین صفحه بارگذاری کنید. وضعیت رسید پس از بررسی در صفحه
          پیگیری به‌روزرسانی می‌شود.
        </p>
      </div>
    </section>
  );
};

export default ProjectPaymentCard;
