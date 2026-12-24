import React, { useEffect, useId, useState } from "react";
import { FiDownload, FiUpload } from "react-icons/fi";
import { api } from "../api";
import { SOCIAL_ICONS, TOPIC_ICONS } from "../../components/ui/Icon";
import Icon from "../../components/ui/Icon";
import {
  Card,
  EyeButton,
  Field,
  Grid,
  ImageInput,
  ListEditor,
  SecretInput,
  TagsInput,
  Text,
  Toggle,
  useAdmin,
  useField,
} from "../fields";
import { uid } from "../utils";

const YEARS_HINT = "Tip: write {years} anywhere and it becomes your years of experience automatically.";

export const ProfilePanel = () => (
  <>
    <Card title="Basic info" description="Your name and role appear at the top of every template.">
      <Grid>
        <Text path={["profile", "name"]} label="Full name" />
        <Text
          path={["profile", "shortName"]}
          label="Short name"
          hint="Used in the Terminal and Code Editor templates."
        />
        <Text path={["profile", "role"]} label="Role / job title" placeholder="SQA Engineer" />
        <Text path={["profile", "experienceYears"]} label="Years of experience" type="number" />
        <Text path={["profile", "location"]} label="Location" placeholder="Lahore, Pakistan" />
        <Text path={["profile", "email"]} label="Email" type="email" />
      </Grid>
      <Text
        path={["profile", "tagline"]}
        label="Tagline"
        placeholder="Manual & Automation Testing | Web, Mobile & API"
      />
      <Text
        path={["profile", "availability"]}
        label="Availability badge"
        hint="Leave empty to hide the green badge."
        placeholder="Open to new opportunities"
      />
    </Card>
    <Card
      title="Photo"
      description="Shown in templates that have a photo (Bento, Midnight, Clay, Brutal, CV…). Without one, your initials are shown."
    >
      <ImageInput path={["profile", "avatar"]} name="avatar" maxSize={800} round />
    </Card>
    <Card title="Hero (first screen)" description={YEARS_HINT}>
      <Grid>
        <Text path={["hero", "greeting"]} label="Greeting" />
        <Text path={["hero", "headline"]} label="Headline" />
      </Grid>
      <Text path={["hero", "intro"]} label="Intro paragraph" multiline rows={5} />
      <Grid>
        <Text path={["hero", "primaryCta", "label"]} label="Main button text" />
        <Text
          path={["hero", "primaryCta", "href"]}
          label="Main button link"
          hint="#work scrolls to Work, or any https:// link."
        />
        <Text path={["hero", "secondaryCta", "label"]} label="Second button text" />
        <Text path={["hero", "secondaryCta", "href"]} label="Second button link" />
      </Grid>
    </Card>
  </>
);

export const AboutPanel = () => (
  <>
    <Card title="About me" description={YEARS_HINT}>
      <Text path={["about", "title"]} label="Section title" />
      <Text path={["about", "lead"]} label="Big intro line" multiline rows={2} />
      <Text path={["about", "body"]} label="About text" multiline rows={7} />
      <Text
        path={["about", "highlight"]}
        label="Highlighted words"
        hint="These words get the accent color inside the About text."
      />
    </Card>
    <ListEditor
      path={["stats"]}
      title="Numbers / stats"
      description="Small number cards, e.g. 2+ years experience. Shown in Bento, Midnight, Brutal and more."
      itemLabel={(s) => `${s.value || ""} ${s.label || ""}`.trim()}
      newItem={() => ({ id: uid("stat"), value: "10+", label: "New stat" })}
      addLabel="Add stat"
      renderItem={(p) => (
        <Grid>
          <Text path={[...p, "value"]} label="Number" placeholder="7+" />
          <Text path={[...p, "label"]} label="Label" placeholder="Products tested" />
        </Grid>
      )}
    />
  </>
);

