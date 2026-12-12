// Small wrapper around fetch for talking to the EduCore backend.
// All URLs start with /api and Vite forwards them to localhost:8000.
export async function apiRequest(path, { method = "GET", body } = {}) {
  let response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      credentials: "include",
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Could not reach the server. Make sure the backend is running.");
  }

  // The backend always answers with JSON. If there is no JSON, the request
  // never reached Express: Vite answers 502 when the backend is not running.
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message = data?.message
      ?? (response.status >= 500
        ? "Could not reach the server. Make sure the backend is running (npm run dev in the backend folder)."
        : "Something went wrong. Please try again.");
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return data ?? {};
}
