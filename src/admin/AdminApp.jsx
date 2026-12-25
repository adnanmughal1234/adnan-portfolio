import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  FiAlertCircle,
  FiArrowLeft,
  FiBriefcase,
  FiCheck,
  FiCheckCircle,
  FiCpu,
  FiDroplet,
  FiExternalLink,
  FiEye,
  FiEyeOff,
  FiFileText,
  FiFolder,
  FiInfo,
  FiLayers,
  FiLayout,
  FiLink,
  FiLoader,
  FiLogOut,
  FiMail,
  FiMonitor,
  FiMoon,
  FiRotateCcw,
  FiSliders,
  FiSmartphone,
  FiSun,
  FiTablet,
  FiUploadCloud,
  FiUser,
} from "react-icons/fi";
import bundled from "../data/portfolio.json";
import { getTemplate } from "../templates/registry";
import { loadFonts } from "../templates/theme";
import { api, setGate } from "./api";
import { setFavicon } from "../favicon";
import { AdminContext, EyeButton } from "./fields";
import { Logo, OpeningScreen, PanelSkeleton } from "./Loading";
import { isAdminTheme, nextAdminTheme } from "./themes";
import { deepEqual, mergeEdits, setIn } from "./utils";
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
import { AppearancePanel } from "./panels/Appearance";
import { DesignPanel, TemplatesPanel } from "./panels/Design";
import "./admin.css";

const DRAFT_KEY = "portfolio-admin-draft";
const THEME_KEY = "portfolio-admin-theme";

/** Look of the admin only (the website is not affected). Remembered in this browser. */
function useAdminTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return isAdminTheme(saved) ? saved : "light";
    } catch {
      return "light";
    }
  });
  useLayoutEffect(() => {
    document.documentElement.dataset.adminTheme = theme;
    return () => {
      delete document.documentElement.dataset.adminTheme;
    };
  }, [theme]);
  const choose = useCallback((id) => {
    setTheme(id);
    try {
      localStorage.setItem(THEME_KEY, id);
    } catch {
      /* storage is blocked: the choice lasts until the page is closed */
    }
  }, []);
  return [theme, choose];
}

/** Quick button: each press moves to the next theme. */
const ThemeButton = ({ theme, onTheme, className = "" }) => {
  const next = nextAdminTheme(theme);
  const label = `Switch to ${next.label.toLowerCase()} theme`;
  const ThemeIcon = theme === "light" ? FiSun : FiMoon;
  return (
    <button
      type="button"
      className={`adm-btn adm-btn-quiet ${className}`}
      onClick={() => onTheme(next.id)}
      title={label}
      aria-label={label}
    >
      <ThemeIcon aria-hidden="true" />
    </button>
  );
};

/** Sidebar groups. Every icon comes from the same outline set (Feather), so the panel looks consistent. */
const PANEL_GROUPS = [
  {
    label: "Design",
    panels: [
      {
        id: "templates",
        label: "Templates",
        hint: "Choose the design of your website.",
        Icon: FiLayout,
        Component: TemplatesPanel,
      },
      {
        id: "design",
        label: "Colors & fonts",
        hint: "Adjust the template you are using.",
        Icon: FiDroplet,
        Component: DesignPanel,
      },
    ],
  },
  {
    label: "Content",
    panels: [
      {
        id: "profile",
        label: "Profile & hero",
        hint: "Your name, role, photo and first screen.",
        Icon: FiUser,
        Component: ProfilePanel,
      },
      {
        id: "about",
        label: "About",
        hint: "Your introduction and key numbers.",
        Icon: FiFileText,
        Component: AboutPanel,
      },
      {
        id: "experience",
        label: "Experience",
        hint: "Jobs and education.",
        Icon: FiBriefcase,
        Component: ExperiencePanel,
      },
      {
        id: "skills",
        label: "Skills",
        hint: "Skill cards and skill groups.",
        Icon: FiLayers,
        Component: SkillsPanel,
      },
      {
        id: "automation",
        label: "Automation",
        hint: "Automation cards and your testing process.",
        Icon: FiCpu,
        Component: AutomationPanel,
      },
      {
        id: "projects",
        label: "Projects",
        hint: "The work you want to show.",
        Icon: FiFolder,
        Component: ProjectsPanel,
      },
      {
        id: "social",
        label: "Links & resume",
        hint: "Resume file and social profiles.",
        Icon: FiLink,
        Component: SocialPanel,
      },
      {
        id: "contact",
        label: "Contact",
        hint: "Text of the contact form.",
        Icon: FiMail,
        Component: ContactPanel,
      },
    ],
  },
  {
    label: "Settings",
    panels: [
      {
        id: "settings",
        label: "Sections & SEO",
        hint: "Menu, search results, backup and security.",
        Icon: FiSliders,
        Component: SettingsPanel,
      },
      {
        id: "appearance",
        label: "Admin theme",
        hint: "How this admin panel looks to you.",
        Icon: FiMoon,
        Component: AppearancePanel,
      },
    ],
  },
];
const PANELS = PANEL_GROUPS.flatMap((g) => g.panels);

