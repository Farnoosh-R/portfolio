
const API_BASE_URL = import.meta.env.VITE_WP_API_URL;

if (!API_BASE_URL) {
  console.error("VITE_WP_API_URL is not configured.");
}

/**
 * Build WordPress REST API URL using rest_route.
 */
function getProjectApiUrl(endpoint) {
  const baseUrl = API_BASE_URL.replace(/\/+$/, "");

  const route = `/studiofar/v1${endpoint}`;

  return `${baseUrl}/?rest_route=${encodeURIComponent(route)}`;
}

/**
 * Send request to Project REST API.
 */
async function projectApiRequest(endpoint, options = {}) {
  if (!API_BASE_URL) {
    throw new Error("آدرس API تنظیم نشده است.");
  }

  const isFormData = options.body instanceof FormData;

  const headers = {
    Accept: "application/json",
    ...(!isFormData && {
      "Content-Type": "application/json",
    }),
    ...options.headers,
  };

  const response = await fetch(getProjectApiUrl(endpoint), {
    ...options,
    headers,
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
export function uploadProjectFile({
  trackingToken,
  fileType,
  file,
}) {
  const formData = new FormData();

  formData.append("tracking_token", trackingToken);
  formData.append("file_type", fileType);
  formData.append("file", file);

  return projectApiRequest("/projects/upload", {
    method: "POST",
    body: formData,
  });
}


// تأیید دموی پروژه توسط مشتری
export function approveProjectDemo(trackingToken) {
  return projectApiRequest("/projects/demo/approve", {
    method: "POST",
    body: JSON.stringify({
      tracking_token: trackingToken,
    }),
  });
}

// درخواست اصلاح دمو توسط مشتری
export function requestProjectDemoRevision({
  trackingToken,
  message,
}) {
  return projectApiRequest("/projects/demo/revision", {
    method: "POST",
    body: JSON.stringify({
      tracking_token: trackingToken,
      message,
    }),
  });
}

export function approveFinalVersion(trackingToken) {
  return projectApiRequest("/projects/final/approve", {
    method: "POST",
    body: JSON.stringify({
      tracking_token: trackingToken,
    }),
  });
}

export function requestFinalRevision({
  trackingToken,
  message,
}) {
  return projectApiRequest("/projects/final/revision", {
    method: "POST",
    body: JSON.stringify({
      tracking_token: trackingToken,
      message,
    }),
  });
}