export const ExperiencePanel = () => (
  <>
    <Card title="Section text">
      <Grid>
        <Text path={["experienceSection", "title"]} label="Title" />
        <Text path={["experienceSection", "subtitle"]} label="Subtitle" />
      </Grid>
    </Card>
    <ListEditor
      path={["experience"]}
      title="Jobs"
      description="Newest first. Use the arrows to reorder."
      itemLabel={(e) => [e.role, e.company].filter(Boolean).join(" · ")}
      newItem={() => ({
        id: uid("job"),
        role: "New role",
        company: "",
        location: "",
        period: "",
        description: "",
        highlights: [],
      })}
      addLabel="Add job"
      renderItem={(p) => (
        <>
          <Grid>
            <Text path={[...p, "role"]} label="Role" />
            <Text path={[...p, "company"]} label="Company" />
            <Text path={[...p, "period"]} label="Period" placeholder="Aug 2024 – Present" />
            <Text path={[...p, "location"]} label="Location" />
          </Grid>
          <Text path={[...p, "description"]} label="Short summary" multiline rows={2} />
          <HighlightsEditor path={[...p, "highlights"]} />
        </>
      )}
    />
    <ListEditor
      path={["education"]}
      title="Education"
      itemLabel={(e) => [e.degree, e.school].filter(Boolean).join(" · ")}
      newItem={() => ({ id: uid("edu"), degree: "Degree", school: "", period: "" })}
      addLabel="Add education"
      renderItem={(p) => (
        <>
          <Grid cols={2}>
            <Text path={[...p, "degree"]} label="Degree" />
            <Text path={[...p, "school"]} label="School / University" />
            <Text path={[...p, "period"]} label="Years" placeholder="2020 – 2024" />
            <Text path={[...p, "grade"]} label="Grade / CGPA (optional)" placeholder="3.4 / 4" />
          </Grid>
          <TagsInput
            path={[...p, "courses"]}
            label="Key courses (optional)"
            placeholder="e.g. Software Testing"
          />
        </>
      )}
    />
  </>
);

/** Bullet points: one per line. */
const HighlightsEditor = ({ path }) => {
  const [list = [], setList] = useField(path);
  return (
    <div className="adm-field">
      <label className="adm-label">Key points (one per line)</label>
      <textarea
        className="adm-input"
        rows={4}
        value={list.join("\n")}
        onChange={(e) => setList(e.target.value.split("\n"))}
        onBlur={(e) =>
          setList(
            e.target.value
              .split("\n")
              .map((l) => l.trim())
              .filter(Boolean),
          )
        }
      />
    </div>
  );
};

export const SkillsPanel = () => (
  <>
    <Card title="Section text">
      <Grid>
        <Text path={["skillsSection", "title"]} label="Title" />
        <Text path={["skillsSection", "subtitle"]} label="Subtitle" />
      </Grid>
    </Card>
    <ListEditor
      path={["skills"]}
      title="Skills"
      description="Icon is optional. Square PNG / WebP / SVG works best."
      itemLabel={(s) => s.label}
      newItem={() => ({ id: uid("skill"), label: "New skill", icon: "" })}
      addLabel="Add skill"
      renderItem={(p, item) => (
        <Grid>
          <Text path={[...p, "label"]} label="Skill name" />
          <ImageInput path={[...p, "icon"]} label="Icon" maxSize={200} name={`skill-${item.label}`} />
        </Grid>
      )}
    />
    <Card title="Skill groups section">
      <SkillGroupsToggle />
      <Text path={["skillsSection", "groupsTitle"]} label="Heading above the groups" />
    </Card>
    <ListEditor
      path={["skillGroups"]}
      title="Skill groups"
      description="Skills by category, shown as one slim row under the skill cards. Three short groups look best."
      itemLabel={(g) => g.label}
      newItem={() => ({ id: uid("group"), icon: "testing", label: "New group", items: [] })}
      addLabel="Add group"
      renderItem={(p) => (
        <>
          <Text path={[...p, "label"]} label="Group name" />
          <TagsInput path={[...p, "items"]} label="Skills in this group" />
          <IconSelect path={[...p, "icon"]} icons={TOPIC_ICONS} />
        </>
      )}
    />
  </>
);

