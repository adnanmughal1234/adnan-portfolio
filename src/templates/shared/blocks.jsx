import React from "react";
import { contactFields } from "../../config";
import { usePortfolio } from "../../data/PortfolioContext";
import useContactForm from "../../hooks/useContactForm";
import Icon from "../../components/ui/Icon";

/** External-link props. */
export const ext = { target: "_blank", rel: "noopener noreferrer" };

/** Smooth in-page scroll that also works inside the admin preview frame. */
export const scrollToHash = (e) => {
  const hash = e.currentTarget.getAttribute("href");
  if (!hash?.startsWith("#")) return;
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", hash);
};

/** Text with `{years}` filled in and the highlight phrase wrapped. */
export const Rich = ({ text, highlight, className = "t-hl" }) => {
  const { fill } = usePortfolio();
  const filled = fill(text);
  const phrase = highlight ? fill(highlight) : "";
  if (!phrase || !filled.includes(phrase)) return filled;
  const parts = filled.split(phrase);
  return parts.map((part, i) => (
    <React.Fragment key={i}>
      {part}
      {i < parts.length - 1 && <span className={className}>{phrase}</span>}
    </React.Fragment>
  ));
};

export const SocialIcons = ({ size = 20, className = "", linkClassName = "t-icon-link", labels = false }) => {
  const { socialLinks } = usePortfolio().data;
  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socialLinks.map(({ id, label, icon, href }) => (
        <li key={id || label}>
          <a href={href} {...ext} aria-label={label} className={linkClassName}>
            <Icon name={icon} size={size} />
            {labels && <span>{label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
};

export const Avatar = ({ className = "", fallbackClassName = "" }) => {
  const { data, asset } = usePortfolio();
  const { avatar, name } = data.profile;
  if (avatar) {
    return <img src={asset(avatar)} alt={name} className={`object-cover ${className}`} loading="lazy" />;
  }
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div className={`grid place-items-center font-bold ${className} ${fallbackClassName}`} aria-hidden="true">
      {initials}
    </div>
  );
};

export const ProjectLinks = ({
  project,
  className = "",
  btnClassName = "t-btn t-btn-sm",
  ghostClassName = "t-btn-ghost t-btn-sm",
}) => {
  const { workSection } = usePortfolio().data;
  if (!project.live && !project.github) return null;
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {project.live && (
        <a href={project.live} {...ext} className={btnClassName} aria-label={`${project.name} live site`}>
          {workSection.liveLabel} <Icon name="external" size={15} />
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          {...ext}
          className={ghostClassName}
          aria-label={`${project.name} source code`}
        >
          <Icon name="github" size={15} /> {workSection.codeLabel}
        </a>
      )}
    </div>
  );
};

export const Tags = ({ tags, className = "", chipClassName = "t-chip" }) =>
  tags?.length ? (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <li key={tag} className={chipClassName}>
          {tag}
        </li>
      ))}
    </ul>
  ) : null;

/** Contact form styled with the theme's `.t-input` / `.t-btn` classes. */
export const ContactForm = ({
  className = "",
  inputClassName = "t-input",
  buttonClassName = "t-btn",
  labelClassName = "t-label",
}) => {
  const { contactSection, profile } = usePortfolio().data;
  const { values, errors, status, handleChange, handleSubmit } = useContactForm(profile.name);
  const sending = status === "sending";
  const feedback = {
    success: { className: "t-success", text: contactSection.successMessage },
    error: { className: "t-error", text: contactSection.errorMessage },
  }[status];

  return (
    <form onSubmit={handleSubmit} noValidate className={`flex flex-col gap-4 ${className}`}>
      {contactFields.map((field) => {
        const errorId = `${field.name}-error`;
        const shared = {
          id: `t-${field.name}`,
          name: field.name,
          value: values[field.name],
          onChange: handleChange,
          placeholder: field.placeholder,
          autoComplete: field.autoComplete,
          "aria-invalid": Boolean(errors[field.name]),
          "aria-describedby": errors[field.name] ? errorId : undefined,
          className: `${inputClassName} ${errors[field.name] ? "is-invalid" : ""}`,
        };
        return (
          <div key={field.name} className="flex flex-col gap-1.5">
            <label htmlFor={`t-${field.name}`} className={labelClassName}>
              {field.label}
            </label>
            {field.type === "textarea" ? (
              <textarea rows={field.rows} {...shared} />
            ) : (
              <input type={field.type} {...shared} />
            )}
            {errors[field.name] && (
              <span id={errorId} role="alert" className="t-error text-sm">
                {errors[field.name]}
              </span>
            )}
          </div>
        );
      })}
      <button
        type="submit"
        disabled={sending}
        className={`${buttonClassName} self-start disabled:opacity-60`}
      >
        {sending ? contactSection.sendingLabel : contactSection.submitLabel}
        {!sending && <Icon name="arrowRight" size={18} />}
      </button>
      <p aria-live="polite" className={`min-h-[1.25rem] text-sm ${feedback?.className ?? ""}`}>
        {feedback?.text}
      </p>
    </form>
  );
};

