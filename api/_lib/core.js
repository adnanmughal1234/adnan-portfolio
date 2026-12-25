/**
 * Shared server code for the admin API (Vercel serverless functions in /api,
 * and the local dev server through src/setupProxy.js).
 *
 * Environment variables (Vercel → Project → Settings → Environment Variables,
 * or .env.local for local development). Generate good values with: npm run admin:secrets
 *   ADMIN_PATH         optional: fixes the admin address (then it can't be changed from the panel).
 *                      Without it the address is the one saved from the panel, or /admin-adnan by default.
 *   ADMIN_PASSWORD     first admin password, at least 12 characters (required). A password changed
 *                      in the panel replaces it; changing ADMIN_PASSWORD in Vercel resets the panel's
 *                      address and password (forgot-password recovery).
 *
 * Panel settings live in api/_lib/admin-auth.json. The repo is public, so only keyed hashes are
 * stored there (HMAC / scrypt with a key derived from ADMIN_PASSWORD + ADMIN_SECRET).
 *   ADMIN_TOTP_SECRET  2-step login code secret for Google Authenticator etc. (strongly recommended)
 *   GITHUB_TOKEN       fine-grained token: this repo only, Contents read/write, Commit statuses read
 *   GITHUB_REPO        owner/name, default adnanmughal1234/adnan-portfolio
 *   GITHUB_BRANCH      branch Vercel deploys from, default main
 *   ADMIN_SECRET       optional extra secret for signing sessions
 */
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const DATA_PATH = "src/data/portfolio.json";
const AUTH_FILE = "api/_lib/admin-auth.json";
const DEFAULT_ADMIN_PATH = "/admin-adnan";
// Addresses the site itself uses; the admin can't take them over.
const RESERVED = /^\/(api|images|uploads|static|resume|preview|index|favicon|manifest|robots)(\b|$)/i;
const UPLOAD_RE = /^public\/uploads\/[a-z0-9][a-z0-9._-]{0,80}\.(webp|png|jpe?g|gif|pdf)$/i;
const SESSION_HOURS = 4;
const MAX_FILES = 10;
const MAX_DATA_BYTES = 1024 * 1024;
const MIN_PASSWORD = 12;
const COOKIE = "adm_session";
const MAX_FAILS = 5; // per IP, per 15 minutes
const LOCK_MS = 15 * 60 * 1000;

const env = (name, fallback = "") => (process.env[name] || fallback).trim();
const repo = () => env("GITHUB_REPO", "adnanmughal1234/adnan-portfolio");
const branch = () => env("GITHUB_BRANCH", "main");

/* ---------- HTTP helpers ---------- */

function send(res, status, body, headers = {}) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.setHeader("X-Content-Type-Options", "nosniff");
  Object.entries(headers).forEach(([k, v]) => res.setHeader(k, v));
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 5 * 1024 * 1024) throw Object.assign(new Error("Request too large."), { status: 413 });
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

const clientIp = (req) =>
  String(req.headers["x-forwarded-for"] || "")
    .split(",")[0]
    .trim() ||
  req.socket?.remoteAddress ||
  "?";

const isHttps = (req) =>
  String(req.headers["x-forwarded-proto"] || "").includes("https") || Boolean(req.socket?.encrypted);

function readCookie(req, name) {
  const match = String(req.headers.cookie || "")
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : "";
}