const DEVICES = [
  { id: "desktop", label: "Desktop", Icon: FiMonitor, width: 1280 },
  { id: "tablet", label: "Tablet", Icon: FiTablet, width: 820 },
  { id: "mobile", label: "Mobile", Icon: FiSmartphone, width: 390 },
];

/** Small status in the top bar: icon + text (icon only on phones). */
const Status = ({ type, icon: StatusIcon, label, href }) => {
  const content = (
    <>
      <StatusIcon className={type === "busy" ? "adm-spin" : ""} aria-hidden="true" />
      <span className="adm-hide-sm">{label}</span>
    </>
  );
  const props = { className: `adm-pill is-${type}`, title: label, "aria-label": label };
  return href ? (
    <a {...props} href={href} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <span {...props} role="status">
      {content}
    </span>
  );
};

/* ---------------- Login ---------------- */

const Login = ({ onLogin, totp, theme, onTheme }) => {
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
      <ThemeButton theme={theme} onTheme={onTheme} className="adm-login-theme" />
      <form onSubmit={submit} className="adm-login-card">
        <Logo />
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
        <a href="/" className="adm-back">
          <FiArrowLeft aria-hidden="true" /> Back to website
        </a>
      </form>
    </div>
  );
};

/* ---------------- Dialogs & toasts ---------------- */

const TOAST_ICONS = { success: FiCheckCircle, error: FiAlertCircle, info: FiInfo };

const Toasts = ({ toasts }) => (
  <div className="adm-toasts" aria-live="polite">
    {toasts.map((t) => {
      const ToastIcon = TOAST_ICONS[t.type] || FiInfo;
      return (
        <div key={t.id} className={`adm-toast is-${t.type}`}>
          <ToastIcon aria-hidden="true" />
          <span>{t.message}</span>
        </div>
      );
    })}
  </div>
);

