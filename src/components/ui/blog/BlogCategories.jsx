
const BlogCategories = ({
  categories,
  selectedCategory,
  onSelect,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">

      <button
        onClick={() => onSelect(null)}
        className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition cursor-pointer ${
          selectedCategory === null
            ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-glow)]"
            : "border-[var(--color-border)] text-[var(--color-primary)] hover:bg-[var(--color-background)]"
        }`}
      >
        همه مقالات
      </button>

      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category.id)}
          className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition cursor-pointer ${
            selectedCategory === category.id
              ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-glow)]"
              : "border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-background)]"
          }`}
        >
          {category.name}
        </button>
      ))}

    </div>
  );
};

export default BlogCategories;