/** Shows or hides the skill groups on the site; the data is kept either way. */
const SkillGroupsToggle = () => {
  const [shown, setShown] = useField(["skillsSection", "showGroups"]);
  return (
    <Toggle
      label="Show skill groups on the site"
      hint="A slim row under the skill cards. If you turn it off, your groups stay saved here."
      checked={shown !== false}
      onChange={setShown}
    />
  );
};

export const AutomationPanel = () => (
  <>
    <Card title="Section text">
      <Grid>
        <Text path={["automation", "title"]} label="Title" />
        <Text path={["automation", "subtitle"]} label="Subtitle" />
      </Grid>
    </Card>
    <ListEditor
      path={["automation", "items"]}
      title="Automation cards"
      description="What you automate or test with tools."
      itemLabel={(a) => a.title}
      newItem={() => ({
        id: uid("automation"),
        icon: "automation",
        title: "New card",
        description: "",
        tags: [],
      })}
      addLabel="Add card"
      renderItem={(p) => (
        <>
          <Text path={[...p, "title"]} label="Title" />
          <Text path={[...p, "description"]} label="Description" multiline rows={3} />
          <TagsInput path={[...p, "tags"]} label="Tools" hint="e.g. Selenium WebDriver, Java" />
          <IconSelect path={[...p, "icon"]} icons={TOPIC_ICONS} />
        </>
      )}
    />
    <Card title="Process title">
      <Text path={["automation", "processTitle"]} label="Heading above the steps" />
    </Card>
    <ListEditor
      path={["automation", "process"]}
      title="Process steps"
      description="How you test a release, step by step."
      itemLabel={(s) => s.title}
      newItem={() => ({ id: uid("step"), title: "New step", text: "" })}
      addLabel="Add step"
      renderItem={(p) => (
        <>
          <Text path={[...p, "title"]} label="Step" />
          <Text path={[...p, "text"]} label="Details" multiline rows={2} />
        </>
      )}
    />
  </>
);

export const ProjectsPanel = () => (
  <>
    <Card title="Section text">
      <Grid>
        <Text path={["workSection", "title"]} label="Title" />
        <Text path={["workSection", "subtitle"]} label="Subtitle" />
        <Text path={["workSection", "liveLabel"]} label="“Live” button text" />
        <Text path={["workSection", "codeLabel"]} label="“Code” button text" />
      </Grid>
    </Card>
    <ListEditor
      path={["projects"]}
      title="Projects"
      description="The first project is “featured” in the Bento templates."
      itemLabel={(p) => p.name}
      newItem={() => ({
        id: uid("project"),
        name: "New project",
        description: "",
        tags: [],
        image: "",
        live: "",
        github: "",
      })}
      addLabel="Add project"
      renderItem={(p, item) => (
        <>
          <Grid>
            <Text path={[...p, "name"]} label="Project name" />
            <Text path={[...p, "live"]} label="Live link" placeholder="https://" />
          </Grid>
          <Text path={[...p, "description"]} label="Short description" multiline rows={3} />
          <Grid>
            <TagsInput path={[...p, "tags"]} label="Tags" hint="e.g. Web, Android, iOS" />
            <Text
              path={[...p, "github"]}
              label="Code link (optional)"
              hint="Leave empty to hide the Code button."
              placeholder="https://github.com/..."
            />
          </Grid>
          <ImageInput
            path={[...p, "image"]}
            label="Screenshot"
            hint="Landscape screenshot, about 1600px wide is perfect."
            name={item.name}
          />
        </>
      )}
    />
  </>
);

export const SocialPanel = () => (
  <>
    <Card
      title="Resume / CV"
      description="Used by the Resume buttons. Upload a PDF or paste a Google Drive link."
    >
      <ImageInput path={["profile", "resumeUrl"]} name="resume" accept="application/pdf" pdf />
      <Text path={["nav", "resume"]} label="Resume button text" />
    </Card>
    <ListEditor
      path={["socialLinks"]}
      title="Social links"
      itemLabel={(s) => s.label}
      newItem={() => ({
        id: uid("link"),
        label: "Website",
        icon: "website",
        href: "https://",
        color: "#22d3ee",
      })}
      addLabel="Add link"
      renderItem={(p, item) => (
        <>
          <Grid>
            <Text path={[...p, "label"]} label="Label" />
            <IconSelect path={[...p, "icon"]} />
          </Grid>
          <Text path={[...p, "href"]} label="Link" hint="For email use: mailto:you@example.com" />
          <ColorField path={[...p, "color"]} label="Glow color (Cosmic template)" />
        </>
      )}
    />
  </>
);