function sessionCookie(req, value, maxAgeSeconds) {
  return [
    `${COOKIE}=${value}`,
    "Path=/api",
    "HttpOnly",
    "SameSite=Strict",
    `Max-Age=${maxAgeSeconds}`,
    isHttps(req) ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");
}

/* ---------- Secret admin address ---------- */

const normalizePath = (p) => `/${String(p || "").replace(/^\/+|\/+$/g, "")}`;

/* ---------- Settings saved from the panel (keyed hashes only) ---------- */

const pepper = () => `${env("ADMIN_PASSWORD")}|${env("ADMIN_SECRET")}`;
/** Short id of the current key: if ADMIN_PASSWORD changes, old panel settings are ignored. */
const keyId = () =>
  crypto.createHash("sha256").update(`portfolio-admin-key|${pepper()}`).digest("hex").slice(0, 16);

const hashPath = (p) =>
  crypto
    .createHmac("sha256", pepper())
    .update(`portfolio-admin-path|${normalizePath(p).toLowerCase()}`)
    .digest("hex");

const SCRYPT = { N: 1 << 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

function hashPassword(pw) {
  const salt = crypto.randomBytes(16);
  const key = crypto.scryptSync(`${pw}|${pepper()}`, salt, 32, SCRYPT);
  return `scrypt$${salt.toString("hex")}$${key.toString("hex")}`;
}

function checkPasswordHash(pw, stored) {
  const [kind, salt, key] = String(stored).split("$");
  if (kind !== "scrypt" || !salt || !key) return false;
  const got = crypto.scryptSync(`${pw}|${pepper()}`, Buffer.from(salt, "hex"), 32, SCRYPT);
  const want = Buffer.from(key, "hex");
  return want.length === got.length && crypto.timingSafeEqual(got, want);
}

const readAuthFile = (root) => {
  try {
    return JSON.parse(
      fs.readFileSync(path.join(root || path.join(__dirname, "..", ".."), AUTH_FILE), "utf8"),
    );
  } catch {
    return {};
  }
};

/** Panel settings that belong to the current key (else empty). */
function panelAuth() {
  const saved = readAuthFile();
  if (!saved || saved.key !== keyId()) return {};
  return {
    path: /^[0-9a-f]{64}$/.test(saved.path || "") ? saved.path : "",
    password: /^scrypt\$/.test(saved.password || "") ? saved.password : "",
  };
}

const savedPathHash = () => panelAuth().path;

/** Where the admin address comes from: Vercel env var, the panel, or the default. */
const pathSource = () => (env("ADMIN_PATH") ? "env" : savedPathHash() ? "panel" : "default");

const currentPathHash = () => {
  const fixed = env("ADMIN_PATH");
  if (fixed) return hashPath(fixed);
  return savedPathHash() || hashPath(DEFAULT_ADMIN_PATH);
};

/** True when `p` is the admin address. */
function isAdminPath(p) {
  if (typeof p !== "string" || normalizePath(p) === "/") return false;
  return safeEqual(hashPath(p), currentPathHash());
}

function validateNewPath(p) {
  const clean = normalizePath(p).toLowerCase();
  if (!/^\/[a-z0-9][a-z0-9-]{5,63}$/.test(clean)) {
    throw Object.assign(
      new Error("Use 6–64 characters: small letters, numbers and dashes only (e.g. /my-panel-7k2x)."),
      { status: 400 },
    );
  }
  if (RESERVED.test(clean)) {
    throw Object.assign(new Error("This address is used by the website. Pick another one."), { status: 400 });
  }
  return clean;
}

/** Every admin API call must carry the secret address (also blocks cross-site requests). */
const gateOk = (req) => isAdminPath(req.headers["x-admin-gate"]);

/* ---------- Brute-force protection (per server instance) ---------- */

const fails = new Map(); // ip -> { count, until }

function lockedFor(ip) {
  const f = fails.get(ip);
  if (!f) return 0;
  if (f.until && f.until > Date.now()) return f.until - Date.now();
  if (f.until && f.until <= Date.now()) fails.delete(ip);
  return 0;
}

function recordFail(ip) {
  const f = fails.get(ip) || { count: 0, until: 0 };
  f.count += 1;
  if (f.count >= MAX_FAILS) {
    f.until = Date.now() + LOCK_MS;
    f.count = 0;
  }
  fails.set(ip, f);
  if (fails.size > 5000) fails.clear();
}

/* ---------- 2-step login codes (TOTP, RFC 6238) ---------- */

function base32Decode(input) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const clean = String(input)
    .toUpperCase()
    .replace(/[^A-Z2-7]/g, "");
  let bits = "";
  for (const ch of clean) bits += alphabet.indexOf(ch).toString(2).padStart(5, "0");
  const bytes = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8), 2));
  return Buffer.from(bytes);
}

function totpAt(secret, counter) {
  const buf = Buffer.alloc(8);
  buf.writeBigUInt64BE(BigInt(counter));
  const hmac = crypto.createHmac("sha1", base32Decode(secret)).update(buf).digest();
  const offset = hmac[hmac.length - 1] & 0xf;
  const code = (hmac.readUInt32BE(offset) & 0x7fffffff) % 1000000;
  return String(code).padStart(6, "0");
}

