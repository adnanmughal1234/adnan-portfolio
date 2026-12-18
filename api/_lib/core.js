/**
 * Shared server code for the admin API (Vercel serverless functions in /api,
 * and the local dev server through src/setupProxy.js).
 *
 * Environment variables (set them in Vercel → Project → Settings → Environment Variables,
 * or in .env.local for local development):
 *   ADMIN_PASSWORD  password for /admin (required)
 *   GITHUB_TOKEN    fine-grained token: this repo only, Contents read/write, Commit statuses read
 *   GITHUB_REPO     owner/name, default adnanmughal1234/adnan-portfolio
 *   GITHUB_BRANCH   branch Vercel deploys from, default main
 *   ADMIN_SECRET    optional extra secret for signing login sessions
 */
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const DATA_PATH = "src/data/portfolio.json";
const UPLOAD_RE = /^public\/uploads\/[a-z0-9][a-z0-9._-]{0,80}\.(webp|png|jpe?g|gif|pdf)$/i;
const SESSION_HOURS = 12;
const MAX_FILES = 10;

const env = (name, fallback = "") => (process.env[name] || fallback).trim();
const repo = () => env("GITHUB_REPO", "adnanmughal1234/adnan-portfolio");
const branch = () => env("GITHUB_BRANCH", "main");

/* ---------- HTTP helpers ---------- */

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

/* ---------- Auth ---------- */

const signingKey = () =>
  crypto
    .createHash("sha256")
    .update(`portfolio-admin|${env("ADMIN_PASSWORD")}|${env("ADMIN_SECRET")}|${env("GITHUB_TOKEN")}`)
    .digest();

const b64url = (buf) =>
  Buffer.from(buf).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");

function createToken() {
  const payload = b64url(JSON.stringify({ exp: Date.now() + SESSION_HOURS * 3600 * 1000 }));
  const sig = b64url(crypto.createHmac("sha256", signingKey()).update(payload).digest());
  return `${payload}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== "string" || !env("ADMIN_PASSWORD")) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = b64url(crypto.createHmac("sha256", signingKey()).update(payload).digest());
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const { exp } = JSON.parse(
      Buffer.from(payload.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString(),
    );
    return typeof exp === "number" && exp > Date.now();
  } catch {
    return false;
  }
}

const bearer = (req) => (req.headers.authorization || "").replace(/^Bearer\s+/i, "");

function passwordMatches(input) {
  const expected = env("ADMIN_PASSWORD");
  if (!expected || typeof input !== "string") return false;
  const a = crypto.createHash("sha256").update(input).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

/* ---------- GitHub ---------- */

async function gh(pathname, options = {}) {
  const res = await fetch(`https://api.github.com/repos/${repo()}${pathname}`, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${env("GITHUB_TOKEN")}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "portfolio-admin",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
    },
  });
  const text = await res.text();
  const json = text ? JSON.parse(text) : {};
  if (!res.ok) {
    const err = new Error(`GitHub ${res.status}: ${json.message || text}`);
    err.status = res.status;
    throw err;
  }
  return json;
}

async function readDataFromGitHub() {
  const file = await gh(`/contents/${DATA_PATH}?ref=${encodeURIComponent(branch())}`);
  return JSON.parse(Buffer.from(file.content, "base64").toString("utf8"));
}

/** One commit with every changed file, then the branch moves to it (Vercel deploys it). */
async function commitToGitHub(files, message) {
  const ref = await gh(`/git/ref/heads/${encodeURIComponent(branch())}`);
  const parentSha = ref.object.sha;
  const parent = await gh(`/git/commits/${parentSha}`);
  const tree = [];
  for (const file of files) {
    const blob = await gh("/git/blobs", {
      method: "POST",
      body: JSON.stringify({ content: file.base64, encoding: "base64" }),
    });
    tree.push({ path: file.path, mode: "100644", type: "blob", sha: blob.sha });
  }
  const newTree = await gh("/git/trees", {
    method: "POST",
    body: JSON.stringify({ base_tree: parent.tree.sha, tree }),
  });
  const commit = await gh("/git/commits", {
    method: "POST",
    body: JSON.stringify({ message, tree: newTree.sha, parents: [parentSha] }),
  });
  await gh(`/git/refs/heads/${encodeURIComponent(branch())}`, {
    method: "PATCH",
    body: JSON.stringify({ sha: commit.sha, force: false }),
  });
  return { sha: commit.sha, url: commit.html_url || `https://github.com/${repo()}/commit/${commit.sha}` };
}

