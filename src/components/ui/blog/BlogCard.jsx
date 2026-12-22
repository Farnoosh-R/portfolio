
import { Link } from "react-router-dom";
import { IoCalendarOutline, IoArrowBack } from "react-icons/io5";

const BlogCard = ({ article }) => {
  const image =
    article?._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  const category =
    article?._embedded?.["wp:term"]?.[0]?.[0]?.name;

  const excerpt = article?.excerpt?.rendered
    ?.replace(/<[^>]*>/g, "")
    .trim();

  const date = article?.date
    ? new Date(article.date).toLocaleDateString("fa-IR")
    : "";

  return (
    <article className="group overflow-hidden rounded-4xl border border-[var(--color-border)] bg-[var(--color-surface)] transition duration-300 hover:-translate-y-1 hover:shadow-xl">

      <Link to={`/blog/${article.slug}`} className="block overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={article.title?.rendered?.replace(/<[^>]*>/g, "")}
            className="h-40 w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-56 items-center justify-center bg-[var(--color-background)]">
            تصویر مقاله
          </div>
        )}
      </Link>

      <div className="p-5">

        {category && (
          <span className="mb-3 inline-block text-xs font-semibold text-[var(--color-glow)]">
            {category}
          </span>
        )}

        <Link to={`/blog/${article.slug}`}>
          <h2
            className="mb-3 line-clamp-2 text-lg font-bold leading-8 text-[var(--color-primary)] transition group-hover:text-[var(--color-glow)]"
            dangerouslySetInnerHTML={{
              __html: article.title.rendered,
            }}
          />
        </Link>

        <p className="mb-5 line-clamp-1 text-sm leading-7 text-[var(--color-muted)]">
          {excerpt}
        </p>

        <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-4">

          <span className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
            <IoCalendarOutline />
            {date}
          </span>

          <Link
            to={`/blog/${article.slug}`}
            className="flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] transition hover:text-[var(--color-glow)]"
          >
            مطالعه مقاله
            <IoArrowBack />
          </Link>

        </div>
      </div>
    </article>
  );
};

export default BlogCard;
