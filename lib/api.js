const production = process.env.NODE_ENV === "production";
const server = typeof window === "undefined";
const API_BASE = production
  ? (server ? "http://127.0.0.1:" + Number(process.env.INTERNAL_API_PORT || 5000) + "/api" : "/api")
  : process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000/api";

function readOptions() {
  const options = { cache: "no-store", redirect: "error" };
  if (server && production) {
    if (!process.env.OPERATOR_KEY) throw new Error("Operator access required");
    options.headers = { "x-operator-key": process.env.OPERATOR_KEY };
  }
  return options;
}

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
  getAll: () => fetch(`${API_BASE}/payments`, readOptions()).then(handleResponse),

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
  getAll: () => fetch(`${API_BASE}/registrations`, readOptions()).then(handleResponse),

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