/** Accepts the current code and one step before/after (clock drift). */
function totpValid(code) {
  const secret = env("ADMIN_TOTP_SECRET");
  if (!secret) return true;
  if (!/^\d{6}$/.test(String(code || ""))) return false;
  const step = Math.floor(Date.now() / 30000);
  return [-1, 0, 1].some((d) => safeEqual(totpAt(secret, step + d), code));
}

/* ---------- Password ---------- */

/** Problem with the password setup, if any (shown to the owner on login). */
function passwordSetupError() {
  if (!env("ADMIN_PASSWORD")) return "ADMIN_PASSWORD is not set on the server.";
  if (!panelAuth().password && env("ADMIN_PASSWORD").length < MIN_PASSWORD) {
    return `ADMIN_PASSWORD is too weak. Use at least ${MIN_PASSWORD} characters (letters, numbers and symbols).`;
  }
  return "";
}

/** The password set in the panel wins; otherwise ADMIN_PASSWORD. */
function passwordOk(pw) {
  if (typeof pw !== "string" || !pw || pw.length > 256) return false;
  const stored = panelAuth().password;
  return stored ? checkPasswordHash(pw, stored) : safeEqual(pw, env("ADMIN_PASSWORD"));
}

/* ---------- Sessions ---------- */

const signingKey = () =>
  crypto
    .createHash("sha256")
    .update(
      `portfolio-admin|${pepper()}|${panelAuth().password}|${env("GITHUB_TOKEN")}|${currentPathHash()}|${env("ADMIN_TOTP_SECRET")}`,
    )
    .digest();

const b64url = (buf) =>
  Buffer.from(buf).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");

