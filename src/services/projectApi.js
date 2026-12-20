
const API_BASE_URL = import.meta.env.VITE_WP_API_URL;

if (!API_BASE_URL) {
  console.error("VITE_WP_API_URL is not configured.");
}

async function projectApiRequest(endpoint, options = {}) {
  if (!API_BASE_URL) {
    throw new Error("آدرس API تنظیم نشده است.");
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...options.headers,
    },
  });

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error("پاسخ معتبری از سرور دریافت نشد.");
  }

  if (!response.ok) {
    throw new Error(
      result?.message || "در ارتباط با سرور مشکلی پیش آمد."
    );
  }

  return result;
}

// ثبت درخواست پروژه
export function createProjectRequest(projectData) {
  return projectApiRequest("/projects", {
    method: "POST",
    body: JSON.stringify(projectData),
  });
}

// دریافت اطلاعات پروژه
export function lookupProject(trackingToken) {
  return projectApiRequest("/projects/lookup", {
    method: "POST",
    body: JSON.stringify({
      tracking_token: trackingToken,
    }),
  });
}

// دریافت اعلان‌های مشتری
export function getProjectNotifications(trackingToken) {
  return projectApiRequest("/projects/notifications", {
    method: "POST",
    body: JSON.stringify({
      tracking_token: trackingToken,
    }),
  });
}

// علامت‌گذاری اعلان به‌عنوان خوانده‌شده
export function markProjectNotificationAsRead({
  trackingToken,
  notificationId,
}) {
  return projectApiRequest("/projects/notifications/read", {
    method: "POST",
    body: JSON.stringify({
      tracking_token: trackingToken,
      notification_id: notificationId,
    }),
  });
}

// ارسال فایل توسط مشتری
export async function uploadProjectFile({
  trackingToken,
  fileType,
  file,
}) {
  if (!API_BASE_URL) {
    throw new Error("آدرس API تنظیم نشده است.");
  }

  const formData = new FormData();

  formData.append("tracking_token", trackingToken);
  formData.append("file_type", fileType);
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/projects/upload`, {
    method: "POST",
    headers: {
      Accept: "application/json",
    },
    body: formData,
  });

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error("پاسخ معتبری از سرور دریافت نشد.");
  }

  if (!response.ok) {
    throw new Error(
      result?.message || "ارسال فایل با مشکل مواجه شد."
    );
  }

  return result;
}
