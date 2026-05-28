const baseURL =
  "https://hc-county-data-stack.netlify.app/api/v1/content_types/coop_approval_forms/entries";

async function get<T>(): Promise<T> {
  const params = new URLSearchParams({
    asc: "title",
  });

  const response = await fetch(`${baseURL}?${params}`);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  const data = await response.json();

  return data as T;
}

const api = { get };

export default api;