/** Deployment status that Vercel reports on the commit. */
async function deployStatus(sha) {
  const status = await gh(`/commits/${sha}/status`);
  const vercel = (status.statuses || []).find((s) => /vercel/i.test(s.context || "")) || status.statuses?.[0];
  if (!vercel) return { state: "pending" };
  return { state: vercel.state, url: vercel.target_url, description: vercel.description };
}

/* ---------- Validation ---------- */

function validateSave(body) {
  const { data, files = [] } = body || {};
  if (!data || typeof data !== "object" || !data.profile || !data.theme) {
    throw Object.assign(new Error("Invalid portfolio data."), { status: 400 });
  }
  if (!Array.isArray(files) || files.length > MAX_FILES) {
    throw Object.assign(new Error(`Too many files (max ${MAX_FILES}).`), { status: 400 });
  }
  for (const f of files) {
    if (!f || typeof f.path !== "string" || !UPLOAD_RE.test(f.path) || f.path.includes("..")) {
      throw Object.assign(new Error(`File path not allowed: ${f && f.path}`), { status: 400 });
    }
    if (typeof f.base64 !== "string" || !/^[A-Za-z0-9+/=]+$/.test(f.base64)) {
      throw Object.assign(new Error(`Bad file content: ${f.path}`), { status: 400 });
    }
  }
  const json = `${JSON.stringify(data, null, 2)}\n`;
  return {
    files: [...files, { path: DATA_PATH, base64: Buffer.from(json, "utf8").toString("base64") }],
  };
}

/* ---------- Handlers ---------- */

const configError = () => {
  const missing = ["ADMIN_PASSWORD", "GITHUB_TOKEN"].filter((k) => !env(k));
  return missing.length ? missing : null;
};

/**
 * @param {{ localRoot?: string }} options  localRoot: when set and GITHUB_TOKEN is missing,
 *   saves are written straight to disk (local development).
 */
function createHandlers({ localRoot } = {}) {
  const localMode = () => Boolean(localRoot) && !env("GITHUB_TOKEN");

  const login = async (req, res) => {
    if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });
    if (!env("ADMIN_PASSWORD")) {
      return send(res, 500, {
        error: "ADMIN_PASSWORD is not set on the server.",
        missing: ["ADMIN_PASSWORD"],
      });
    }
    const { password } = await readBody(req);
    if (!passwordMatches(password)) {
      await new Promise((r) => setTimeout(r, 800)); // slow down guessing
      return send(res, 401, { error: "Wrong password." });
    }
    return send(res, 200, {
      token: createToken(),
      hours: SESSION_HOURS,
      mode: localMode() ? "local" : "github",
    });
  };

  const data = async (req, res) => {
    if (!verifyToken(bearer(req))) return send(res, 401, { error: "Please log in again." });
    try {
      if (localMode()) {
        const json = JSON.parse(fs.readFileSync(path.join(localRoot, DATA_PATH), "utf8"));
        return send(res, 200, { data: json, mode: "local" });
      }
      const missing = configError();
      if (missing) return send(res, 500, { error: `Missing on server: ${missing.join(", ")}`, missing });
      return send(res, 200, {
        data: await readDataFromGitHub(),
        mode: "github",
        repo: repo(),
        branch: branch(),
      });
    } catch (err) {
      return send(res, err.status || 500, { error: err.message });
    }
  };

  const save = async (req, res) => {
    if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });
    if (!verifyToken(bearer(req))) return send(res, 401, { error: "Please log in again." });
    try {
      const body = await readBody(req);
      const { files } = validateSave(body);
      const message = String(body.message || "Update portfolio from admin panel").slice(0, 200);

      if (localMode()) {
        for (const file of files) {
          const target = path.join(localRoot, file.path);
          fs.mkdirSync(path.dirname(target), { recursive: true });
          fs.writeFileSync(target, Buffer.from(file.base64, "base64"));
        }
        return send(res, 200, { mode: "local", files: files.map((f) => f.path) });
      }
      const missing = configError();
      if (missing) return send(res, 500, { error: `Missing on server: ${missing.join(", ")}`, missing });
      const commit = await commitToGitHub(files, message);
      return send(res, 200, { mode: "github", ...commit });
    } catch (err) {
      return send(res, err.status && err.status < 500 ? err.status : 500, { error: err.message });
    }
  };

  const status = async (req, res) => {
    if (!verifyToken(bearer(req))) return send(res, 401, { error: "Please log in again." });
    const sha = new URL(req.url, "http://x").searchParams.get("sha") || "";
    if (!/^[0-9a-f]{40}$/i.test(sha)) return send(res, 400, { error: "Bad sha" });
    try {
      return send(res, 200, await deployStatus(sha));
    } catch (err) {
      return send(res, 200, { state: "unknown", error: err.message });
    }
  };

  return { login, data, save, status };
}

module.exports = { createHandlers };
