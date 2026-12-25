/**
 * Small client for the admin API (/api/*).
 * The session is an httpOnly cookie (JavaScript can't read it); every call also sends the
 * secret admin address, which the server checks.
 */

let gatePath = "";
export const setGate = (p) => {
  gatePath = p;
};

async function request(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(path, {
      method,
      credentials: "same-origin",
      headers: {
        "X-Admin-Gate": gatePath,
        ...(body ? { "Content-Type": "application/json" } : {}),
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
  if (!res.ok) {
    throw Object.assign(new Error(json.error || `Request failed (${res.status})`), {
      status: res.status,
      missing: json.missing,
      latest: json.latest, // newer website data, when a publish was refused
    });
  }
  return json;
}

export const api = {
  session: () => request("/api/session"),
  login: (password, code) => request("/api/login", { method: "POST", body: { password, code } }),
  logout: () => request("/api/logout", { method: "POST" }),
  load: () => request("/api/data"),
  save: (payload) => request("/api/save", { method: "POST", body: payload }),
  status: (sha) => request(`/api/status?sha=${sha}`),
  adminPathInfo: () => request("/api/admin-path"),
  changePassword: (password, newPassword, code) =>
    request("/api/change-password", { method: "POST", body: { password, newPassword, code } }),
  changeAdminPath: (newPath, password, code) =>
    request("/api/admin-path", { method: "POST", body: { newPath, password, code } }),
};
