import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {  IoArrowBack } from "react-icons/io5";

import { HiOutlineCalendar, HiOutlineTag, HiOutlineUser } from "react-icons/hi";

import { FaTelegramPlane, FaLinkedinIn, FaInstagram } from "react-icons/fa";

import { getArticleBySlug, getArticles } from "../../services/blogApi";
import BlogCard from "../../components/ui/blog/BlogCard";
import Button from "../../components/shared/Button";
import lamp from "./assets/images/lamp.jpg";
import sentence from "./assets/images/sentence.png";
import { Helmet } from "react-helmet-async";

const stripHtml = (html = "") => {
  const element = document.createElement("div");
  element.innerHTML = html;
  return element.textContent || element.innerText || "";
};

const toJalali = (date) => {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
};

const BlogDetails = () => {
  const { slug } = useParams();

  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadArticle() {
      setLoading(true);
      setError("");
      setArticle(null);
      setRelatedArticles([]);

      try {
        const data = await getArticleBySlug(slug);

        if (!active) return;

        if (!data) {
          setError("مقاله موردنظر پیدا نشد.");
          return;
        }

        setArticle(data);

        const categoryIds = data.sf_article_category || [];

        if (categoryIds.length > 0) {
          const related = await getArticles(1, categoryIds[0]);

          if (active) {
            setRelatedArticles(
              related.filter((item) => item.id !== data.id).slice(0, 3),
            );
          }
        }
      } catch (err) {
        if (active) {
          setError(err.message || "دریافت مقاله با مشکل مواجه شد.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadArticle();

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <main className="app-container mx-auto px-5 py-24 text-center">
        <p className="text-[var(--color-muted)]">در حال دریافت مقاله...</p>
      </main>
    );
  }

  if (error || !article) {
    return (
      <main className="app-container mx-auto px-5 py-24 text-center">
        <h3 className="mb-5 text-2xl font-bold text-[var(--color-primary)]">
          {error || "مقاله پیدا نشد"}
        </h3>

        <Link
          to="/blog"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white"
        >
          بازگشت به مجله
          <IoArrowBack />
        </Link>
      </main>
    );
  }

  const title = stripHtml(article.title?.rendered);

  const image = article._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  const category =
    article._embedded?.["wp:term"]?.[0]?.[0]?.name || "بدون دسته‌بندی";

  const author = article._embedded?.author?.[0]?.name || "استودیو فار";

  const date = article.date ? toJalali(article.date) : "تاریخ نامشخص";

  const excerpt = article.excerpt?.rendered || "";

  const articleUrl = `${window.location.origin}/blog/${article.slug}`;

  const shareText = encodeURIComponent(title);
  const shareUrl = encodeURIComponent(articleUrl);

  // SEO
  const articleTitle = title;

  const articleDescription = stripHtml(excerpt).slice(0, 155);

  const articleImage = image;

  const canonicalUrl = `https://studiofar.ir/blog/${article.slug}`;

  return (
    <main className="page mb-20">
      <Helmet>
        <title>{articleTitle} | مجله استودیو فر</title>

        <meta name="description" content={articleDescription} />

        <link rel="canonical" href={articleUrl} />

        <meta property="og:type" content="article" />
        <meta property="og:title" content={articleTitle} />
        <meta property="og:description" content={articleDescription} />
        <meta property="og:url" content={articleUrl} />

        {articleImage && <meta property="og:image" content={articleImage} />}
      </Helmet>
      <div className="app-container mx-auto px-5">
        {/* Article Header */}
        <section className="mb-12 grid grid-cols-1 items-center gap-10 border-b border-[var(--color-border)] pb-10 md:grid-cols-2 md:gap-12">
          {/* Article Information */}
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl font-extrabold leading-[1.9] text-[var(--color-primary)] md:text-3xl">
              {title}
            </h2>

            {/* Date */}
            <div className="flex items-center gap-2 text-sm text-[var(--color-muted)]">
              <HiOutlineCalendar
                size={19}
                className="shrink-0 text-[var(--color-glow)]"
              />
              <span>{date}</span>
            </div>

            {/* Category and Author */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[var(--color-muted)]">
              <div className="flex items-center gap-2">
                <HiOutlineTag
                  size={19}
                  className="shrink-0 text-[var(--color-glow)]"
                />
                <span>دسته‌بندی:</span>
                <span className="font-semibold text-[var(--color-primary)]">
                  {category}
                </span>
              </div>

              <span className="text-[var(--color-border)]">|</span>

              <div className="flex items-center gap-2">
                <HiOutlineUser
                  size={19}
                  className="shrink-0 text-[var(--color-glow)]"
                />
                <span>نویسنده:</span>
                <span className="font-semibold text-[var(--color-primary)]">
                  {author}
                </span>
              </div>
            </div>

            {/* Excerpt */}
            {excerpt && (
              <div
                className="text-sm font-semibold leading-9 text-[var(--color-primary)] [&_p]:mb-0"
                dangerouslySetInnerHTML={{
                  __html: excerpt,
                }}
              />
            )}

            {/* Actions */}
            <div className="mt-3 flex flex-wrap items-center gap-5">
              <Button to="/blog" variant="primary">
                مشاهده همه مقالات
              </Button>

              {/* Social Links */}
              <div className="flex items-center gap-4 text-lg text-[var(--color-glow)]">
                <a
                  href={`https://t.me/share/url?url=${shareUrl}&text=${shareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="اشتراک‌گذاری در تلگرام"
                  className="transition hover:-translate-y-1"
                >
                  <FaTelegramPlane />
                </a>

                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="اشتراک‌گذاری در لینکدین"
                  className="transition hover:-translate-y-1"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="اینستاگرام"
                  className="transition hover:-translate-y-1"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div>
            {image ? (
              <div className="mx-auto h-[280px] overflow-hidden rounded-3xl shadow-xl sm:h-[350px] md:h-[400px]">
                <img
                  src={image}
                  alt={title}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex h-[280px] items-center justify-center rounded-3xl bg-[var(--color-background)] text-sm text-[var(--color-muted)] md:h-[400px]">
                تصویر شاخص مقاله ثبت نشده است.
              </div>
            )}
          </div>
        </section>

        {/* Full Article Content */}
        <article
          className="
            mx-auto max-w-5xl
            text-sm leading-9 text-[var(--color-primary)]
            [&_p]:mb-6
            [&_h2]:mb-5 [&_h2]:mt-12
            [&_h2]:text-xl [&_h2]:font-extrabold
            [&_h2]:leading-[2]
            [&_h3]:mb-4 [&_h3]:mt-9
            [&_h3]:text-lg [&_h3]:font-bold
            [&_ul]:mb-6 [&_ul]:list-disc
            [&_ul]:space-y-2 [&_ul]:pr-7
            [&_ol]:mb-6 [&_ol]:list-decimal
            [&_ol]:space-y-2 [&_ol]:pr-7
            [&_li]:leading-8
            [&_a]:font-semibold [&_a]:text-[var(--color-glow)]
            [&_a]:underline [&_a]:underline-offset-4
            [&_img]:mx-auto [&_img]:my-8
            [&_img]:h-auto [&_img]:max-w-full
            [&_img]:rounded-2xl
            [&_blockquote]:my-8
            [&_blockquote]:rounded-xl
            [&_blockquote]:border-r-4
            [&_blockquote]:border-[var(--color-glow)]
            [&_blockquote]:bg-[var(--color-background)]
            [&_blockquote]:px-5 [&_blockquote]:py-4
            [&_blockquote]:text-[var(--color-muted)]
            [&_strong]:font-bold
          "
          dangerouslySetInnerHTML={{
            __html: article.content?.rendered || "",
          }}
        />

        {/* CTA */}
        <section className="mx-auto mt-16 max-w-4xl rounded-3xl bg-white p-7 text-center text-[var(--color-primary)] md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 place-items-center-safe">
            <div className="col-span-2 flex flex-col items-center mb-2">
              <h2 className="mb-4 text-xl font-bold md:text-2xl">
                به فکر راه‌اندازی وب‌سایت خودت هستی؟
              </h2>

              <p className="mb-6 text-sm leading-8 text-[var(--color-primary)]/50">
                برای طراحی و پیاده‌سازی وب‌سایت متناسب با نیازت، درخواست
                پروژه‌ات رو ثبت کن.
              </p>

              <Button to="/start-project" variant="glow">
                ثبت درخواست پروژه
                <IoArrowBack  />
              </Button>
            </div>
            <div className="col-span-1 flex flex-col items-center ">
              <img
                src={lamp}
                className="w-40 rounded-full border-2 border-[var(--color-primary)]/20 p-1"
                alt=""
              />
              <img src={sentence} className="w-50" alt="" />
            </div>
          </div>
        </section>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-20">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[var(--color-primary)] md:text-2xl">
                مقالات مرتبط
              </h2>

              <Link
                to="/blog"
                className="flex items-center gap-2 text-sm font-semibold text-[var(--color-glow)]"
              >
                همه مقالات
                <IoArrowBack />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((item) => (
                <BlogCard key={item.id} article={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default BlogDetails;
