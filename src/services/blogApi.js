
const API_BASE_URL = "https://studiofar.ir/wp-json/wp/v2";

/**
 * درخواست عمومی به API مقالات
 */
async function blogRequest(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error("دریافت اطلاعات مقالات ناموفق بود.");
  }

  return response.json();
}

/**
 * دریافت مقالات منتشرشده
 */
export async function getArticles(page = 1, category = null) {
  const params = new URLSearchParams({
    per_page: "9",
    page: String(page),
    _embed: "true",
  });

  if (category) {
    params.set("sf_article_category", String(category));
  }

  return blogRequest(`/sf_article?${params.toString()}`);
}

/**
 * دریافت مقاله بر اساس اسلاگ
 */
export async function getArticleBySlug(slug) {
  const articles = await blogRequest(
    `/sf_article?slug=${encodeURIComponent(slug)}&_embed=true`
  );

  return articles[0] || null;
}

/**
 * دریافت دسته‌بندی‌ها
 */
export async function getArticleCategories() {
  return blogRequest("/sf_article_category?per_page=100");
}
