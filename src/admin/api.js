/** Small client for the admin API (/api/*). */

const TOKEN_KEY = "portfolio-admin-token";

export const session = {
  get: () => sessionStorage.getItem(TOKEN_KEY),
  set: (token) => sessionStorage.setItem(TOKEN_KEY, token),
  clear: () => sessionStorage.removeItem(TOKEN_KEY),
};

async function request(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(path, {
      method,
      headers: {
        ...(body ? { "Content-Type": "application/json" } : {}),
        ...(session.get() ? { Authorization: `Bearer ${session.get()}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw Object.assign(new Error("Server se connect nahi ho saka. Internet check karein."), {
      code: "network",
    });
  }
  let json = {};
  try {
    json = await res.json();
  } catch {
    if (res.status === 404) {
      throw Object.assign(
        new Error("Admin API nahi mili. Ye site Vercel par deploy honi chahiye (ya npm start se chalayein)."),
        { code: "no-api" },
      );
    }
  }
  if (!res.ok)
    throw Object.assign(new Error(json.error || `Request failed (${res.status})`), {
      status: res.status,
      missing: json.missing,
    });
  return json;
}

export const api = {
  login: (password) => request("/api/login", { method: "POST", body: { password } }),
  load: () => request("/api/data"),
  save: (payload) => request("/api/save", { method: "POST", body: payload }),
  status: (sha) => request(`/api/status?sha=${sha}`),
};
