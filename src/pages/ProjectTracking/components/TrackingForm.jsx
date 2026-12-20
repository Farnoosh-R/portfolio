
import { LuSearch } from "react-icons/lu";

const TrackingForm = ({
  token,
  setToken,
  onSubmit,
  isLoading,
}) => {
  const handleTokenChange = (e) => {
    const value = e.target.value
      .replace(/[۰-۹]/g, (digit) =>
        String(digit.charCodeAt(0) - 1776)
      )
      .replace(/[٠-٩]/g, (digit) =>
        String(digit.charCodeAt(0) - 1632)
      );

    setToken(value);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="tracking-token"
          className="mb-2 block text-sm font-medium text-[var(--color-primary)]"
        >
          کد اختصاصی پیگیری
        </label>

        <input
          id="tracking-token"
          type="text"
          dir="ltr"
          value={token}
          onChange={handleTokenChange}
          maxLength={64}
          autoComplete="off"
          placeholder="کد پیگیری خود را وارد کنید"
          className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-left text-sm text-[var(--color-primary)] outline-none transition placeholder:text-[var(--color-muted)] focus:border-[var(--color-glow)]"
        />
      </div>

      <button
        type="submit"
        disabled={isLoading || !token.trim()}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--color-glow)] px-6 py-4 text-sm font-bold text-[var(--color-primary)] transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <LuSearch size={18} />
        {isLoading ? "در حال بررسی..." : "پیگیری پروژه"}
      </button>
    </form>
  );
};

export default TrackingForm;
