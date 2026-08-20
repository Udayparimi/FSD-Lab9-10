const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

async function handleResponse(response) {
  if (!response.ok) {
    let message = "Request failed";
    try {
      const data = await response.json();
      message = data.message || message;
    } catch {
      // response wasn't JSON — keep the default message
    }
    throw new Error(message);
  }
  return response.json();
}

function jsonHeaders() {
  return { "Content-Type": "application/json" };
}

export const paymentsApi = {
  // no-store: always fetch fresh data (used for SSR on Reports/Analytics/Payments).
  getAll: () => fetch(`${API_BASE}/payments`, { cache: "no-store" }).then(handleResponse),

  create: (payload) =>
    fetch(`${API_BASE}/payments`, {
      method: "POST",
      headers: jsonHeaders(),
      body: JSON.stringify(payload),
    }).then(handleResponse),

  update: (id, payload) =>
    fetch(`${API_BASE}/payments/${id}`, {
      method: "PUT",
      headers: jsonHeaders(),
      body: JSON.stringify(payload),
    }).then(handleResponse),

  remove: (id) =>
    fetch(`${API_BASE}/payments/${id}`, { method: "DELETE" }).then(handleResponse),
};

export const registrationsApi = {
  getAll: () => fetch(`${API_BASE}/registrations`, { cache: "no-store" }).then(handleResponse),

  create: (payload) =>
    fetch(`${API_BASE}/registrations`, {
      method: "POST",
      headers: jsonHeaders(),
      body: JSON.stringify(payload),
    }).then(handleResponse),

  update: (id, payload) =>
    fetch(`${API_BASE}/registrations/${id}`, {
      method: "PUT",
      headers: jsonHeaders(),
      body: JSON.stringify(payload),
    }).then(handleResponse),

  remove: (id) =>
    fetch(`${API_BASE}/registrations/${id}`, { method: "DELETE" }).then(handleResponse),
};
