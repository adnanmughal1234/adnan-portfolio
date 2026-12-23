import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiLogOut } from "react-icons/fi";
import bundled from "../data/portfolio.json";
import { getTemplate } from "../templates/registry";
import { api, setGate } from "./api";
import { setFavicon } from "../favicon";
import { AdminContext, EyeButton } from "./fields";
import { deepEqual, setIn } from "./utils";
import {
  AboutPanel,
  AutomationPanel,
  ContactPanel,
  ExperiencePanel,
  ProfilePanel,
  ProjectsPanel,
  SettingsPanel,
  SkillsPanel,
  SocialPanel,
} from "./panels/Content";
import { DesignPanel, TemplatesPanel } from "./panels/Design";
import "./admin.css";

const DRAFT_KEY = "portfolio-admin-draft";

const PANELS = [
  { id: "templates", label: "Templates", icon: "🎨", Component: TemplatesPanel },
  { id: "design", label: "Colors & fonts", icon: "🖌️", Component: DesignPanel },
  { id: "profile", label: "Profile & hero", icon: "👤", Component: ProfilePanel },
  { id: "about", label: "About", icon: "📝", Component: AboutPanel },
  { id: "experience", label: "Experience", icon: "💼", Component: ExperiencePanel },
  { id: "skills", label: "Skills", icon: "🧠", Component: SkillsPanel },
  { id: "automation", label: "Automation", icon: "🤖", Component: AutomationPanel },
  { id: "projects", label: "Projects", icon: "🚀", Component: ProjectsPanel },
  { id: "social", label: "Links & resume", icon: "🔗", Component: SocialPanel },
  { id: "contact", label: "Contact", icon: "✉️", Component: ContactPanel },
  { id: "settings", label: "Sections & SEO", icon: "⚙️", Component: SettingsPanel },
];

const DEVICES = [
  { id: "desktop", label: "Desktop", width: 1280 },
  { id: "tablet", label: "Tablet", width: 820 },
  { id: "mobile", label: "Mobile", width: 390 },
];

/* ---------------- Login ---------------- */

const Login = ({ onLogin, totp }) => {
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await api.login(password, code);
      setPassword("");
      onLogin(res);
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="adm-login">
      <form onSubmit={submit} className="adm-login-card">
        <div className="adm-logo">✦</div>
        <h1>Portfolio Admin</h1>
        <p className="adm-hint">
          {totp
            ? "Password aur authenticator app ka 6-digit code enter karein."
            : "Please enter your admin password"}
        </p>
        <label className="adm-label mt-6" htmlFor="adm-pass">
          Password
        </label>
        <div className="relative">
          <input
            id="adm-pass"
            type={show ? "text" : "password"}
            className="adm-input pr-11"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            autoFocus
            required
          />
          <EyeButton shown={show} onToggle={() => setShow((v) => !v)} label="password" />
        </div>
        {totp && (
          <>
            <label className="adm-label mt-4" htmlFor="adm-code">
              6-digit code (Authenticator app)
            </label>
            <input
              id="adm-code"
              className="adm-input tracking-[0.4em]"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              maxLength={6}
              placeholder="123456"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              required
            />
          </>
        )}
        {error && (
          <div className="adm-alert adm-alert-error mt-4">
            <p>{error.message}</p>
            {error.missing?.includes("ADMIN_PASSWORD") && (
              <p className="mt-2">
                Vercel → Project → Settings → Environment Variables mein <code>ADMIN_PASSWORD</code> add
                karein, phir Redeploy karein. (Local par: <code>.env.local</code> file.)
              </p>
            )}
          </div>
        )}
        <button
          type="submit"
          className="adm-btn adm-btn-primary mt-6 w-full justify-center"
          disabled={busy || !password || (totp && code.length !== 6)}
        >
          {busy ? "Checking..." : "Log in"}
        </button>
        <a href="/" className="adm-hint mt-6 block text-center hover:underline">
          ← Back to website
        </a>
      </form>
    </div>
  );
};

/* ---------------- Dialogs & toasts ---------------- */