const ConfirmDialog = ({ state, onClose }) => {
  if (!state) return null;
  // With two real choices (`cancelLabel`), a click outside must not pick one of them.
  return (
    <div className="adm-modal-backdrop" onClick={() => !state.cancelLabel && onClose(false)}>
      <div className="adm-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <p className="text-base font-semibold">{state.message}</p>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" className="adm-btn adm-btn-ghost" onClick={() => onClose(false)} autoFocus>
            {state.cancelLabel || "Cancel"}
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
            <FiUploadCloud aria-hidden="true" /> Publish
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
              <d.Icon aria-hidden="true" />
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

/** "skillsSection" -> "Skills section" */
const sectionName = (key) => {
  const words = key.replace(/([A-Z])/g, " $1").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

const Editor = ({ mode: initialMode, onLogout, theme, onTheme }) => {
  const [saved, setSaved] = useState(null);
  const [draft, setDraft] = useState(null);
  const [version, setVersion] = useState(null); // version of the website data that `saved` holds
  const [mode, setMode] = useState(initialMode);
  const [loadError, setLoadError] = useState(null);
  const [restore, setRestore] = useState(null);
  const [assets, setAssets] = useState({}); // path -> data URL (not deployed yet)
  const [pending, setPending] = useState({}); // path -> base64 (to upload)
  const [panel, setPanel] = useState("templates");
  const [device, setDevice] = useState("desktop");
  const [showPreview, setShowPreview] = useState(() => window.matchMedia("(min-width: 1101px)").matches);
  const [skeleton, setSkeleton] = useState(true); // on top until it has faded into the panel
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
    (message, confirmLabel, cancelLabel) =>
      new Promise((resolve) => setConfirmState({ message, confirmLabel, cancelLabel, resolve })),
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
        setVersion(res.sha);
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
    if (dirty) localStorage.setItem(DRAFT_KEY, JSON.stringify({ data: draft, base: saved, at: Date.now() }));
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
          if (res.state === "success") notify("Your changes are live.", "success");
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

  /** The newest website data with the edits that started from `base` on top of it. */
  const catchUp = async (base, edited, latest) => {
    const parts = new Set();
    const merged = mergeEdits(base, edited, latest, ([key], mine) => {
      parts.add(sectionName(key));
      return mine;
    });
    if (!parts.size) return merged;
    const keepMine = await confirm(
      `These parts were also changed on the website: ${[...parts].join(", ")}. Which version do you want to keep?`,
      "My version",
      "Website version",
    );
    return keepMine ? merged : mergeEdits(base, edited, latest, (path, mine, website) => website);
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
        baseSha: version,
        files,
        message: message || "Update portfolio from admin panel",
      });
      setSaved(draft);
      setVersion(res.dataSha);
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
      } else if (err.status === 409 && err.latest) {
        // Someone published after this page was opened: nothing was sent, catch up first.
        const merged = await catchUp(saved, draft, err.latest.data);
        setSaved(err.latest.data);
        setVersion(err.latest.sha);
        setDraft(merged);
        notify(
          deepEqual(merged, err.latest.data)
            ? "Kept the website version. There is nothing to publish."
            : "The website had newer changes. Your edits are now on top of them. Publish again.",
        );
      } else {
        notify(err.message, "error");
      }
    } finally {
      setPublishing(false);
    }
  };

  const ctx = useMemo(
    () => ({
      draft,
      update,
      addUpload,
      resolveAsset,
      notify,
      confirm,
      replaceDraft: setDraft,
      theme,
      onTheme,
    }),
    [draft, update, addUpload, resolveAsset, notify, confirm, theme, onTheme],
  );

  const hideSkeleton = useCallback(() => setSkeleton(false), []);

  if (!draft) {
    return <PanelSkeleton preview={showPreview} />;
  }

  const current = PANELS.find((p) => p.id === panel);
  const Panel = current.Component;
  const template = getTemplate(draft.theme?.template);

  return (
    <AdminContext.Provider value={ctx}>
      {skeleton && <PanelSkeleton preview={showPreview} onGone={hideSkeleton} />}
      <div className={`adm-shell ${showPreview ? "" : "no-preview"}`}>
        <header className="adm-top">
          <div className="flex items-center gap-2">
            <Logo small />
            <strong className="adm-brand adm-hide-sm">Portfolio Admin</strong>
          </div>
          <div className="adm-top-status">
            {publishing ? (
              <Status type="busy" icon={FiLoader} label="Publishing…" />
            ) : dirty ? (
              <Status type="warn" icon={FiAlertCircle} label="Unsaved changes" />
            ) : deploy?.state === "pending" ? (
              <Status type="busy" icon={FiLoader} label="Deploying to Vercel…" />
            ) : deploy?.state === "success" ? (
              <Status type="ok" icon={FiCheckCircle} label="Live" href={deploy.url || "/"} />
            ) : deploy?.state === "failure" || deploy?.state === "error" ? (
              <Status
                type="error"
                icon={FiAlertCircle}
                label="Deploy failed"
                href={deploy.url || deploy.commitUrl}
              />
            ) : (
              <Status type="ok" icon={FiCheck} label="All saved" />
            )}
            {deploy?.commitUrl && (
              <a
                className="adm-commit adm-hide-sm"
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
              className="adm-btn adm-btn-quiet"
              onClick={() => setShowPreview((v) => !v)}
              title={showPreview ? "Hide preview" : "Preview"}
              aria-label={showPreview ? "Hide preview" : "Preview"}
            >
              {showPreview ? <FiEyeOff aria-hidden="true" /> : <FiEye aria-hidden="true" />}
              <span className="adm-hide-sm">{showPreview ? "Hide preview" : "Preview"}</span>
            </button>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="adm-btn adm-btn-quiet adm-hide-sm"
              title="View site"
              aria-label="View site"
            >
              <FiExternalLink aria-hidden="true" />
              <span className="adm-hide-sm">View site</span>
            </a>
            <ThemeButton theme={theme} onTheme={onTheme} />
            <span className="adm-divider adm-hide-sm" aria-hidden="true" />
            {dirty && (
              <button
                type="button"
                className="adm-btn adm-btn-ghost"
                onClick={discard}
                title="Discard changes"
                aria-label="Discard changes"
              >
                <FiRotateCcw aria-hidden="true" />
                <span className="adm-hide-sm">Discard</span>
              </button>
            )}
            <button
              type="button"
              className="adm-btn adm-btn-primary"
              disabled={!dirty || publishing}
              onClick={() => setPublishOpen(true)}
            >
              <FiUploadCloud aria-hidden="true" /> Publish
            </button>
            <span className="adm-divider adm-hide-sm" aria-hidden="true" />
            <button
              type="button"
              className="adm-btn adm-btn-quiet"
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
          {PANEL_GROUPS.map((group) => (
            <div key={group.label} className="adm-side-group">
              <p className="adm-side-label">{group.label}</p>
              {group.panels.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`adm-side-link ${panel === p.id ? "is-active" : ""}`}
                  aria-current={panel === p.id ? "page" : undefined}
                  onClick={() => setPanel(p.id)}
                >
                  <p.Icon aria-hidden="true" />
                  <span>{p.label}</span>
                </button>
              ))}
            </div>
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
              {PANEL_GROUPS.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.panels.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </optgroup>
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
                {!restore.base &&
                  " Ye purana draft hai: is ke baad site par hui tabdeeliyan bhi wapas purani ho sakti hain."}
              </span>
              <span className="flex gap-2">
                <button
                  type="button"
                  className="adm-btn adm-btn-primary"
                  onClick={async () => {
                    setRestore(null);
                    // Drafts saved by older versions of the panel have no `base`.
                    setDraft(restore.base ? await catchUp(restore.base, restore.data, saved) : restore.data);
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

          <header className="adm-page-head">
            <h2 className="adm-title">{current.label}</h2>
            <p>{current.hint}</p>
          </header>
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
  const [theme, setTheme] = useAdminTheme();
  const [auth, setAuth] = useState(undefined); // undefined = checking, null = logged out

  useEffect(() => loadFonts(["Inter"]), []);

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

  if (auth === undefined) return <OpeningScreen />;
  if (!auth)
    return (
      <Login theme={theme} onTheme={setTheme} totp={totp} onLogin={(res) => setAuth({ mode: res.mode })} />
    );
  return <Editor theme={theme} onTheme={setTheme} mode={auth.mode} onLogout={logout} />;
}
