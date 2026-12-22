import { useEffect, useState } from "react";

import BlogCard from "../../../components/ui/blog/BlogCard";
import BlogCategories from "../../../components/ui/blog/BlogCategories";
import { getArticleCategories, getArticles } from "../../../services/blogApi";
import { Helmet } from "react-helmet-async";

const Blog = () => {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadData() {
      setLoading(true);
      setError("");

      try {
        const [articleData, categoryData] = await Promise.all([
          getArticles(1, selectedCategory),
          getArticleCategories(),
        ]);

        if (active) {
          setArticles(articleData);
          setCategories(categoryData);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      active = false;
    };
  }, [selectedCategory]);

  return (
    <main className="page mb-20">
      <Helmet>
        <title>مجله طراحی سایت و آموزش وب | استودیو فر</title>

        <meta
          name="description"
          content="در مجله استودیو فر با طراحی سایت شخصی، شرکتی و فروشگاهی، توسعه وب، هزینه طراحی سایت و نکات مهم سفارش پروژه آشنا شوید."
        />

        <link rel="canonical" href="https://studiofar.ir/blog" />

        <meta
          property="og:title"
          content="مجله استودیو فر | مقالات طراحی سایت"
        />
        <meta
          property="og:description"
          content="آموزش‌ها و راهنماهای کاربردی طراحی سایت، توسعه وب و سفارش پروژه."
        />
        <meta property="og:url" content="https://studiofar.ir/blog" />
      </Helmet>
      <div className="app-container mx-auto px-5">
        <header className="mb-12 text-center">
          <div className="flex flex-col items-center">
            <div className="tracking-[16px] text-[var(--color-primary)]/40">
              BLOG
            </div>
            <div className="flex gap-1">
              <h2>مجله</h2>
              <h2 className="text-[var(--color-glow)]">استودیو فر</h2>
            </div>
          </div>

          <p className="mx-auto max-w-2xl text-sm leading-8 text-[var(--color-muted)]">
            راهنماها، آموزش‌ها و مطالب کاربردی برای انتخاب، سفارش و توسعه
            وب‌سایت حرفه‌ای
          </p>
        </header>

        <div className="mb-12">
          <BlogCategories
            categories={categories}
            selectedCategory={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </div>

        {loading ? (
          <p className="py-16 text-center text-[var(--color-muted)]">
            در حال دریافت مقالات...
          </p>
        ) : error ? (
          <p className="py-16 text-center text-red-500">{error}</p>
        ) : articles.length ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {articles.map((article) => (
              <BlogCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-[var(--color-muted)]">
            مقاله‌ای در این دسته‌بندی منتشر نشده است.
          </p>
        )}
      </div>
    </main>
  );
};

export default Blog;
