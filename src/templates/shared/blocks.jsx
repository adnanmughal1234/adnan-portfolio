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
    ...education.map((e) => ({ id: e.id, role: e.degree, company: e.school, period: e.period, kind: "edu" })),
  ];
};

export const Year = () => <>{new Date().getFullYear()}</>;
