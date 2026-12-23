import React from "react";
import { usePortfolio } from "../../data/PortfolioContext";
import Icon from "../../components/ui/Icon";
import { useAutomation, useSkillGroups } from "../shared/qa";
import { Avatar, ContactForm, Rich, Year, ext, useTimeline } from "../shared/blocks";

/**
 * CV-style page on "paper". Option `columns: 2` puts a colored sidebar on the left.
 * Has a Print / Save as PDF button.
 */

const H = ({ children }) => (
  <h2
    className="mb-4 border-b-2 pb-1.5 text-sm font-bold uppercase tracking-[0.18em]"
    style={{ borderColor: "var(--c-primary)", color: "var(--c-primary)" }}
  >
    {children}
  </h2>
);

const Resume = ({ template }) => {
  const { data, fill, asset, show } = usePortfolio();
  const {
    profile,
    hero,
    about,
    skills,
    projects,
    socialLinks,
    contactSection,
    footer,
    workSection,
    skillsSection,
    experienceSection,
  } = data;
  const timeline = useTimeline();
  const automation = useAutomation();
  const { groups } = useSkillGroups();
  const twoCol = template.options?.columns === 2;

  const contactList = (
    <ul className="flex flex-col gap-2 text-sm">
      {profile.location && (
        <li className="flex items-center gap-2">
          <Icon name="location" size={15} /> {profile.location}
        </li>
      )}
      {profile.email && (
        <li className="flex items-center gap-2 break-all">
          <Icon name="email" size={15} />
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
      )}
      {socialLinks
        .filter((s) => s.icon !== "email")
        .map((s) => (
          <li key={s.id || s.label} className="flex items-center gap-2">
            <Icon name={s.icon} size={15} />
            <a href={s.href} {...ext} className="hover:underline">
              {s.label}
            </a>
          </li>
        ))}
    </ul>
  );

  const skillsBlock = show("skills") && (
    <section id="skills" className="mb-8">
      <H>{skillsSection.title}</H>
      <ul className="flex flex-wrap gap-1.5">
        {skills.map((s) => (
          <li
            key={s.id || s.label}
            className="rounded px-2 py-1 text-xs font-semibold"
            style={{ background: "rgb(var(--c-primary-rgb) / 0.12)" }}
          >
            {s.label}
          </li>
        ))}
      </ul>
      {groups.length > 0 && (
        <dl className="mt-4 flex flex-col gap-1.5 text-sm">
          {groups.map((g, i) => (
            <div key={g.id || i} className="sm:grid sm:grid-cols-[180px_1fr] sm:gap-4">
              <dt className="font-bold">{g.label}</dt>
              <dd>{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );

  const main = (
    <>
      {show("about") && (
        <section id="about" className="mb-8">
          <H>{about.title}</H>
          <p className="text-[15px] leading-relaxed">
            <Rich text={about.body} highlight={about.highlight} />
          </p>
        </section>
      )}
      {show("experience") && (
        <section id="experience" className="mb-8">
          <H>{experienceSection.title}</H>
          <ol className="flex flex-col gap-5">
            {timeline.map((item, i) => (
              <li key={item.id || i}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-base font-bold">{item.role}</h3>
                  <span className="t-muted text-sm">{item.period}</span>
                </div>
                <p className="text-sm font-semibold" style={{ color: "var(--c-primary)" }}>
                  {item.company}
                  {item.location ? <span className="t-muted font-normal"> · {item.location}</span> : null}
                </p>
                {item.description && <p className="mt-1.5 text-sm leading-relaxed">{item.description}</p>}
                {item.highlights?.length > 0 && (
                  <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-sm">
                    {item.highlights.map((h, j) => (
                      <li key={j}>{h}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}
      {show("automation") && (
        <section id="automation" className="mb-8">
          <H>{automation.title}</H>
          <ul className="flex flex-col gap-2 text-sm leading-relaxed">
            {automation.items.map((item, i) => (
              <li key={item.id || i}>
                <span className="font-bold">{item.title}:</span> {item.description}
              </li>
            ))}
          </ul>
          {automation.process.length > 0 && (
            <>
              <h3 className="mt-4 text-sm font-bold">{automation.processTitle}</h3>
              <ol className="mt-1.5 list-decimal space-y-0.5 pl-5 text-sm">
                {automation.process.map((step, i) => (
                  <li key={step.id || i}>
                    <span className="font-semibold">{step.title}:</span> {step.text}
                  </li>
                ))}
              </ol>
            </>
          )}
        </section>
      )}
      {show("work") && (
        <section id="work" className="mb-8">
          <H>{workSection.title}</H>
          <ul className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <li key={p.id} className="flex gap-3">
                {p.image && (
                  <img
                    src={asset(p.image)}
                    alt=""
                    className="h-14 w-20 shrink-0 rounded border object-cover object-top"
                    style={{ borderColor: "var(--c-border)" }}
                    loading="lazy"
                  />
                )}
                <div className="min-w-0">
                  <a
                    href={p.live || p.github || undefined}
                    {...ext}
                    className="text-sm font-bold hover:underline"
                  >
                    {p.name}
                  </a>
                  {p.description && <p className="t-muted text-xs leading-snug">{p.description}</p>}
                  {p.live && (
                    <p className="truncate text-xs" style={{ color: "var(--c-primary)" }}>
                      {p.live.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );

  return (
    <div className="px-3 py-8 sm:px-6 sm:py-12">
      <div className="t-no-print mx-auto mb-5 flex max-w-[900px] flex-wrap items-center justify-between gap-3">
        <p className="t-muted text-sm">
          {profile.name} · {profile.role}
        </p>
        <div className="flex gap-2">
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} {...ext} className="t-btn-ghost t-btn-sm">
              <Icon name="download" size={15} /> {data.nav.resume || "Resume"}
            </a>
          )}
          <button type="button" onClick={() => window.print()} className="t-btn t-btn-sm">
            <Icon name="document" size={15} /> Print / PDF
          </button>
        </div>
      </div>

      <article
        id="home"
        className="t-paper mx-auto max-w-[900px] overflow-hidden shadow-2xl"
        style={{ background: "var(--c-surface)", borderRadius: "var(--radius)" }}
      >
        {twoCol ? (
          <div className="grid md:grid-cols-[280px_1fr]">
            <aside className="p-8" style={{ background: "var(--c-primary)", color: "var(--c-on-primary)" }}>
              <Avatar
                className="mx-auto h-32 w-32 rounded-full border-4 border-white/40"
                fallbackClassName="bg-white/20 text-4xl"
              />
              <h1 className="mt-6 text-center text-2xl font-bold" style={{ color: "inherit" }}>
                {profile.name}
              </h1>
              <p className="mt-1 text-center text-sm opacity-90">{profile.role}</p>
              <div className="mt-8 opacity-95">{contactList}</div>
              {show("skills") && (
                <div className="mt-8">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] opacity-80">
                    {skillsSection.title}
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {skills.map((s) => (
                      <li
                        key={s.id || s.label}
                        className="rounded bg-white/15 px-2 py-1 text-xs font-semibold"
                      >
                        {s.label}
                      </li>
                    ))}
                  </ul>
                  {groups.length > 0 && (
                    <dl className="mt-6 flex flex-col gap-3 text-xs leading-relaxed">
                      {groups.map((g, i) => (
                        <div key={g.id || i}>
                          <dt className="font-bold">{g.label}</dt>
                          <dd className="opacity-90">{g.items.join(", ")}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              )}
            </aside>
            <div className="p-8 sm:p-10">
              <p className="mb-8 text-lg font-semibold leading-snug">{hero.headline}</p>
              {main}
            </div>
          </div>
        ) : (
          <div className="p-8 sm:p-12">
            <header
              className="mb-8 flex flex-col gap-6 border-b pb-8 sm:flex-row sm:items-center sm:justify-between"
              style={{ borderColor: "var(--c-border)" }}
            >
              <div>
                <h1 className="text-4xl font-bold sm:text-5xl">{profile.name}</h1>
                <p className="mt-2 text-lg font-semibold" style={{ color: "var(--c-primary)" }}>
                  {profile.role}
                  {profile.tagline ? <span className="t-muted font-normal"> | {profile.tagline}</span> : null}
                </p>
                <p className="t-muted mt-3 max-w-xl text-sm">{fill(hero.intro)}</p>
              </div>
              <div className="shrink-0">{contactList}</div>
            </header>
            {main}
            {skillsBlock}
          </div>
        )}
      </article>

      {show("contact") && (
        <section id="contact" className="t-no-print mx-auto mt-10 max-w-[900px]">
          <div className="t-card p-8">
            <h2 className="text-2xl font-bold">{contactSection.title}</h2>
            {contactSection.subtitle && <p className="t-muted mb-6 mt-1">{contactSection.subtitle}</p>}
            <ContactForm />
          </div>
        </section>
      )}
      <p className="t-muted t-no-print mt-8 text-center text-xs">
        © <Year /> {footer.text}
      </p>
    </div>
  );
};

export default Resume;