const IconSelect = ({ path, icons = SOCIAL_ICONS }) => {
  const [value, setValue] = useField(path);
  return (
    <div className="adm-field">
      <span className="adm-label">Icon</span>
      <div className="adm-icon-grid">
        {icons.map((name) => (
          <button
            key={name}
            type="button"
            title={name}
            aria-label={name}
            aria-pressed={value === name}
            className={value === name ? "is-active" : ""}
            onClick={() => setValue(name)}
          >
            <Icon name={name} size={18} />
          </button>
        ))}
      </div>
    </div>
  );
};

const ColorField = ({ path, label }) => {
  const [value, setValue] = useField(path);
  return (
    <div className="adm-field">
      <span className="adm-label">{label}</span>
      <div className="adm-color">
        <input type="color" value={value || "#000000"} onChange={(e) => setValue(e.target.value)} />
        <input
          className="adm-input adm-input-sm"
          value={value || ""}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
    </div>
  );
};

export const ContactPanel = () => (
  <Card
    title="Contact section"
    description="The form sends emails with EmailJS (keys are set in Vercel environment variables, see README)."
  >
    <Grid>
      <Text path={["contactSection", "eyebrow"]} label="Small label" />
      <Text path={["contactSection", "title"]} label="Title" />
    </Grid>
    <Text path={["contactSection", "subtitle"]} label="Subtitle" />
    <Grid>
      <Text path={["contactSection", "submitLabel"]} label="Button text" />
      <Text path={["contactSection", "sendingLabel"]} label="While sending" />
      <Text path={["contactSection", "successMessage"]} label="Success message" />
      <Text path={["contactSection", "errorMessage"]} label="Error message" />
    </Grid>
  </Card>
);

const SECTION_LABELS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "automation", label: "Automation" },
  { id: "work", label: "Work / Projects" },
  { id: "contact", label: "Contact" },
];

export const SettingsPanel = () => {
  const { draft, update } = useAdmin();
  return (
    <>
      <Card title="Show / hide sections" description="Hidden sections disappear from the page and the menu.">
        {SECTION_LABELS.map(({ id, label }) => (
          <Toggle
            key={id}
            label={label}
            checked={draft.sections?.[id] !== false}
            onChange={(on) => update(["sections", id], on)}
          />
        ))}
      </Card>
      <Card
        title="Show / hide menu links"
        description="Turn a link off to keep the menu short. The section itself stays on the page."
      >
        {SECTION_LABELS.map(({ id, label }) => (
          <Toggle
            key={id}
            label={label}
            checked={draft.menu?.[id] !== false}
            onChange={(on) => update(["menu", id], on)}
          />
        ))}
      </Card>
      <Card title="Menu labels">
        <Grid cols={3}>
          {["home", "about", "experience", "skills", "automation", "work", "contact"].map((id) => (
            <Text key={id} path={["nav", id]} label={id[0].toUpperCase() + id.slice(1)} />
          ))}
        </Grid>
      </Card>
      <Card title="Google / SEO" description="What people see in Google results and when the link is shared.">
        <Text path={["meta", "title"]} label="Page title" />
        <Text path={["meta", "description"]} label="Description" multiline rows={3} />
        <ImageInput
          path={["meta", "favicon"]}
          label="Tab icon (favicon)"
          hint='Square image (PNG works best). Leave empty to use the default "MA" icon.'
          maxSize={256}
          name="favicon"
        />
      </Card>
      <Card title="Footer">
        <Text path={["footer", "text"]} label="Footer text" />
      </Card>
      <Card title="Backup" description="Download all your data as a file, or load a backup.">
        <BackupTools />
      </Card>
      <AdminPathCard />
      <PasswordCard />
    </>
  );
};