/** All timeline items: jobs first, then education. */
export const useTimeline = () => {
  const { experience = [], education = [] } = usePortfolio().data;
  return [
    ...experience.map((e) => ({ ...e, kind: "job" })),
    ...education.map((e) => ({
      id: e.id,
      role: e.degree,
      company: e.school,
      period: e.period,
      grade: e.grade,
      courses: e.courses,
      kind: "edu",
    })),
  ];
};

/** Start / end years from a period like "2020 – 2024" or "2022 – Present". */
function parseYears(period) {
  const nums = (String(period || "").match(/\d{4}/g) || []).map(Number);
  const now = new Date().getFullYear();
  if (!nums.length) return null;
  const ongoing = /present|now|current/i.test(period) || nums.length === 1;
  const start = nums[0];
  const end = ongoing ? Math.max(start, now) : nums[1];
  if (end < start || end - start > 12) return null;
  return { start, end, ongoing: ongoing || end > now };
}

/** "3.4/4", "3.4 / 4.0", "85%" → 0..1 */
function parseGrade(grade) {
  const g = String(grade || "");
  const pct = g.match(/(\d+(?:\.\d+)?)\s*%/);
  if (pct) return Math.min(1, Number(pct[1]) / 100);
  const frac = g.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
  if (frac && Number(frac[2]) > 0) return Math.min(1, Number(frac[1]) / Number(frac[2]));
  return null;
}

/**
 * Small "academic journey" graph for an education card: one bar per year (growing),
 * plus an optional grade ring and key courses. Fills the empty space under a degree.
 */
export const EduGraph = ({ item, className = "" }) => {
  const years = parseYears(item.period);
  const grade = parseGrade(item.grade);
  if (!years && !item.grade && !item.courses?.length) return null;
  const now = new Date().getFullYear();
  const list = years ? Array.from({ length: years.end - years.start + 1 }, (_, i) => years.start + i) : [];
  const total = Math.max(1, list.length);
  return (
    <div className={`flex flex-1 flex-col pt-7 ${className}`}>
      {list.length > 0 && (
        <>
          <div className="t-muted flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-wider">
            <span>Academic journey</span>
            <span>
              {list.length - 1 || 1} {list.length - 1 === 1 ? "year" : "years"} ·{" "}
              {years.ongoing ? "In progress" : "Completed"}
            </span>
          </div>
          <div className="mt-4 flex min-h-[7rem] flex-1 items-end gap-2 sm:gap-3" aria-hidden="true">
            {list.map((year, i) => {
              const done = year <= now;
              return (
                <div key={year} className="flex h-full flex-1 flex-col justify-end">
                  <div
                    className="t-edu-bar w-full"
                    style={{
                      "--b": i,
                      height: `${30 + (70 * (i + 1)) / total}%`,
                      borderRadius: "calc(var(--radius) * 0.5) calc(var(--radius) * 0.5) 4px 4px",
                      background: done
                        ? "linear-gradient(180deg, var(--c-accent), var(--c-primary))"
                        : "transparent",
                      border: done ? "none" : "2px dashed var(--c-border)",
                      opacity: done ? 0.35 + (0.65 * (i + 1)) / total : 1,
                    }}
                  />
                </div>
              );
            })}
          </div>
          <div className="t-muted mt-2 flex gap-2 text-xs sm:gap-3">
            {list.map((year) => (
              <span key={year} className="flex-1 text-center">
                {year}
              </span>
            ))}
          </div>
        </>
      )}
      {(item.grade || item.courses?.length > 0) && (
        <div className="mt-5 flex flex-wrap items-center gap-4">
          {item.grade && (
            <div className="flex items-center gap-3">
              {grade !== null && (
                <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="18" fill="none" stroke="var(--c-border)" strokeWidth="5" />
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    stroke="var(--c-primary)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={`${grade * 113.1} 113.1`}
                    transform="rotate(-90 22 22)"
                  />
                </svg>
              )}
              <div>
                <p className="t-muted text-xs uppercase tracking-wider">Grade</p>
                <p className="font-bold">{item.grade}</p>
              </div>
            </div>
          )}
          <Tags tags={item.courses} />
        </div>
      )}
    </div>
  );
};

export const Year = () => <>{new Date().getFullYear()}</>;
