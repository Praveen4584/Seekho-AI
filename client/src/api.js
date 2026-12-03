async function request(path, options) {
  const response = await fetch(path, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Something went wrong. Please try again.");
  }
  return data;
}

export function analyzeNotebook(image, language) {
  const formData = new FormData();
  formData.append("image", image);
  formData.append("language", language);
  return request("/api/analyze", { method: "POST", body: formData });
}

export function sendReply(sessionId, message) {
  return request("/api/reply", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId, message }),
  });
}

export function fetchPractice(sessionId) {
  return request("/api/practice", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId }),
  });
}