const BackupTools = () => {
  const { draft, replaceDraft, notify } = useAdmin();
  const download = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const load = async (file) => {
    try {
      const json = JSON.parse(await file.text());
      if (!json.profile || !json.theme) throw new Error("This is not a portfolio backup file.");
      replaceDraft(json);
      notify("Backup loaded. Check the preview, then Publish.", "success");
    } catch (err) {
      notify(err.message, "error");
    }
  };
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" className="adm-btn adm-btn-soft" onClick={download}>
        <FiDownload aria-hidden="true" /> Download backup
      </button>
      <label className="adm-btn adm-btn-ghost cursor-pointer">
        <FiUpload aria-hidden="true" /> Load backup
        <input
          type="file"
          accept="application/json"
          hidden
          onChange={(e) => e.target.files?.[0] && load(e.target.files[0])}
        />
      </label>
    </div>
  );
};

/** Change the secret admin address (saved on the server, not with the portfolio data). */
const AdminPathCard = () => {
  const { notify } = useAdmin();
  const ids = { path: useId(), pw: useId(), code: useId() };
  const [info, setInfo] = useState(null);
  const [newPath, setNewPath] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const [showCurrent, setShowCurrent] = useState(false);
  const current = window.location.pathname;
  const masked = (p) => `${window.location.origin}/${"•".repeat(Math.max(6, p.length - 1))}`;

  useEffect(() => {
    api
      .adminPathInfo()
      .then(setInfo)
      .catch(() => setInfo({ source: "unknown" }));
  }, []);

  const slug = newPath
    .trim()
    .toLowerCase()
    .replace(/^\/+/, "")
    .replace(/[^a-z0-9-]/g, "-");
  const valid = /^[a-z0-9][a-z0-9-]{5,63}$/.test(slug);
  const fixed = info?.source === "env";

  const submit = async (e) => {
    e.preventDefault();
    if (!valid || !password || busy) return;
    setBusy(true);
    try {
      const res = await api.changeAdminPath(`/${slug}`, password, code);
      setPassword("");
      setCode("");
      setDone(res);
      if (res.mode === "local") {
        notify("Admin address changed. Opening the new address…", "success");
        setTimeout(() => window.location.assign(res.path), 1500);
      } else {
        notify("Admin address saved. It goes live in 1–2 minutes.", "success");
      }
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card
      title="Admin address"
      description="The secret address where this admin panel opens. Any other address shows the normal website."
    >
      <div className="adm-hint flex items-center gap-1">
        <span>Current address:</span>
        <div className="relative pr-9">
          <b className="break-all">{showCurrent ? window.location.origin + current : masked(current)}</b>
          <EyeButton shown={showCurrent} onToggle={() => setShowCurrent((v) => !v)} label="admin address" />
        </div>
      </div>
      {fixed ? (
        <p className="adm-hint">
          This address is fixed by <code>ADMIN_PATH</code> in Vercel. Remove that variable to change it here.
        </p>
      ) : done ? (
        <div className="adm-hint">
          <p>
            New address: <b>{window.location.origin + done.path}</b> (bookmark it).
          </p>
          {done.mode === "github" && (
            <p>
              It starts working after Vercel finishes deploying (1–2 minutes). Until then the old address
              keeps working. After that you will need to log in again at the new address.
            </p>
          )}
        </div>
      ) : (
        <form onSubmit={submit}>
          <Field
            id={ids.path}
            label="New address"
            hint="6–64 characters: small letters, numbers and dashes. Harder to guess = safer."
          >
            <div className="flex items-center gap-1">
              <span className="adm-hint whitespace-nowrap">{window.location.origin}/</span>
              <SecretInput
                id={ids.path}
                label="new address"
                value={newPath}
                placeholder="my-panel-7k2x"
                autoComplete="off"
                spellCheck={false}
                onChange={(e) => setNewPath(e.target.value)}
              />
            </div>
          </Field>
          <Grid>
            <Field id={ids.pw} label="Current password (to confirm)">
              <SecretInput
                id={ids.pw}
                label="password"
                value={password}
                autoComplete="current-password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>
            {info?.totp && (
              <Field id={ids.code} label="Authenticator code">
                <input
                  id={ids.code}
                  className="adm-input"
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  autoComplete="one-time-code"
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                />
              </Field>
            )}
          </Grid>
          <button
            type="submit"
            className="adm-btn adm-btn-primary"
            disabled={!valid || !password || (info?.totp && code.length !== 6) || busy}
          >
            {busy ? "Saving…" : "Change address"}
          </button>
        </form>
      )}
    </Card>
  );
};

/** Change the admin password: current one, new one twice (+ 2FA code if on). */
const PasswordCard = () => {
  const { notify } = useAdmin();
  const ids = { cur: useId(), next: useId(), again: useId(), code: useId() };
  const [totp, setTotp] = useState(false);
  const [form, setForm] = useState({ cur: "", next: "", again: "", code: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(null);
  const set = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: k === "code" ? e.target.value.replace(/\D/g, "") : e.target.value }));

  useEffect(() => {
    api
      .adminPathInfo()
      .then((r) => setTotp(Boolean(r.totp)))
      .catch(() => {});
  }, []);

  const tooShort = form.next.length > 0 && form.next.length < 12;
  const mismatch = form.again.length > 0 && form.again !== form.next;
  const same = form.next.length > 0 && form.next === form.cur;
  const ready =
    form.cur &&
    form.next.length >= 12 &&
    form.again === form.next &&
    !same &&
    (!totp || form.code.length === 6);

  const submit = async (e) => {
    e.preventDefault();
    if (!ready || busy) return;
    setBusy(true);
    try {
      const res = await api.changePassword(form.cur, form.next, form.code);
      setForm({ cur: "", next: "", again: "", code: "" });
      setDone(res);
      if (res.mode === "local") {
        notify("Password changed. Please log in with the new password.", "success");
        setTimeout(() => window.location.reload(), 1800);
      } else {
        notify("Password saved. The new password works in 1–2 minutes.", "success");
      }
    } catch (err) {
      notify(err.message, "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card title="Change password" description="Enter your current password, then the new one twice.">
      {done?.mode === "github" ? (
        <p className="adm-hint">
          New password saved. It starts working after Vercel finishes deploying (1–2 minutes); until then use
          the old one. After that you will be logged out and can log in with the new password.
        </p>
      ) : (
        <form onSubmit={submit}>
          <Field id={ids.cur} label="Current (old) password">
            <SecretInput
              id={ids.cur}
              label="current password"
              value={form.cur}
              autoComplete="current-password"
              onChange={set("cur")}
            />
          </Field>
          <Grid>
            <Field
              id={ids.next}
              label="New password"
              hint={
                tooShort
                  ? "At least 12 characters."
                  : same
                    ? "Must be different from the current password."
                    : "At least 12 characters. Mix letters, numbers and symbols."
              }
            >
              <SecretInput
                id={ids.next}
                label="new password"
                value={form.next}
                autoComplete="new-password"
                onChange={set("next")}
              />
            </Field>
            <Field
              id={ids.again}
              label="Confirm new password"
              hint={mismatch ? "Passwords don't match." : form.again && !mismatch ? "Passwords match." : ""}
            >
              <SecretInput
                id={ids.again}
                label="new password"
                value={form.again}
                autoComplete="new-password"
                onChange={set("again")}
              />
            </Field>
          </Grid>
          {totp && (
            <Field id={ids.code} label="Authenticator code">
              <input
                id={ids.code}
                className="adm-input"
                inputMode="numeric"
                maxLength={6}
                value={form.code}
                autoComplete="one-time-code"
                onChange={set("code")}
              />
            </Field>
          )}
          <button type="submit" className="adm-btn adm-btn-primary" disabled={!ready || busy}>
            {busy ? "Saving…" : "Change password"}
          </button>
        </form>
      )}
    </Card>
  );
};