const Toasts = ({ toasts }) => (
  <div className="adm-toasts" aria-live="polite">
    {toasts.map((t) => (
      <div key={t.id} className={`adm-toast is-${t.type}`}>
        {t.message}
      </div>
    ))}
  </div>
);

const ConfirmDialog = ({ state, onClose }) => {
  if (!state) return null;
  return (
    <div className="adm-modal-backdrop" onClick={() => onClose(false)}>
      <div className="adm-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <p className="text-base font-semibold">{state.message}</p>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" className="adm-btn adm-btn-ghost" onClick={() => onClose(false)} autoFocus>
            Cancel
          </button>
          <button type="button" className="adm-btn adm-btn-danger" onClick={() => onClose(true)}>
            {state.confirmLabel || "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

const PublishDialog = ({ open, mode, onCancel, onPublish, changes }) => {
  const [message, setMessage] = useState("");
  if (!open) return null;
  return (
    <div className="adm-modal-backdrop" onClick={onCancel}>
      <form
        className="adm-modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          onPublish(message.trim());
        }}
      >
        <h2 className="text-lg font-bold">Publish changes?</h2>
        <p className="adm-hint mt-1">
          {mode === "local"
            ? "Local mode: files will be saved on this computer. Commit & push them yourself."
            : "Your changes will be saved to GitHub and Vercel will update the live website in 1–2 minutes."}
        </p>
        {changes > 0 && <p className="adm-hint mt-1">{changes} new file(s) will be uploaded.</p>}
        <label className="adm-label mt-5" htmlFor="adm-msg">
          Note (optional)
        </label>
        <input
          id="adm-msg"
          className="adm-input"
          placeholder="e.g. Added new project"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          autoFocus
        />
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" className="adm-btn adm-btn-ghost" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="adm-btn adm-btn-primary">
            🚀 Publish
          </button>
        </div>
      </form>
    </div>
  );
};

/* ---------------- Live preview ---------------- */

const Preview = ({ draft, assets, device, onDevice }) => {
  const frameRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onMessage = (e) => {
      if (e.origin === window.location.origin && e.data?.type === "portfolio:preview-ready") setReady(true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (!ready) return undefined;
    const id = setTimeout(() => {
      frameRef.current?.contentWindow?.postMessage(
        { type: "portfolio:preview", data: draft, assets },
        window.location.origin,
      );
    }, 120);
    return () => clearTimeout(id);
  }, [draft, assets, ready]);

  // The page is rendered at the real device width and scaled down to fit the panel.
  const stageRef = useRef(null);
  const [stage, setStage] = useState({ w: 600, h: 800 });
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([entry]) =>
      setStage({ w: entry.contentRect.width, h: entry.contentRect.height }),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const width = DEVICES.find((d) => d.id === device)?.width || 1280;
  const pad = device === "desktop" ? 0 : 32;
  const scale = Math.min(1, (stage.w - pad) / width);
  const height = (stage.h - pad) / scale;

  return (
    <div className="adm-preview">
      <div className="adm-preview-bar">
        <span className="adm-dot-live" /> Live preview
        <span className="adm-hint !mt-0 hidden xl:inline">({Math.round(scale * 100)}%)</span>
        <div className="adm-seg ml-auto" role="tablist" aria-label="Device">
          {DEVICES.map((d) => (
            <button
              key={d.id}
              type="button"
              role="tab"
              aria-selected={device === d.id}
              className={device === d.id ? "is-active" : ""}
              onClick={() => onDevice(d.id)}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>
      <div ref={stageRef} className="adm-preview-stage">
        <iframe
          ref={frameRef}
          title="Website preview"
          src="/?preview=1"
          className={device !== "desktop" ? "is-device" : ""}
          style={{ width, height, transform: `scale(${scale})`, transformOrigin: "top center" }}
        />
      </div>
    </div>
  );
};

/* ---------------- Main shell ---------------- */

const Editor = ({ mode: initialMode, onLogout }) => {
  const [saved, setSaved] = useState(null);
  const [draft, setDraft] = useState(null);
  const [mode, setMode] = useState(initialMode);
  const [loadError, setLoadError] = useState(null);
  const [restore, setRestore] = useState(null);
  const [assets, setAssets] = useState({}); // path -> data URL (not deployed yet)
  const [pending, setPending] = useState({}); // path -> base64 (to upload)
  const [panel, setPanel] = useState("templates");
  const [device, setDevice] = useState("desktop");
  const [showPreview, setShowPreview] = useState(() => window.matchMedia("(min-width: 1101px)").matches);
  const [toasts, setToasts] = useState([]);
  const [confirmState, setConfirmState] = useState(null);
  const [publishOpen, setPublishOpen] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [deploy, setDeploy] = useState(null); // { state, sha, url, commitUrl }

  const notify = useCallback((message, type = "info") => {
    const id = Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), type === "error" ? 7000 : 4000);
  }, []);

  const confirm = useCallback(
    (message, confirmLabel) => new Promise((resolve) => setConfirmState({ message, confirmLabel, resolve })),
    [],
  );

  // Load the latest data from the server (GitHub), fall back to the bundled copy.
  useEffect(() => {
    let cancelled = false;
    api
      .load()
      .then((res) => {
        if (cancelled) return;
        setSaved(res.data);
        setDraft(res.data);
        if (res.mode) setMode(res.mode);
        const local = localStorage.getItem(DRAFT_KEY);
        if (local) {
          try {
            const parsed = JSON.parse(local);
            if (parsed?.data && !deepEqual(parsed.data, res.data)) setRestore(parsed);
          } catch {
            localStorage.removeItem(DRAFT_KEY);
          }
        }
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.status === 401) return onLogout();
        setLoadError(err);
        setSaved(bundled);
        setDraft(bundled);
      });
    return () => {
      cancelled = true;
    };
  }, [onLogout]);

  const dirty = useMemo(() => saved && draft && !deepEqual(saved, draft), [saved, draft]);

  // Keep an autosave of the draft so nothing is lost on refresh.
  useEffect(() => {
    if (!draft || !saved) return;
    if (dirty) localStorage.setItem(DRAFT_KEY, JSON.stringify({ data: draft, at: Date.now() }));
    else localStorage.removeItem(DRAFT_KEY);
  }, [draft, saved, dirty]);

  useEffect(() => {
    if (!dirty) return undefined;
    const onBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  // Follow the Vercel deployment after publishing.
  useEffect(() => {
    if (!deploy?.sha || ["success", "failure", "error", "timeout"].includes(deploy.state)) return undefined;
    let tries = 0;
    const id = setInterval(async () => {
      tries += 1;
      try {
        const res = await api.status(deploy.sha);
        if (res.state && res.state !== "pending" && res.state !== "unknown") {
          setDeploy((d) => ({ ...d, ...res }));
          if (res.state === "success") notify("🎉 Website is live with your changes!", "success");
          if (res.state === "failure" || res.state === "error")
            notify("Vercel deployment failed. Open the link to see why.", "error");
        }
      } catch {
        /* keep waiting */
      }
      if (tries > 50) setDeploy((d) => ({ ...d, state: "timeout" }));
    }, 6000);
    return () => clearInterval(id);
  }, [deploy?.sha, deploy?.state, notify]);

  const update = useCallback((path, value) => setDraft((d) => setIn(d, path, value)), []);
  const addUpload = useCallback(({ path, dataUrl, base64 }) => {
    setAssets((a) => ({ ...a, [path]: dataUrl }));
    setPending((p) => ({ ...p, [path]: base64 }));
  }, []);
  const resolveAsset = useCallback((src) => assets[src] || src, [assets]);

  const confirmLogout = async () => {
    const message = dirty
      ? "Log out? Your unpublished changes stay saved in this browser and can be restored next time."
      : "Are you sure you want to log out?";
    if (await confirm(message, "Log out")) onLogout();
  };

  const discard = async () => {
    if (await confirm("Discard all unsaved changes?", "Discard")) {
      setDraft(saved);
      setPending({});
      localStorage.removeItem(DRAFT_KEY);
    }
  };

  const publish = async (message) => {
    setPublishOpen(false);
    setPublishing(true);
    try {
      // Only upload files that are still used in the data.
      const json = JSON.stringify(draft);
      const files = Object.entries(pending)
        .filter(([path]) => json.includes(`"${path}"`))
        .map(([path, base64]) => ({ path: `public${path}`, base64 }));
      const res = await api.save({
        data: draft,
        files,
        message: message || "Update portfolio from admin panel",
      });
      setSaved(draft);
      setPending({});
      localStorage.removeItem(DRAFT_KEY);
      if (res.mode === "local") {
        notify("Saved to your computer. Commit & push to publish.", "success");
        setDeploy({ state: "local" });
      } else {
        notify("Saved to GitHub. Vercel is updating your site…", "success");
        setDeploy({ state: "pending", sha: res.sha, commitUrl: res.url });
      }
    } catch (err) {
      if (err.status === 401) {
        notify("Session expired. Please log in again (your changes are kept).", "error");
        onLogout();
      } else {
        notify(err.message, "error");
      }
    } finally {
      setPublishing(false);
    }
  };

  const ctx = useMemo(
    () => ({ draft, update, addUpload, resolveAsset, notify, confirm, replaceDraft: setDraft }),
    [draft, update, addUpload, resolveAsset, notify, confirm],
  );

  if (!draft) {
    return (
      <div className="adm-login">
        <p className="adm-hint">Loading your portfolio…</p>
      </div>
    );
  }

  const current = PANELS.find((p) => p.id === panel);
  const Panel = current.Component;
  const template = getTemplate(draft.theme?.template);

  return (
    <AdminContext.Provider value={ctx}>
      <div className={`adm-shell ${showPreview ? "" : "no-preview"}`}>
        <header className="adm-top">
          <div className="flex items-center gap-2">
            <span className="adm-logo is-sm">✦</span>
            <strong className="adm-hide-sm">Portfolio Admin</strong>
          </div>
          <div className="adm-top-status">
            {publishing ? (
              <span className="adm-pill is-busy">
                ⏳ <span className="adm-hide-sm">Publishing…</span>
              </span>
            ) : dirty ? (
              <span className="adm-pill is-warn" title="Unsaved changes">
                ● <span className="adm-hide-sm">Unsaved changes</span>
              </span>
            ) : deploy?.state === "pending" ? (
              <span className="adm-pill is-busy" title="Deploying to Vercel">
                ⏳ <span className="adm-hide-sm">Deploying to Vercel…</span>
              </span>
            ) : deploy?.state === "success" ? (
              <a
                className="adm-pill is-ok"
                href={deploy.url || "/"}
                target="_blank"
                rel="noopener noreferrer"
              >
                ✓ Live
              </a>
            ) : deploy?.state === "failure" || deploy?.state === "error" ? (
              <a
                className="adm-pill is-error"
                href={deploy.url || deploy.commitUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                ✕ <span className="adm-hide-sm">Deploy failed</span>
              </a>
            ) : (
              <span className="adm-pill is-ok" title="All saved">
                ✓ <span className="adm-hide-sm">All saved</span>
              </span>
            )}
            {deploy?.commitUrl && (
              <a
                className="adm-hint adm-hide-sm hover:underline"
                href={deploy.commitUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View commit
              </a>
            )}
          </div>
          <div className="adm-top-actions">
            <button
              type="button"
              className="adm-btn adm-btn-ghost"
              onClick={() => setShowPreview((v) => !v)}
              title={showPreview ? "Hide preview" : "Preview"}
              aria-label={showPreview ? "Hide preview" : "Preview"}
            >
              {showPreview ? "✕" : "👁"}{" "}
              <span className="adm-hide-sm">{showPreview ? "Hide preview" : "Preview"}</span>
            </button>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="adm-btn adm-btn-ghost adm-hide-sm"
            >
              View site ↗
            </a>
            {dirty && (
              <button
                type="button"
                className="adm-btn adm-btn-ghost"
                onClick={discard}
                title="Discard changes"
                aria-label="Discard changes"
              >
                ↺ <span className="adm-hide-sm">Discard</span>
              </button>
            )}
            <button
              type="button"
              className="adm-btn adm-btn-primary"
              disabled={!dirty || publishing}
              onClick={() => setPublishOpen(true)}
            >
              🚀 Publish
            </button>
            <button
              type="button"
              className="adm-btn adm-btn-ghost"
              onClick={confirmLogout}
              title="Log out"
              aria-label="Log out"
            >
              <FiLogOut aria-hidden="true" />
              <span className="adm-hide-sm">Log out</span>
            </button>
          </div>
        </header>

        <nav className="adm-side" aria-label="Admin sections">
          {PANELS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`adm-side-link ${panel === p.id ? "is-active" : ""}`}
              onClick={() => setPanel(p.id)}
            >
              <span aria-hidden="true">{p.icon}</span>
              <span>{p.label}</span>
            </button>
          ))}
          <div className="adm-side-foot">
            <p className="adm-hint">Template in use</p>
            <button type="button" className="adm-side-template" onClick={() => setPanel("templates")}>
              {template.name}
            </button>
          </div>
        </nav>

        <main className="adm-main">
          <div className="adm-mobile-nav">
            <select
              className="adm-input"
              value={panel}
              onChange={(e) => setPanel(e.target.value)}
              aria-label="Section"
            >
              {PANELS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.icon} {p.label}
                </option>
              ))}
            </select>
          </div>

          {loadError && (
            <div className="adm-alert adm-alert-warn">
              <p>
                <strong>Server se latest data load nahi hua:</strong> {loadError.message}
              </p>
              {loadError.missing && (
                <p className="mt-1">
                  Vercel → Settings → Environment Variables mein ye add karein:{" "}
                  <code>{loadError.missing.join(", ")}</code>. Abhi website ki built-in copy dikh rahi hai.
                </p>
              )}
            </div>
          )}
          {mode === "local" && (
            <div className="adm-alert adm-alert-info">
              <strong>Local mode:</strong> Publish karne par files isi computer par save hongi (GitHub token
              set nahi hai).
            </div>
          )}
          {restore && (
            <div className="adm-alert adm-alert-info flex flex-wrap items-center justify-between gap-3">
              <span>
                Aap ke kuch unsaved changes mile ({new Date(restore.at).toLocaleString()}). Wapas laayein?
              </span>
              <span className="flex gap-2">
                <button
                  type="button"
                  className="adm-btn adm-btn-primary"
                  onClick={() => {
                    setDraft(restore.data);
                    setRestore(null);
                  }}
                >
                  Restore
                </button>
                <button
                  type="button"
                  className="adm-btn adm-btn-ghost"
                  onClick={() => {
                    localStorage.removeItem(DRAFT_KEY);
                    setRestore(null);
                  }}
                >
                  No
                </button>
              </span>
            </div>
          )}

          <h2 className="adm-title">
            <span aria-hidden="true">{current.icon}</span> {current.label}
          </h2>
          <Panel />
        </main>

        {showPreview && <Preview draft={draft} assets={assets} device={device} onDevice={setDevice} />}
      </div>

      <Toasts toasts={toasts} />
      <ConfirmDialog
        state={confirmState}
        onClose={(ok) => {
          confirmState?.resolve(ok);
          setConfirmState(null);
        }}
      />
      <PublishDialog
        open={publishOpen}
        mode={mode}
        changes={Object.keys(pending).length}
        onCancel={() => setPublishOpen(false)}
        onPublish={publish}
      />
    </AdminContext.Provider>
  );
};

export default function AdminApp({ gate, totp }) {
  const [auth, setAuth] = useState(undefined); // undefined = checking, null = logged out

  useEffect(() => {
    setGate(gate);
    document.title = "Admin · Portfolio";
    setFavicon("/icons/admin.svg", { appleTouch: "/icons/admin-180.png" });
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex, nofollow";
    document.head.appendChild(robots);
    // Already logged in? (the session cookie is httpOnly, so ask the server)
    api
      .session()
      .then((res) => setAuth(res.loggedIn ? { mode: res.mode } : null))
      .catch(() => setAuth(null));
    return () => robots.remove();
  }, [gate]);

  const logout = useCallback(() => {
    api.logout().catch(() => {});
    setAuth(null);
  }, []);

  if (auth === undefined) return <div className="adm-login" />;
  if (!auth) return <Login totp={totp} onLogin={(res) => setAuth({ mode: res.mode })} />;
  return <Editor mode={auth.mode} onLogout={logout} />;
}
