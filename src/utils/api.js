// Centralized API helpers for the app
// Use Vite env `VITE_API_URL` to configure the API base URL.
const API_BASE = import.meta?.env?.VITE_API_URL || '';

async function fetchProducts({ signal } = {}) {
  const res = await fetch(`${API_BASE}/products`, { signal });
  if (!res.ok) {
    const text = await res.text().catch(() => null);
    const err = new Error(`Failed to fetch products: ${res.status} ${res.statusText}${text ? ' - ' + text : ''}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

async function fetchCategories({ signal } = {}) {
  const res = await fetch(`${API_BASE}/categories`, { signal });
  if (!res.ok) {
    // If categories endpoint is not available, return empty array so callers can compute counts.
    return [];
  }
  return res.json();
}

export { API_BASE, fetchProducts, fetchCategories };