function createToken() {
  const payload = b64url(
    JSON.stringify({
      exp: Date.now() + SESSION_HOURS * 3600 * 1000,
      n: crypto.randomBytes(8).toString("hex"),
    }),
  );
  const sig = b64url(crypto.createHmac("sha256", signingKey()).update(payload).digest());
  return `${payload}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== "string" || passwordSetupError()) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = b64url(crypto.createHmac("sha256", signingKey()).update(payload).digest());
  if (!safeEqual(sig, expected)) return false;
  try {
    const { exp } = JSON.parse(
      Buffer.from(payload.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString(),
    );
    return typeof exp === "number" && exp > Date.now();
  } catch {
    return false;
  }
}

/** Logged in = valid session cookie + the secret admin address header. */
const authed = (req) => gateOk(req) && verifyToken(readCookie(req, COOKIE));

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

/** The website data and its version (`sha`), which changes whenever the file changes. */
async function readDataFromGitHub(ref = branch()) {
  const file = await gh(`/contents/${DATA_PATH}?ref=${encodeURIComponent(ref)}`);
  return { data: JSON.parse(Buffer.from(file.content, "base64").toString("utf8")), sha: file.sha };
}

function readDataFromDisk(root) {
  const content = fs.readFileSync(path.join(root, DATA_PATH));
  return { data: JSON.parse(content.toString("utf8")), sha: blobSha(content) };
}

/** Same id that git gives to a file with this content. */
const blobSha = (content) =>
  crypto.createHash("sha1").update(`blob ${content.length}\0`).update(content).digest("hex");

/**
 * Stops a publish that was not made from the current data, so an old tab or draft can't undo newer
 * changes. The panel gets the current data back and puts the person's edits on top of it.
 */
function assertFresh(baseSha, latest) {
  if (baseSha === latest.sha) return;
  throw Object.assign(
    new Error(
      baseSha
        ? "The website has newer changes than this page."
        : "This admin page is out of date. Refresh it, then publish again.",
    ),
    { status: 409, latest },
  );
}

/** One commit with every changed file, then the branch moves to it (Vercel deploys it). */
async function commitToGitHub(files, message, check) {
  const ref = await gh(`/git/ref/heads/${encodeURIComponent(branch())}`);
  const parentSha = ref.object.sha;
  if (check) await check(parentSha);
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
  if (Buffer.byteLength(json) > MAX_DATA_BYTES) {
    throw Object.assign(new Error("Portfolio data is too large."), { status: 413 });
  }
  return {
    files: [...files, { path: DATA_PATH, base64: Buffer.from(json, "utf8").toString("base64") }],
  };
}

/* ---------- Handlers ---------- */

const configError = () => {
  const missing = ["ADMIN_PASSWORD", "GITHUB_TOKEN"].filter((k) => !env(k));
  return missing.length ? missing : null;
};

const NOT_FOUND = { error: "Not found" };

/**
 * @param {{ localRoot?: string }} options  localRoot: when set and GITHUB_TOKEN is missing,
 *   saves are written straight to disk (local development).
 */
function createHandlers({ localRoot } = {}) {
  const localMode = () => Boolean(localRoot) && !env("GITHUB_TOKEN");

  /** Is this the secret admin address? Unknown addresses look like any missing page. */
  const gate = async (req, res) => {
    if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });
    const { path: p } = await readBody(req);
    if (!isAdminPath(p)) {
      await sleep(300);
      return send(res, 404, NOT_FOUND);
    }
    return send(res, 200, { ok: true, totp: Boolean(env("ADMIN_TOTP_SECRET")) });
  };

  const login = async (req, res) => {
    if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });
    if (!gateOk(req)) return send(res, 404, NOT_FOUND);
    const ip = clientIp(req);
    const wait = lockedFor(ip);
    if (wait) {
      return send(res, 429, {
        error: `Too many wrong attempts. Try again in ${Math.ceil(wait / 60000)} minute(s).`,
      });
    }
    const setupError = passwordSetupError();
    if (setupError) return send(res, 500, { error: setupError, missing: ["ADMIN_PASSWORD"] });
    const { password, code } = await readBody(req);
    const okPassword = passwordOk(password);
    const okCode = totpValid(code);
    if (!okPassword || !okCode) {
      recordFail(ip);
      await sleep(800 + Math.random() * 400); // slow down guessing
      return send(res, 401, {
        error: env("ADMIN_TOTP_SECRET") ? "Wrong password or code." : "Wrong password.",
      });
    }
    fails.delete(ip);
    return send(
      res,
      200,
      { ok: true, hours: SESSION_HOURS, mode: localMode() ? "local" : "github" },
      { "Set-Cookie": sessionCookie(req, createToken(), SESSION_HOURS * 3600) },
    );
  };

  const logout = async (req, res) =>
    send(res, 200, { ok: true }, { "Set-Cookie": sessionCookie(req, "", 0) });

  const session = async (req, res) => {
    if (!gateOk(req)) return send(res, 404, NOT_FOUND);
    return send(res, 200, { loggedIn: authed(req), mode: localMode() ? "local" : "github" });
  };

  const data = async (req, res) => {
    if (!authed(req)) return send(res, 401, { error: "Please log in again." });
    try {
      if (localMode()) {
        return send(res, 200, { ...readDataFromDisk(localRoot), mode: "local" });
      }
      const missing = configError();
      if (missing) return send(res, 500, { error: `Missing on server: ${missing.join(", ")}`, missing });
      return send(res, 200, {
        ...(await readDataFromGitHub()),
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
    if (!authed(req)) return send(res, 401, { error: "Please log in again." });
    try {
      const body = await readBody(req);
      const { files } = validateSave(body);
      const dataSha = blobSha(Buffer.from(files[files.length - 1].base64, "base64"));
      const message = String(body.message || "Update portfolio from admin panel")
        .replace(/[\r\n]+/g, " ")
        .slice(0, 200);

      if (localMode()) {
        assertFresh(body.baseSha, readDataFromDisk(localRoot));
        for (const file of files) {
          const target = path.join(localRoot, file.path);
          fs.mkdirSync(path.dirname(target), { recursive: true });
          fs.writeFileSync(target, Buffer.from(file.base64, "base64"));
        }
        return send(res, 200, { mode: "local", dataSha, files: files.map((f) => f.path) });
      }
      const missing = configError();
      if (missing) return send(res, 500, { error: `Missing on server: ${missing.join(", ")}`, missing });
      const commit = await commitToGitHub(
        files,
        `${message}\n\nPublished from the admin panel.`,
        // Checked against the exact commit this one is built on.
        async (parentSha) => assertFresh(body.baseSha, await readDataFromGitHub(parentSha)),
      );
      return send(res, 200, { mode: "github", dataSha, ...commit });
    } catch (err) {
      return send(res, err.status && err.status < 500 ? err.status : 500, {
        error: err.message,
        latest: err.latest,
      });
    }
  };

  const status = async (req, res) => {
    if (!authed(req)) return send(res, 401, { error: "Please log in again." });
    const sha = new URL(req.url, "http://x").searchParams.get("sha") || "";
    if (!/^[0-9a-f]{40}$/i.test(sha)) return send(res, 400, { error: "Bad sha" });
    try {
      return send(res, 200, await deployStatus(sha));
    } catch (err) {
      return send(res, 200, { state: "unknown", error: err.message });
    }
  };

  /** Re-checks password + 2FA code before a security change. Sends the error and returns true when denied. */
  const recheck = async (req, res, { password, code }) => {
    const ip = clientIp(req);
    const wait = lockedFor(ip);
    if (wait) {
      send(res, 429, {
        error: `Too many wrong attempts. Try again in ${Math.ceil(wait / 60000)} minute(s).`,
      });
      return true;
    }
    if (!passwordOk(password) || !totpValid(code)) {
      recordFail(ip);
      await sleep(800);
      send(res, 401, {
        error: env("ADMIN_TOTP_SECRET") ? "Wrong current password or code." : "Wrong current password.",
        keepSession: true,
      });
      return true;
    }
    return false;
  };

  /** Merge `changes` into admin-auth.json (on disk locally, or one GitHub commit). */
  const writeAuth = async (changes, message) => {
    let current = {};
    if (localMode()) current = readAuthFile(localRoot);
    else {
      try {
        const file = await gh(`/contents/${AUTH_FILE}?ref=${encodeURIComponent(branch())}`);
        current = JSON.parse(Buffer.from(file.content, "base64").toString("utf8"));
      } catch {
        current = {};
      }
    }
    if (current.key !== keyId()) current = {}; // settings made with an old key are void
    const json = `${JSON.stringify({ ...current, ...changes, key: keyId() }, null, 2)}\n`;
    if (localMode()) {
      fs.writeFileSync(path.join(localRoot, AUTH_FILE), json);
      return { mode: "local" };
    }
    const missing = configError();
    if (missing) throw Object.assign(new Error(`Missing on server: ${missing.join(", ")}`), { status: 500 });
    const commit = await commitToGitHub(
      [{ path: AUTH_FILE, base64: Buffer.from(json, "utf8").toString("base64") }],
      `${message}\n\nPublished from the admin panel.`,
    );
    return { mode: "github", ...commit };
  };

  /**
   * GET: where the admin address comes from.
   * POST { newPath, password, code }: change it (password and 2FA code asked again).
   */
  const adminPath = async (req, res) => {
    if (!authed(req)) return send(res, 401, { error: "Please log in again." });
    const source = pathSource();
    if (req.method === "GET") return send(res, 200, { source, totp: Boolean(env("ADMIN_TOTP_SECRET")) });
    if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });
    if (source === "env") {
      return send(res, 409, {
        error: "The address is fixed by ADMIN_PATH in Vercel. Remove that variable to change it here.",
      });
    }
    try {
      const body = await readBody(req);
      if (await recheck(req, res, body)) return undefined;
      const clean = validateNewPath(body.newPath);
      const result = await writeAuth({ path: hashPath(clean) }, "Change admin panel address");
      return send(res, 200, { ...result, path: clean });
    } catch (err) {
      return send(res, err.status && err.status < 500 ? err.status : 500, { error: err.message });
    }
  };

  /** POST { password (current), newPassword, code }: change the admin password. */
  const changePassword = async (req, res) => {
    if (!authed(req)) return send(res, 401, { error: "Please log in again." });
    if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });
    try {
      const body = await readBody(req);
      if (await recheck(req, res, body)) return undefined;
      const next = typeof body.newPassword === "string" ? body.newPassword : "";
      if (next.length < MIN_PASSWORD || next.length > 128) {
        return send(res, 400, { error: `New password must be ${MIN_PASSWORD}–128 characters.` });
      }
      if (next === body.password) {
        return send(res, 400, { error: "New password must be different from the current one." });
      }
      const result = await writeAuth({ password: hashPassword(next) }, "Change admin password");
      return send(res, 200, result);
    } catch (err) {
      return send(res, err.status && err.status < 500 ? err.status : 500, { error: err.message });
    }
  };

  return { gate, login, logout, session, data, save, status, adminPath, changePassword };
}

module.exports = { createHandlers, totpAt };
