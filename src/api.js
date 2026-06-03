// Small wrapper around fetch for talking to the Express API.
// In development, Vite proxies "/api" to http://localhost:5000 (see vite.config.js).
const BASE = "/api/articles";

async function handle(res) {
  if (!res.ok) {
    let message = "Request failed";
    try {
      const data = await res.json();
      message = data.message || message;
    } catch {
      // ignore JSON parse errors
    }
    throw new Error(message);
  }
  return res.json();
}

// Get all articles, optionally filtered by a search term.
export function getArticles(search = "") {
  const url = search ? `${BASE}?search=${encodeURIComponent(search)}` : BASE;
  return fetch(url).then(handle);
}

// Get a single article by id.
export function getArticle(id) {
  return fetch(`${BASE}/${id}`).then(handle);
}

// Create a new article.
export function createArticle(data) {
  return fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(handle);
}

// Update an existing article.
export function updateArticle(id, data) {
  return fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(handle);
}

// Delete an article.
export function deleteArticle(id) {
  return fetch(`${BASE}/${id}`, { method: "DELETE" }).then(handle);
}
